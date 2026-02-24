# Recruitment Agency Operations Platform

This is a comprehensive recruitment agency operations platform built with React, Vite, Express, and SQLite (for the preview).

## Features

-   **Role-Based Access Control**: Admin, Client, Staff portals.
-   **Rota Management**: Schedule shifts for staff.
-   **Timesheets**: Clock in/out and approval workflows.
-   **Compliance**: Document tracking and expiry alerts.
-   **Mobile Optimized**: Responsive design for staff on the go.

## Architecture

-   **Frontend**: React + Vite + Tailwind CSS
-   **Backend**: Express.js
-   **Database**: SQLite (Local) / Supabase (Production ready)

## Switching to Supabase

To switch from the local SQLite database to Supabase:

1.  Create a Supabase project.
2.  Run the SQL migration script provided in `supabase/schema.sql` (you need to create this based on `server/db.ts`).
3.  Set `SUPABASE_URL` and `SUPABASE_KEY` in your environment variables.
4.  Update `server/db.ts` to use `@supabase/supabase-js` instead of `better-sqlite3`.
    -   Replace `db.prepare(...).run(...)` with `supabase.from(...).insert(...)`.
    -   Replace `db.prepare(...).get(...)` with `supabase.from(...).select(...)`.

## Development

Run `npm run dev` to start the development server.
