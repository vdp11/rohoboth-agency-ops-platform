import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('recruitment.db');

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL, -- In a real app, hash this!
    role TEXT CHECK(role IN ('admin', 'client', 'applicant')) NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    company_id INTEGER,
    FOREIGN KEY(company_id) REFERENCES companies(id)
  );

  CREATE TABLE IF NOT EXISTS companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    contact_person TEXT
  );

  CREATE TABLE IF NOT EXISTS applicant_profiles (
    user_id INTEGER PRIMARY KEY,
    compliance_status TEXT CHECK(compliance_status IN ('pending', 'compliant', 'expired')) DEFAULT 'pending',
    right_to_work_expiry TEXT,
    hourly_rate REAL,
    skills TEXT, -- Comma separated
    bio TEXT,
    linkedin TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS shifts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    applicant_id INTEGER,
    client_id INTEGER,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    status TEXT CHECK(status IN ('assigned', 'completed', 'cancelled')) DEFAULT 'assigned',
    FOREIGN KEY(applicant_id) REFERENCES users(id),
    FOREIGN KEY(client_id) REFERENCES companies(id)
  );

  CREATE TABLE IF NOT EXISTS timesheets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shift_id INTEGER UNIQUE,
    clock_in TEXT,
    clock_out TEXT,
    total_hours REAL,
    applicant_signature TEXT, -- Base64 or simple boolean timestamp
    client_signature TEXT,
    client_approved INTEGER DEFAULT 0, -- Boolean
    FOREIGN KEY(shift_id) REFERENCES shifts(id)
  );

  CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    applicant_id INTEGER,
    type TEXT NOT NULL,
    url TEXT NOT NULL,
    expiry TEXT,
    verified INTEGER DEFAULT 0, -- Boolean
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(applicant_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS policies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS interviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    candidate_id INTEGER,
    client_id INTEGER,
    date_time TEXT NOT NULL,
    status TEXT CHECK(status IN ('scheduled', 'completed', 'cancelled')) DEFAULT 'scheduled',
    notes TEXT,
    FOREIGN KEY(candidate_id) REFERENCES users(id),
    FOREIGN KEY(client_id) REFERENCES companies(id)
  );

  CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER,
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    salary_min INTEGER,
    salary_max INTEGER,
    type TEXT CHECK(type IN ('full-time', 'part-time', 'contract', 'temp')) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT,
    posted_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(client_id) REFERENCES companies(id)
  );

  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id INTEGER,
    user_id INTEGER,
    status TEXT CHECK(status IN ('applied', 'reviewing', 'interviewing', 'offered', 'rejected')) DEFAULT 'applied',
    applied_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(job_id) REFERENCES jobs(id),
    FOREIGN KEY(user_id) REFERENCES users(id),
    UNIQUE(job_id, user_id)
  );

  CREATE TABLE IF NOT EXISTS availability (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    applicant_id INTEGER,
    date TEXT NOT NULL,
    status TEXT CHECK(status IN ('available', 'unavailable')) NOT NULL,
    FOREIGN KEY(applicant_id) REFERENCES users(id),
    UNIQUE(applicant_id, date)
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    message TEXT NOT NULL,
    type TEXT NOT NULL,
    is_read INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS push_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    subscription TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// Seed Data (if empty)
const userCount = db.prepare('SELECT count(*) as count FROM users').get() as { count: number };

if (userCount.count === 0) {
  console.log('Seeding database...');
  
  // Admin
  const adminId = db.prepare(`
    INSERT INTO users (email, password, role, name, phone) 
    VALUES ('admin@agency.com', 'admin123', 'admin', 'Agency Admin', '555-0100')
  `).run().lastInsertRowid;

  // Client Company
  const clientId = db.prepare(`
    INSERT INTO companies (name, contact_person) 
    VALUES ('TechCorp Ltd', 'Sarah Connor')
  `).run().lastInsertRowid;

  // Client User
  const clientUserId = db.prepare(`
    INSERT INTO users (email, password, role, name, phone, company_id) 
    VALUES ('client@techcorp.com', 'client123', 'client', 'Sarah Connor', '555-0101', ?)
  `).run(clientId).lastInsertRowid;

  // Staff 1
  const applicant1Id = db.prepare(`
    INSERT INTO users (email, password, role, name, phone) 
    VALUES ('john.doe@applicant.com', 'applicant123', 'applicant', 'John Doe', '555-0102')
  `).run().lastInsertRowid;

  db.prepare(`
    INSERT INTO applicant_profiles (user_id, compliance_status, right_to_work_expiry, hourly_rate, skills, bio)
    VALUES (?, 'compliant', '2025-12-31', 25.00, 'React, Node.js, TypeScript', 'Experienced full-stack developer with a passion for clean code.')
  `).run(applicant1Id);

  // Staff 2
  const applicant2Id = db.prepare(`
    INSERT INTO users (email, password, role, name, phone) 
    VALUES ('jane.smith@applicant.com', 'applicant123', 'applicant', 'Jane Smith', '555-0103')
  `).run().lastInsertRowid;

  db.prepare(`
    INSERT INTO applicant_profiles (user_id, compliance_status, right_to_work_expiry, hourly_rate, skills, bio)
    VALUES (?, 'pending', '2024-06-01', 28.00, 'Figma, Adobe XD, UI/UX', 'Creative designer with 5 years of agency experience.')
  `).run(applicant2Id);

  // Candidate
  const candidateId = db.prepare(`
    INSERT INTO users (email, password, role, name, phone) 
    VALUES ('candidate@new.com', 'candidate123', 'applicant', 'Alex Candidate', '555-0104')
  `).run().lastInsertRowid;

  db.prepare(`
    INSERT INTO applicant_profiles (user_id, compliance_status, right_to_work_expiry, hourly_rate, skills, bio)
    VALUES (?, 'pending', NULL, 0, 'Project Management, Agile, Scrum', 'Certified Scrum Master looking for new opportunities.')
  `).run(candidateId);

  // Policies
  db.prepare(`
    INSERT INTO policies (title, content) VALUES 
    ('Health & Safety', 'All applicant must adhere to the site safety protocols...'),
    ('Data Protection', 'Personal data must be handled in accordance with GDPR...')
  `).run();

  // Jobs
  db.prepare(`
    INSERT INTO jobs (client_id, title, location, salary_min, salary_max, type, description, requirements) VALUES 
    (?, 'Senior React Developer', 'London (Hybrid)', 60000, 80000, 'full-time', 'We are looking for an experienced React developer to join our team...', 'React, TypeScript, Node.js'),
    (?, 'Junior Designer', 'Remote', 30000, 40000, 'contract', 'Creative designer needed for upcoming projects...', 'Figma, Adobe Suite'),
    (?, 'Project Manager', 'Manchester', 50000, 65000, 'full-time', 'Lead complex tech projects from inception to delivery...', 'Agile, Scrum, JIRA')
  `).run(clientId, clientId, clientId);

  // Interviews
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  db.prepare(`
    INSERT INTO interviews (candidate_id, client_id, date_time, status, notes)
    VALUES (?, ?, ?, 'scheduled', 'Initial screening for Senior Dev role')
  `).run(candidateId, clientId, nextWeek.toISOString());

  // Shifts
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  db.prepare(`
    INSERT INTO shifts (applicant_id, client_id, start_time, end_time, status)
    VALUES (?, ?, ?, ?, 'assigned')
  `).run(applicant1Id, clientId, tomorrow.toISOString().split('T')[0] + 'T09:00:00', tomorrow.toISOString().split('T')[0] + 'T17:00:00');

  db.prepare(`
    INSERT INTO shifts (applicant_id, client_id, start_time, end_time, status)
    VALUES (?, ?, ?, ?, 'assigned')
  `).run(applicant2Id, clientId, tomorrow.toISOString().split('T')[0] + 'T10:00:00', tomorrow.toISOString().split('T')[0] + 'T18:00:00');

  // Seed Availability
  db.prepare("INSERT OR IGNORE INTO availability (applicant_id, date, status) VALUES (?, date('now', '+1 day'), 'available')").run(applicant1Id);
  db.prepare("INSERT OR IGNORE INTO availability (applicant_id, date, status) VALUES (?, date('now', '+2 days'), 'unavailable')").run(applicant1Id);

  // Seed Notifications
  db.prepare("INSERT OR IGNORE INTO notifications (user_id, message, type) VALUES (?, 'Welcome to Renew Rehoboth!', 'welcome')").run(applicant1Id);
  db.prepare("INSERT OR IGNORE INTO notifications (user_id, message, type) VALUES (?, 'Please upload your DBS check.', 'compliance')").run(applicant1Id);

  console.log('Database seeded successfully.');
}

export default db;
