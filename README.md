
# Employee Management System

A full-stack Employee Management System built using Java, Spring Boot, React.js and MySQL.

## Overview

This application provides a simple interface to manage employee records, track departments and view salary information. It uses Spring Boot REST APIs for backend operations and React.js for the frontend.

## Tech Stack

**Backend**
- Java 17
- Spring Boot 3
- Spring Data JPA
- Hibernate
- Maven

**Frontend**
- React.js
- JavaScript
- Vite
- CSS

**Database**
- MySQL

**Tools**
- IntelliJ IDEA
- VS Code
- Postman
- Git and GitHub

## Features

- Add new employees
- View all employee records
- Update employee details
- Delete employee records
- Search employees
- Department-wise employee tracking
- Monthly payroll calculation
- REST API integration
- Input validation and exception handling

## Project Structure

```text
Employee-Management-System/
│
├── backend/
│   └── src/
│       └── main/
│           ├── java/
│           └── resources/
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Backend Setup

1. Create a MySQL database:

```sql
CREATE DATABASE employee_db;
```

2. Configure your database username and password in:

`backend/src/main/resources/application.properties`

3. Start the backend:

```bash
cd backend
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

## Future Improvements

- User authentication and authorization
- Role-based access control
- Pagination and sorting
- Dashboard analytics
- Cloud deployment
