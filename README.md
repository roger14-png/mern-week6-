🐞 MERN BugTrackr
A Full-Stack Bug Testing & Tracking System
📘 Overview

MERN BugTrackr is a full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js) to help developers and QA teams report, assign, test, and resolve software bugs efficiently.
It integrates testing and debugging best practices to ensure reliability, maintainability, and smooth project collaboration.

🎯 Objectives

Develop a systematic approach to testing and debugging MERN applications.

Implement unit, integration, and component tests across backend and frontend.

Identify and resolve issues using debugging tools and error handling mechanisms.

⚙️ Tech Stack
Layer	Technology	Purpose
Frontend	React (Vite + Tailwind CSS)	UI components and interactivity
Backend	Node.js + Express	REST API and business logic
Database	MongoDB (Mongoose)	Bug and user data storage
Testing	Jest, Supertest, React Testing Library	Unit and integration tests
Debugging	Chrome DevTools, Node Inspector, Winston	Tracking and fixing issues
🧩 Core Features
👥 User Management

Register/login (JWT authentication)

Role-based access: Admin, Developer, Tester

🐛 Bug Tracking

Report new bugs (title, description, priority, status, assigned user)

Update or delete bugs

Change bug status: Open, In Progress, Resolved

Filter and search bugs by project, priority, or status

🧪 Testing Integration

Backend tests: Helper functions and route endpoints (via Jest + Supertest)

Frontend tests: Component rendering and form validation (via React Testing Library)

Mocking: Database and API responses using jest-mock

🪲 Debugging & Error Handling

Centralized Express error-handling middleware

React Error Boundaries for client-side crash recovery

Winston logger for tracking server errors

Console logs and breakpoints during active debugging
