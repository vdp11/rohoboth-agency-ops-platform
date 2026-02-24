import express from 'express';
import db from './db.js';
import webpush from 'web-push';

const router = express.Router();

// Configure web-push
const vapidPublicKey = process.env.VITE_VAPID_PUBLIC_KEY || 'BApDy17rvO3-Q7xrYV8-nchJN34j3Vu_ChAKr6PV40W_tJkCSvjigohbjhtFpTNZxwHSvta3O5AWKcXxpdYUsfM';
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY || 'Dxc9o1XaNw_N1nWG6-36wzfweYLa7sJT13kEns5ncvo';

webpush.setVapidDetails(
  'mailto:admin@renewrehoboth.com',
  vapidPublicKey,
  vapidPrivateKey
);

// Helper to send push notification
async function sendPushNotification(userId: number, payload: any) {
  const subscriptions = db.prepare('SELECT subscription FROM push_subscriptions WHERE user_id = ?').all(userId) as { subscription: string }[];
  
  for (const sub of subscriptions) {
    try {
      await webpush.sendNotification(JSON.parse(sub.subscription), JSON.stringify(payload));
    } catch (err: any) {
      if (err.statusCode === 410 || err.statusCode === 404) {
        // Subscription has expired or is no longer valid
        db.prepare('DELETE FROM push_subscriptions WHERE subscription = ?').run(sub.subscription);
      } else {
        console.error('Error sending push notification:', err);
      }
    }
  }
}

