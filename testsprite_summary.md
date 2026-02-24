# TestSprite Project Summary: Recruitment Agency Operations Platform

## Overview
This is a comprehensive recruitment agency operations platform built with a React frontend and an Express.js backend using SQLite. It supports multiple roles: Admin, Client, and Applicant.

## Key Features to Test

### 1. Authentication & RBAC
- **Login Flow**: Verify users can log in with email/password.
- **Protected Routes**: Ensure unauthorized users are redirected to `/login`.
- **Role-Based Access**: Verify different dashboards for Admin, Client, and Applicant.

### 2. Job Management
- **Job Board**: Browsing, searching, and filtering jobs.
- **Job Details**: Viewing specific job information.
- **Posting Jobs**: (Admin/Client) Creating new job listings.
- **Applications**: Candidates applying for jobs and tracking status.

### 3. Applicant & Rota Management
- **Talent Pool**: Searching and filtering candidates.
- **Rota Scheduling**: Creating and assigning shifts to applicants.
- **Shift Notifications**: Mocking push notification subscriptions.

### 4. Timesheets & Compliance
- **Clock In/Out**: Applicants recording shift times.
- **Approval Workflow**: Client signing/approving timesheets.
- **Compliance**: Document uploading, expiry tracking, and verification.

### 5. Talent & Pipeline
- **Recruitment Pipeline**: Moving candidates through status stages (Applied, Interview, Hired).
- **Interviews**: Scheduling and tracking interview dates.

## Technical Details for TestSprite
- **Frontend**: React (Vite), Tailwind CSS, React Router.
- **Backend API**: Express.js running on `http://localhost:3000/api`.
- **Database**: SQLite (better-sqlite3).
- **Service Worker**: PWA support with web-push notifications.

## Testing Strategy Suggestions
- **End-to-End**: Start with the Login flow and navigate to the Dashboard.
- **API Testing**: Validate CRUD operations for Shifts, Jobs, and Timesheets.
- **Edge Cases**: Empty talent pool, expired compliance documents, overlapping shifts.
