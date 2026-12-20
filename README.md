# Campus Placement Management System

A full-stack MERN starter application with Student, Recruiter and Admin roles.

## Requirements
- Node.js 18+
- MongoDB Community Server or MongoDB Atlas

## Setup

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` in `backend/.env`.

### 2. Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL (normally http://localhost:5173).

## First admin account
Register through the app with role `student` first, then promote that user directly in MongoDB:
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```
Recruiters can register with the recruiter role. In a real deployment, restrict recruiter registration or require admin approval.

## Main features
- JWT authentication with hashed passwords and role-based API protection
- Student profile and resume URL field
- Recruiter company profile and job posting
- Search and filter jobs; student applications and status tracking
- Recruiter applicant review and status updates
- Admin overview, user list, user role management, and job oversight
- Responsive dashboard UI and placement analytics

## Notes
- Resume upload is represented by a resume URL field in this starter. Connect Cloudinary/S3 or implement validated multipart upload before production.
- Email/SMS notifications, automated resume screening and production-grade audit logs are extension points, not included integrations.
- Change the JWT secret, configure CORS, add rate limiting, validation, backups and HTTPS before deployment.
