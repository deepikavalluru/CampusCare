# CampusCare – Smart Campus Complaint Management System

A role-based campus complaint management platform that streamlines complaint submission, assignment, tracking, and resolution through a centralized system.

🌐 **Live Demo:** https://campus-care-two-sigma.vercel.app/login 
🔗 **Backend API:** https://campuscare-backend-1rcp.onrender.com  /api
📦 **Repository:** https://github.com/deepikavalluru/CampusCare

---

## 📌 Overview

CampusCare is a full-stack complaint management system designed to simplify how campus-related issues are reported and resolved.

It provides a centralized platform where students can submit and track complaints, administrators can manage and assign complaints to staff, and staff members can update complaint progress until resolution.

The system uses role-based access control to ensure that each user can access only the functionality and resources permitted for their role.

## ✨ Key Features

### 👨‍🎓 Student
- Register and log in securely.
- Submit complaints with descriptions and categories.
- View personal complaints and their current status.
- Track complaint progress.
- View complaint history.

### 👨‍💼 Administrator
- Access a centralized dashboard with complaint statistics.
- View and filter all campus complaints.
- Assign and reassign complaints to staff members.
- Set complaint priorities.
- Create and manage staff accounts.
- View complaint details and history.

### 👨‍🔧 Staff
- View complaints assigned to them.
- Access complaint details.
- Update complaint status.
- Add remarks while updating status.
- Track complaints through resolution.

## 🔄 Complaint Lifecycle

CampusCare follows a controlled complaint lifecycle:

`SUBMITTED → ASSIGNED → IN_PROGRESS → RESOLVED`

- Students submit complaints.
- Administrators review and assign complaints.
- Staff members start working on assigned complaints.
- Staff members mark complaints as resolved after completion.

The backend validates status transitions and enforces role-based permissions.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Backend | Java 21, Spring Boot |
| Security | Spring Security, JWT, BCrypt |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| Frontend | React, Vite, JavaScript |
| API Communication | Axios, REST APIs |
| Routing | React Router |
| UI Icons | Lucide React |
| API Documentation | Swagger / OpenAPI |
| Testing | JUnit 5, Mockito |
| Build Tool | Maven |
| Deployment | Render, Neon, Vercel |
| Version Control | Git, GitHub |

## 🏗️ Architecture

CampusCare follows a client-server architecture.

```text
                 ┌──────────────────────┐
                 │    React Frontend    │
                 │      (Vercel)        │
                 └──────────┬───────────┘
                            │
                       Axios / REST
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Spring Boot API    │
                 │      (Render)        │
                 ├──────────────────────┤
                 │  Spring Security     │
                 │  JWT Authentication  │
                 │  Role-based Access   │
                 │  Business Logic      │
                 │  Spring Data JPA      │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    PostgreSQL        │
                 │       (Neon)         │
                 └──────────────────────┘
```

## 🗄️ Database Design

The application uses three core entities:

| Entity | Responsibility |
|---|---|
| User | Stores student, administrator, and staff information. |
| Complaint | Stores complaint details, category, priority, status, and assignment. |
| ComplaintHistory | Maintains a record of complaint status changes and remarks. |

## 🔐 Security

- JWT-based stateless authentication.
- Password hashing using BCrypt.
- Role-based authorization for STUDENT, ADMIN, and STAFF.
- Protected REST endpoints.
- Resource ownership validation.
- Backend validation of complaint status transitions.
- Restricted administrative operations.

## 🚀 Deployment

CampusCare is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Neon PostgreSQL |

**Live Application:**  
https://campus-care-two-sigma.vercel.app

## ⚙️ Local Setup

### Prerequisites

- Java 21
- Maven
- Node.js and npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/deepikavalluru/CampusCare.git
cd CampusCare
```

### 2. Configure the backend

Navigate to the backend directory:

```bash
cd backend
```

Configure the following environment variables:

```env
DB_URL=jdbc:postgresql://localhost:5432/campuscare_db
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password

JWT_SECRET=your_jwt_secret

ADMIN_NAME=CampusCare Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

Make sure the PostgreSQL database exists before starting the application.

Run the backend:

```bash
mvn spring-boot:run
```

The backend runs at:

`http://localhost:8080`

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## 🧪 Testing

The backend includes unit tests using JUnit 5 and Mockito.

Implemented test scenarios include:

- Preventing priority updates for resolved complaints.
- Preventing reassignment of resolved complaints.
- Validating complaint status transitions.
- Preventing resolved complaints from being reopened.
- Enforcing complaint ownership.
- Restricting staff access to unassigned complaints.

## 🔮 Future Enhancements

- Email and real-time notifications.
- Complaint analytics and reporting.
- File and image attachments.
- Advanced complaint filtering and search.
- Docker-based deployment improvements.
- CI/CD automation.

## 👩‍💻 Author

**Deepika Valluru**

B.Sc. Computer Science | Software Engineering Enthusiast

---

⭐ If you find this project interesting, consider giving the repository a star!
