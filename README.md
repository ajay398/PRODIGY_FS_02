# Employee Management System

A full-stack Employee Management System built using **FastAPI**, **MySQL**, and **React**. This application allows administrators to securely manage employee records with JWT authentication and complete CRUD operations.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Logout

### Employee Management
- Add Employee
- View Employees
- Edit Employee
- Delete Employee
- Search Employees
- Filter Employees
- Responsive Employee Table

### Dashboard
- Dashboard Layout
- Sidebar Navigation
- Top Navbar
- Employee Statistics Cards

### UI
- Responsive Design
- Bootstrap 5
- Professional Layout

---

## 🛠️ Tech Stack

### Frontend
- React
- React Router DOM
- Axios
- React Hook Form
- Bootstrap 5

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Passlib (Bcrypt)

### Database
- MySQL

---

# Project Structure

```
PRODIGY_FS_02/
│
├── backend/
│   ├── app/
│   │
│   ├── api/
│   ├── core/
│   ├── database/
│   ├── models/
│   ├── schemas/
│   ├── services/
│   ├── main.py
│   └── run.py
│
├── frontend/
│   ├── src/
│   │
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
└── README.md
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/PRODIGY_FS_02.git
```

```bash
cd PRODIGY_FS_02
```

---

# Backend Setup

Go to backend folder

```bash
cd backend
```

Create Virtual Environment

```bash
python -m venv venv
```

Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / Mac

```bash
source venv/bin/activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```

Create `.env`

```env
APP_NAME=Employee Management System

DEBUG=True

MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=employee_management

SECRET_KEY=your_secret_key

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=60
```

Run Backend

```bash
python run.py
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

Go to frontend folder

```bash
cd frontend
```

Install Packages

```bash
npm install
```

Run React

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | /auth/register | Register User |
| POST | /auth/login | Login User |

---

## Employee APIs

| Method | Endpoint |
|----------|----------|
| GET | /employees |
| GET | /employees/{id} |
| POST | /employees |
| PUT | /employees/{id} |
| DELETE | /employees/{id} |

---

# Authentication

This project uses **JWT Authentication**.

Login returns

```json
{
    "access_token": "JWT_TOKEN",
    "token_type": "bearer"
}
```

Use

```
Authorization

Bearer YOUR_TOKEN
```

for all protected APIs.

---

# Screens

- Login Page
- Dashboard
- Employee List
- Add Employee
- Edit Employee

---

# Future Improvements

- Pagination
- Export to Excel
- Export to PDF
- Employee Profile Photo Upload
- Dark Mode
- Email Notifications

---

# Learning Outcomes

This project demonstrates:

- FastAPI REST APIs
- SQLAlchemy ORM
- MySQL Database Integration
- JWT Authentication
- React CRUD Operations
- React Router
- Axios API Integration
- Protected Routes
- Bootstrap Responsive Design

---

# Author

**Ajay**

GitHub

https://github.com/ajay398

---

# License

This project is developed for learning purposes as part of the **Prodigy InfoTech Full Stack Development Internship**.
