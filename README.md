# Employee Management System

A full-stack Employee Management System built with **Java 17, Spring Boot 3, Spring Data JPA, MySQL, React, and Vite**.

## Features
- Create, view, edit, and delete employees
- Search employees by name, email, or department
- REST API with validation and basic error handling
- React frontend with responsive layout
- MySQL persistence

## Prerequisites
- JDK 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8+

## 1. Create the database
```sql
CREATE DATABASE employee_db;
```

## 2. Configure backend
Open `backend/src/main/resources/application.properties` and update the MySQL username/password for your machine. Defaults are `root` and an empty password.

Run:
```bash
cd backend
mvn spring-boot:run
```
Backend runs at `http://localhost:8080`.

## 3. Run frontend
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | List employees |
| GET | `/api/employees/{id}` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

Example employee:
```json
{
  "firstName": "Aarav",
  "lastName": "Sharma",
  "email": "aarav@example.com",
  "department": "Engineering",
  "designation": "Software Engineer",
  "salary": 65000
}
```

## Notes
- This is a starter portfolio project. Review and customize it before presenting it as your own work.
- Update database credentials locally; never commit real passwords or secrets.
- The backend uses `spring.jpa.hibernate.ddl-auto=update` for local development.