// --- Auth (Mock) ---
router.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?').get(email, password);
  
  if (user) {
    // In a real app, generate JWT here
    res.json({ user });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// --- Users ---
router.get('/users', (req, res) => {
  const users = db.prepare('SELECT * FROM users').all();
  res.json(users);
});

router.get('/users/:id', (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (user) {
    const profile = db.prepare('SELECT * FROM applicant_profiles WHERE user_id = ?').get(user.id);
    res.json({ ...user, profile });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// --- Shifts ---
router.get('/shifts', (req, res) => {
  const { applicant_id, client_id, start_date, end_date } = req.query;
  
  let query = `
    SELECT s.*, u.name as applicant_name, c.name as client_name 
    FROM shifts s
    JOIN users u ON s.applicant_id = u.id
    JOIN companies c ON s.client_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (applicant_id) {
    query += ' AND s.applicant_id = ?';
    params.push(applicant_id);
  }
  if (client_id) {
    query += ' AND s.client_id = ?';
    params.push(client_id);
  }
  // Add date filtering logic if needed

  const shifts = db.prepare(query).all(...params);
  res.json(shifts);
});

router.post('/shifts', (req, res) => {
  const { applicant_id, client_id, start_time, end_time } = req.body;
  const result = db.prepare(`
    INSERT INTO shifts (applicant_id, client_id, start_time, end_time, status)
    VALUES (?, ?, ?, ?, 'assigned')
  `).run(applicant_id, client_id, start_time, end_time);
  res.json({ id: result.lastInsertRowid });
});

// --- Timesheets ---
router.post('/timesheets/clock-in', (req, res) => {
  const { shift_id, time } = req.body;
  
  // Check if timesheet exists
  const existing = db.prepare('SELECT * FROM timesheets WHERE shift_id = ?').get(shift_id);
  
  if (existing) {
    return res.status(400).json({ error: 'Already clocked in' });
  }

  const result = db.prepare(`
    INSERT INTO timesheets (shift_id, clock_in)
    VALUES (?, ?)
  `).run(shift_id, time);
  
  res.json({ id: result.lastInsertRowid });
});

router.post('/timesheets/clock-out', (req, res) => {
  const { shift_id, time } = req.body;
  
  const timesheet = db.prepare('SELECT * FROM timesheets WHERE shift_id = ?').get(shift_id);
  if (!timesheet) {
    return res.status(400).json({ error: 'Not clocked in' });
  }

  // Calculate hours (simple diff)
  const start = new Date(timesheet.clock_in).getTime();
  const end = new Date(time).getTime();
  const hours = (end - start) / (1000 * 60 * 60);

  db.prepare(`
    UPDATE timesheets 
    SET clock_out = ?, total_hours = ?
    WHERE shift_id = ?
  `).run(time, hours, shift_id);

  db.prepare('UPDATE shifts SET status = ? WHERE id = ?').run('completed', shift_id);

  res.json({ success: true });
});

// --- Compliance ---
router.get('/compliance/:applicant_id', (req, res) => {
  const docs = db.prepare('SELECT * FROM documents WHERE applicant_id = ?').all(req.params.applicant_id);
  res.json(docs);
});

router.post('/compliance', (req, res) => {
  const { applicant_id, type, url, expiry } = req.body;
  const result = db.prepare(`
    INSERT INTO documents (applicant_id, type, url, expiry)
    VALUES (?, ?, ?, ?)
  `).run(applicant_id, type, url, expiry);
  res.json({ id: result.lastInsertRowid });
});

router.post('/timesheets/sign', (req, res) => {
  const { shift_id, role, signature } = req.body;
  
  if (role === 'applicant') {
    db.prepare('UPDATE timesheets SET applicant_signature = ? WHERE shift_id = ?').run(signature, shift_id);
  } else if (role === 'client') {
    db.prepare('UPDATE timesheets SET client_signature = ?, client_approved = 1 WHERE shift_id = ?').run(signature, shift_id);
  }
  
  res.json({ success: true });
});

// --- Policies ---
router.get('/policies', (req, res) => {
  const policies = db.prepare('SELECT * FROM policies ORDER BY created_at DESC').all();
  res.json(policies);
});

// --- Interviews ---
router.get('/interviews', (req, res) => {
  const interviews = db.prepare(`
    SELECT i.*, u.name as candidate_name, c.name as client_name 
    FROM interviews i
    JOIN users u ON i.candidate_id = u.id
    JOIN companies c ON i.client_id = c.id
    ORDER BY i.date_time ASC
  `).all();
  res.json(interviews);
});

// --- Jobs ---
router.get('/jobs', (req, res) => {
  const { location, min_salary, max_salary, type, query } = req.query;
  
  let sql = `
    SELECT j.*, c.name as company_name 
    FROM jobs j
    JOIN companies c ON j.client_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (location) {
    sql += ' AND j.location LIKE ?';
    params.push(`%${location}%`);
  }
  if (min_salary) {
    sql += ' AND j.salary_min >= ?';
    params.push(min_salary);
  }
  if (max_salary) {
    sql += ' AND j.salary_max <= ?';
    params.push(max_salary);
  }
  if (type) {
    sql += ' AND j.type = ?';
    params.push(type);
  }
  if (query) {
    sql += ' AND (j.title LIKE ? OR j.description LIKE ?)';
    params.push(`%${query}%`, `%${query}%`);
  }

  sql += ' ORDER BY j.posted_at DESC';

  const jobs = db.prepare(sql).all(...params);
  res.json(jobs);
});

router.get('/jobs/:id', (req, res) => {
  const job = db.prepare(`
    SELECT j.*, c.name as company_name 
    FROM jobs j
    JOIN companies c ON j.client_id = c.id
    WHERE j.id = ?
  `).get(req.params.id);
  
  if (job) {
    res.json(job);
  } else {
    res.status(404).json({ error: 'Job not found' });
  }
});

router.post('/jobs/:id/apply', (req, res) => {
  const { user_id } = req.body;
  const { id } = req.params;

  try {
    const result = db.prepare(`
      INSERT INTO applications (job_id, user_id)
      VALUES (?, ?)
    `).run(id, user_id);
    res.json({ id: result.lastInsertRowid });
  } catch (err: any) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      res.status(400).json({ error: 'Already applied' });
    } else {
      res.status(500).json({ error: 'Application failed' });
    }
  }
});

router.post('/jobs/:id/save', (req, res) => {
  const { user_id } = req.body;
  const { id } = req.params;

  try {
    db.prepare(`
      INSERT INTO saved_jobs (job_id, user_id)
      VALUES (?, ?)
    `).run(id, user_id);
    res.json({ success: true });
  } catch (err: any) {
    // Ignore duplicate saves
    res.json({ success: true });
  }
});

router.delete('/jobs/:id/save', (req, res) => {
  const { user_id } = req.body; // In a real app, get from session/token
  const { id } = req.params;

  db.prepare('DELETE FROM saved_jobs WHERE job_id = ? AND user_id = ?').run(id, user_id);
  res.json({ success: true });
});

router.get('/saved-jobs', (req, res) => {
  const { user_id } = req.query;
  const saved = db.prepare(`
    SELECT j.*, c.name as company_name
    FROM saved_jobs s
    JOIN jobs j ON s.job_id = j.id
    JOIN companies c ON j.client_id = c.id
    WHERE s.user_id = ?
  `).all(user_id);
  res.json(saved);
});

router.get('/applications', (req, res) => {
  const { user_id } = req.query;
  const apps = db.prepare(`
    SELECT a.*, j.title, j.location, c.name as company_name
    FROM applications a
    JOIN jobs j ON a.job_id = j.id
    JOIN companies c ON j.client_id = c.id
    WHERE a.user_id = ?
    ORDER BY a.applied_at DESC
  `).all(user_id);
  res.json(apps);
});

// --- Recruitment Pipeline ---
router.get('/pipeline', (req, res) => {
  const { job_id } = req.query;
  let sql = `
    SELECT a.*, u.name as candidate_name, u.email as candidate_email, j.title as job_title, sp.skills, sp.bio
    FROM applications a
    JOIN users u ON a.user_id = u.id
    JOIN jobs j ON a.job_id = j.id
    LEFT JOIN applicant_profiles sp ON u.id = sp.user_id
    WHERE 1=1
  `;
  const params = [];
  
  if (job_id) {
    sql += ' AND a.job_id = ?';
    params.push(job_id);
  }
  
  sql += ' ORDER BY a.applied_at DESC';
  
  const applications = db.prepare(sql).all(...params);
  res.json(applications);
});

router.put('/applications/:id/status', (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  
  db.prepare('UPDATE applications SET status = ? WHERE id = ?').run(status, id);
  res.json({ success: true });
});

// --- Talent Pool ---
router.get('/talent-pool', (req, res) => {
  const { query } = req.query;
  let sql = `
    SELECT u.id, u.name, u.email, u.phone, sp.skills, sp.bio, sp.compliance_status, sp.hourly_rate
    FROM users u
    LEFT JOIN applicant_profiles sp ON u.id = sp.user_id
    WHERE u.role = 'applicant'
  `;
  const params = [];
  
  if (query) {
    sql += ' AND (u.name LIKE ? OR sp.skills LIKE ?)';
    params.push(`%${query}%`, `%${query}%`);
  }
  
  const candidates = db.prepare(sql).all(...params);
  res.json(candidates);
});

router.post('/candidates', (req, res) => {
  const { name, email, phone, skills, bio } = req.body;
  
  try {
    const userId = db.prepare(`
      INSERT INTO users (email, password, role, name, phone)
      VALUES (?, 'temp123', 'applicant', ?, ?)
    `).run(email, name, phone).lastInsertRowid;
    
    db.prepare(`
      INSERT INTO applicant_profiles (user_id, skills, bio)
      VALUES (?, ?, ?)
    `).run(userId, skills, bio);
    
    res.json({ id: userId, success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Job Posting ---
router.post('/jobs', (req, res) => {
  const { client_id, title, location, salary_min, salary_max, type, description, requirements } = req.body;
  
  const result = db.prepare(`
    INSERT INTO jobs (client_id, title, location, salary_min, salary_max, type, description, requirements)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(client_id, title, location, salary_min, salary_max, type, description, requirements);
  
  res.json({ id: result.lastInsertRowid });
});

// --- Shifts & Rota ---
router.get('/shifts', (req, res) => {
  const { start, end, applicant_id } = req.query;
  let sql = `
    SELECT s.*, u.name as applicant_name, c.name as client_name
    FROM shifts s
    JOIN users u ON s.applicant_id = u.id
    JOIN companies c ON s.client_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (start) {
    sql += ' AND s.start_time >= ?';
    params.push(start);
  }
  if (end) {
    sql += ' AND s.end_time <= ?';
    params.push(end);
  }
  if (applicant_id) {
    sql += ' AND s.applicant_id = ?';
    params.push(applicant_id);
  }

  const shifts = db.prepare(sql).all(...params);
  res.json(shifts);
});

router.post('/shifts', (req, res) => {
  const { applicant_id, client_id, start_time, end_time } = req.body;
  const result = db.prepare(`
    INSERT INTO shifts (applicant_id, client_id, start_time, end_time, status)
    VALUES (?, ?, ?, ?, 'assigned')
  `).run(applicant_id, client_id, start_time, end_time);
  
  // Create notification for applicant
  const client = db.prepare('SELECT name FROM companies WHERE id = ?').get(client_id) as { name: string };
  const dateStr = new Date(start_time).toLocaleDateString();
  const message = `New shift assigned for ${client.name} on ${dateStr}`;
  
  db.prepare(`
    INSERT INTO notifications (user_id, message, type)
    VALUES (?, ?, 'shift_assigned')
  `).run(applicant_id, message);

  // Send Push Notification
  sendPushNotification(applicant_id, {
    title: 'New Shift Assigned',
    body: message,
    icon: '/pwa-192x192.png',
    data: { url: '/rota' }
  });

  res.json({ id: result.lastInsertRowid });
});

// --- Availability ---
router.get('/availability', (req, res) => {
  const { applicant_id } = req.query;
  const availability = db.prepare('SELECT * FROM availability WHERE applicant_id = ?').all(applicant_id);
  res.json(availability);
});

router.post('/availability', (req, res) => {
  const { applicant_id, date, status } = req.body;
  try {
    db.prepare(`
      INSERT INTO availability (applicant_id, date, status)
      VALUES (?, ?, ?)
      ON CONFLICT(applicant_id, date) DO UPDATE SET status = excluded.status
    `).run(applicant_id, date, status);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Notifications ---
router.get('/notifications', (req, res) => {
  const { user_id } = req.query;
  const notifications = db.prepare('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC').all(user_id);
  res.json(notifications);
});

router.put('/notifications/:id/read', (req, res) => {
  db.prepare('UPDATE notifications SET is_read = 1 WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// --- Push Notifications ---
router.post('/push/subscribe', (req, res) => {
  const { user_id, subscription } = req.body;
  try {
    // Check if subscription already exists for this user
    const existing = db.prepare('SELECT id FROM push_subscriptions WHERE user_id = ? AND subscription = ?').get(user_id, JSON.stringify(subscription));
    if (!existing) {
      db.prepare(`
        INSERT INTO push_subscriptions (user_id, subscription)
        VALUES (?, ?)
      `).run(user_id, JSON.stringify(subscription));
    }
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Dashboard Stats ---
router.get('/dashboard/stats', (req, res) => {
  const { role, user_id, company_id } = req.query;
  
  let recentActivity: any[] = [];
  
  if (role === 'admin') {
    const totalApplicants = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'applicant'").get().count;
    const activeShifts = db.prepare("SELECT COUNT(*) as count FROM shifts WHERE status = 'assigned'").get().count;
    const pendingCompliance = db.prepare("SELECT COUNT(*) as count FROM documents WHERE verified = 0").get().count;
    
    recentActivity = db.prepare(`
      SELECT 'Shift' as type, u.name as user_name, 'New shift assigned' as message, s.start_time as created_at
      FROM shifts s
      JOIN users u ON s.applicant_id = u.id
      ORDER BY s.start_time DESC LIMIT 5
    `).all();

    res.json({ totalApplicants, activeShifts, pendingCompliance, recentActivity });
  } else if (role === 'client') {
    const activeApplicants = db.prepare("SELECT COUNT(DISTINCT applicant_id) as count FROM shifts WHERE client_id = ? AND status = 'assigned'").get(company_id).count;
    const upcomingShifts = db.prepare("SELECT COUNT(*) as count FROM shifts WHERE client_id = ? AND start_time >= date('now')").get(company_id).count;
    const pendingTimesheets = db.prepare(`
      SELECT COUNT(*) as count 
      FROM timesheets t
      JOIN shifts s ON t.shift_id = s.id
      WHERE s.client_id = ? AND t.client_approved = 0 AND t.clock_out IS NOT NULL
    `).get(company_id).count;

    recentActivity = db.prepare(`
      SELECT 'Timesheet' as type, u.name as user_name, 'Timesheet submitted' as message, t.clock_out as created_at
      FROM timesheets t
      JOIN shifts s ON t.shift_id = s.id
      JOIN users u ON s.applicant_id = u.id
      WHERE s.client_id = ? AND t.clock_out IS NOT NULL
      ORDER BY t.clock_out DESC LIMIT 5
    `).all(company_id);

    res.json({ activeApplicants, upcomingShifts, pendingTimesheets, recentActivity });
  } else {
    // Staff
    const nextShift = db.prepare("SELECT start_time FROM shifts WHERE applicant_id = ? AND start_time >= datetime('now') ORDER BY start_time ASC LIMIT 1").get(user_id);
    const totalHours = db.prepare("SELECT SUM(total_hours) as sum FROM timesheets t JOIN shifts s ON t.shift_id = s.id WHERE s.applicant_id = ?").get(user_id).sum || 0;
    const complianceStatus = db.prepare("SELECT compliance_status FROM applicant_profiles WHERE user_id = ?").get(user_id)?.compliance_status || 'pending';
    
    recentActivity = db.prepare(`
      SELECT 'Notification' as type, 'System' as user_name, message, created_at
      FROM notifications
      WHERE user_id = ?
      ORDER BY created_at DESC LIMIT 5
    `).all(user_id);

    res.json({ nextShift: nextShift?.start_time, totalHours, complianceStatus, recentActivity });
  }
});

// --- Timesheets ---
router.post('/timesheets/clock-in', (req, res) => {
  const { shift_id, clock_in } = req.body;
  const result = db.prepare(`
    INSERT INTO timesheets (shift_id, clock_in)
    VALUES (?, ?)
  `).run(shift_id, clock_in);
  res.json({ id: result.lastInsertRowid });
});

router.post('/timesheets/clock-out', (req, res) => {
  const { shift_id, clock_out, total_hours, applicant_signature } = req.body;
  db.prepare(`
    UPDATE timesheets 
    SET clock_out = ?, total_hours = ?, applicant_signature = ?
    WHERE shift_id = ?
  `).run(clock_out, total_hours, applicant_signature, shift_id);
  res.json({ success: true });
});

router.post('/timesheets/approve', (req, res) => {
  const { shift_id, client_signature } = req.body;
  db.prepare(`
    UPDATE timesheets 
    SET client_signature = ?, client_approved = 1
    WHERE shift_id = ?
  `).run(client_signature, shift_id);

  // Notify applicant member
  const shift = db.prepare(`
    SELECT s.applicant_id, c.name as client_name, s.start_time 
    FROM shifts s 
    JOIN companies c ON s.client_id = c.id 
    WHERE s.id = ?
  `).get(shift_id) as { applicant_id: number, client_name: string, start_time: string };

  if (shift) {
    const dateStr = new Date(shift.start_time).toLocaleDateString();
    const message = `Your timesheet for ${shift.client_name} on ${dateStr} has been approved.`;
    
    db.prepare(`
      INSERT INTO notifications (user_id, message, type)
      VALUES (?, ?, 'timesheet_approved')
    `).run(shift.applicant_id, message);

    sendPushNotification(shift.applicant_id, {
      title: 'Timesheet Approved',
      body: message,
      icon: '/pwa-192x192.png',
      data: { url: '/timesheets' }
    });
  }

  res.json({ success: true });
});

router.get('/timesheets', (req, res) => {
  const { applicant_id, client_id } = req.query;
  let sql = `
    SELECT t.*, s.start_time, s.end_time, u.name as applicant_name, c.name as client_name
    FROM timesheets t
    JOIN shifts s ON t.shift_id = s.id
    JOIN users u ON s.applicant_id = u.id
    JOIN companies c ON s.client_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (applicant_id) {
    sql += ' AND s.applicant_id = ?';
    params.push(applicant_id);
  }
  if (client_id) {
    sql += ' AND s.client_id = ?';
    params.push(client_id);
  }

  const timesheets = db.prepare(sql).all(...params);
  res.json(timesheets);
});

// --- Documents & Compliance ---
router.get('/documents', (req, res) => {
  const { applicant_id } = req.query;
  const docs = db.prepare('SELECT * FROM documents WHERE applicant_id = ?').all(applicant_id);
  res.json(docs);
});

router.post('/documents', (req, res) => {
  const { applicant_id, type, url, expiry } = req.body;
  const result = db.prepare(`
    INSERT INTO documents (applicant_id, type, url, expiry, verified)
    VALUES (?, ?, ?, ?, 0)
  `).run(applicant_id, type, url, expiry);
  res.json({ id: result.lastInsertRowid });
});

router.put('/documents/:id/verify', (req, res) => {
  const { verified } = req.body;
  db.prepare('UPDATE documents SET verified = ? WHERE id = ?').run(verified ? 1 : 0, req.params.id);

  // Notify applicant member
  const doc = db.prepare('SELECT applicant_id, type FROM documents WHERE id = ?').get(req.params.id) as { applicant_id: number, type: string };
  if (doc) {
    const message = `Your ${doc.type} document has been ${verified ? 'verified' : 'rejected'}.`;
    db.prepare(`
      INSERT INTO notifications (user_id, message, type)
      VALUES (?, ?, 'document_verified')
    `).run(doc.applicant_id, message);

    sendPushNotification(doc.applicant_id, {
      title: verified ? 'Document Verified' : 'Document Rejected',
      body: message,
      icon: '/pwa-192x192.png',
      data: { url: '/compliance' }
    });
  }

  res.json({ success: true });
});

export default router;
