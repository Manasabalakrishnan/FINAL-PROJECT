# Recruiter Management System (ATS Dashboard)

A full-stack MERN-based Recruiter Applicant Tracking System (ATS) built as Assignment 3.

---

## Features

### Recruiter Dashboard
- Total Jobs Posted
- Active Jobs
- Closed Jobs
- Total Applications
- Shortlisted Candidates

### Job Management
- Create Jobs
- Update Jobs
- Delete Jobs
- Open / Close Jobs

### Applicant Management
- View Applicants
- Search Applicants
- Filter Applicants
- Manage Hiring Pipeline

### Hiring Workflow
Applied
→ Under Review
→ Shortlisted
→ Interview Scheduled
→ Rejected
→ Hired

### Recruiter Notes
- Add Notes
- Delete Notes
- Applicant Remarks

### Interview Management
- Schedule Interview
- Update Interview
- Cancel Interview

### Recruitment Analytics
- Jobs Analytics
- Applicants Analytics
- Hiring Metrics

### Recent Activity Panel
- Job Actions
- Applicant Actions
- Interview Actions

---

## Tech Stack

Frontend:
- React
- React Router
- Axios
- Recharts

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose

Authentication:
- JWT

Version Control:
- Git
- GitHub

---

## Folder Structure

RecruiterManagementSystem/

client/
src/
components/
pages/
services/
styles/

server/
config/
controllers/
middleware/
models/
routes/

README.md

---

## Installation

### Clone Repository

git clone YOUR_REPOSITORY_URL

cd RecruiterManagementSystem

---

## Backend Setup

cd server

npm install

Create .env

PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key

Run Backend

npm run dev

Server runs on:

http://localhost:5000

---

## Frontend Setup

cd client

npm install

npm run dev

Frontend runs on:

http://localhost:5173

---

## MongoDB Atlas Setup

### Step 1

Create Atlas Account

https://www.mongodb.com/cloud/atlas

### Step 2

Create Cluster

### Step 3

Create Database User

### Step 4

Network Access

Allow:

0.0.0.0/0

### Step 5

Connect

Copy Connection String

Example:

mongodb+srv://username:password@cluster.mongodb.net/recruiterATS

Paste into:

MONGO_URI=

---

## API Testing (Postman)

### Register Recruiter

POST

/api/auth/register

Body:

{
"name":"Admin",
"email":"admin@gmail.com",
"password":"123456",
"company":"ABC Pvt Ltd"
}

---

### Login

POST

/api/auth/login

Body:

{
"email":"admin@gmail.com",
"password":"123456"
}

Copy Token

---

### Create Job

POST

/api/jobs

Headers:

Authorization:
Bearer TOKEN

Body:

{
"title":"Frontend Developer",
"company":"ABC",
"location":"Hyderabad",
"description":"React Developer"
}

---

### Create Applicant

POST

/api/applications

{
"jobId":"JOB_ID",
"candidateName":"John Doe",
"email":"john@gmail.com",
"phone":"9876543210"
}

---

### Schedule Interview

POST

/api/interviews

{
"applicationId":"APPLICATION_ID",
"interviewDate":"2026-07-20",
"mode":"Online",
"meetingLink":"https://meet.google.com/xyz"
}

---

## Analytics Endpoint

GET

/api/analytics

Returns:

{
"totalJobs":10,
"activeJobs":7,
"closedJobs":3,
"totalApplicants":50,
"shortlisted":12,
"rejected":20,
"hired":5
}

---

## Git Commands

Initialize

git init

Add Files

git add .

Commit

git commit -m "Initial Commit"

Branch

git branch -M main

Connect Repository

git remote add origin YOUR_REPO_URL

Push

git push -u origin main

---

## Deployment

### Backend Deployment (Render)

Create Render Account

https://render.com

New Web Service

Connect GitHub Repository

Build Command:

npm install

Start Command:

node server.js

Add Environment Variables

PORT

MONGO_URI

JWT_SECRET

Deploy

---

### Frontend Deployment (Vercel)

Create Account

https://vercel.com

Import GitHub Repository

Framework:

Vite

Build Command:

npm run build

Output Directory:

dist

Deploy

---

## Future Enhancements

- CSV Export
- Bulk Applicant Actions
- Email Notifications
- Recruiter Team Roles
- Resume Upload
- AI Resume Screening
- Candidate Ranking
- Real-Time Notifications

---

## Author

Manasa Kolli

Recruiter ATS Dashboard Project