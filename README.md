# Secure Task Management System

## Setup Instructions

Install dependencies:

npm install


Run backend:

npx nx serve api

Run frontend:

npx nx serve dashboard

---

## Environment Configuration

Example:
JWT_SECRET=your-secret
DATABASE=sqlite

---

## Architecture Overview

This project uses an NX monorepo:

apps/
- api (NestJS backend)
- dashboard (Angular frontend)

libs/
- auth (RBAC logic)
- data (shared DTOs and interfaces)

Backend:
- NestJS
- JWT authentication
- Role-based access control (Owner, Viewer)
- Organization hierarchy

Frontend:
- Angular standalone components
- TailwindCSS
- JWT interceptor

---

## Data Model

Users:
- id
- email
- role
- organizationId

Tasks:
- id
- title
- description
- category
- ownerId
- organizationId

---

## Access Control

JWT authentication protects all endpoints.

Role rules:

Owner:
- View organization tasks
- Edit/delete tasks

Viewer:
- View only own tasks

---

## API Endpoints

POST /auth/login  
POST /tasks  
GET /tasks  
PUT /tasks/:id  
DELETE /tasks/:id  

---

## Testing Strategy

Backend:
- Jest unit tests for authentication
- RBAC logic testing
- API endpoint testing

Frontend:
- Component testing using Jest
- Role-based UI testing

---

## Future Improvements

- Drag and drop task ordering
- JWT refresh tokens
- RBAC caching
- Enhanced UI filtering



