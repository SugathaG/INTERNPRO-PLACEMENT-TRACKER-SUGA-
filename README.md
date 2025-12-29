# Campus Placement Tracker

A comprehensive MERN stack web application for managing campus placement drives with three user roles: Student, Interviewer, and Admin.

## Features

### Authentication
- Role-based login (Student, Interviewer, Admin)
- Student email validation (@sece.ac.in domain required)
- User registration for all roles

### Student Features
- **Homepage Dashboard:**
  - View active placement drives and internships
  - Filter jobs by type (Placement/Internship) and search
  - Apply for jobs with eligibility validation
  - View application status and results
  - Real-time notifications
  - Account profile access via floating button

- **Profile Management:**
  - Complete academic information (CGPA, backlogs, marks)
  - Personal details (LinkedIn, department, section, interests)
  - Profile data used for job eligibility

- **Placement Status Lookup:**
  - Check placement status by register number, department, section
  - View scores and feedback from interviewers
  - Filter by company

### Interviewer Features
- **Dashboard:**
  - View total applications, selected, rejected, and pending counts
  - Access student profiles for assigned jobs
  - Sort applicants by CGPA, name, or department

- **Application Management:**
  - Review individual student applications
  - Declare results (Selected/Rejected) with feedback and scores
  - Send direct messages to students
  - View student academic details and interests

### Admin Features
- **Job Management:**
  - Post new job openings (Placements/Internships)
  - Set eligibility criteria (min CGPA, departments)
  - Assign interviewers to jobs
  - Set application deadlines

- **Communication:**
  - Send notifications to specific user roles or all users
  - View job statistics and application counts

## Database Collections

### Users
- Name, Email, Password, Role (Admin/Student/Interviewer)
- ProfileData (for students): Register number, department, section, CGPA, backlogs, LinkedIn, interests, academic marks
- Company details (for interviewers): Company name, employee ID

### Jobs
- Title, Company, Description, Job Type (Placement/Internship)
- Eligibility criteria (min CGPA, departments)
- Assigned interviewer, deadline, posted by admin

### Applications
- Student ID, Job ID, Status (Applied/Verified/Interviewed/Selected/Rejected)
- Feedback and scores from interviewers

### Notifications
- Message, Target Role (Student/Interviewer/Admin/All), Timestamp

### Messages
- Sender, Recipient, Message content, Related job

## Setup Instructions

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` file with:
   ```
   NODE_ENV=development
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start server: `npm run dev`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

### Database Setup
Create a MongoDB database with the collections mentioned above. The application will automatically create the required collections when you start using it.

## Technology Stack
- **Frontend:** React.js, Vite, Framer Motion, Lucide React
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** JWT tokens, bcryptjs
- **Styling:** CSS with glass morphism design

## Key Features Implemented
✅ Role-based authentication and authorization
✅ Student email domain validation
✅ Job application with eligibility checking
✅ Real-time notifications system
✅ Interviewer-student messaging
✅ Placement status lookup
✅ Profile management
✅ Job filtering and search
✅ Feedback and scoring system
✅ Admin dashboard with statistics
✅ Support for both placements and internships

## Usage
1. Start both backend and frontend servers
2. Register as Student (with @sece.ac.in email), Interviewer, or Admin
3. Students can browse and apply for jobs, manage profiles
4. Interviewers can review applications and communicate with students
5. Admins can post jobs, assign interviewers, and send notifications
6. Anyone can check placement status using the public lookup feature