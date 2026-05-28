# CodeCollab - Real-Time Code Collaboration Platform

## Overview

CodeCollab is a full-stack real-time collaborative coding platform that enables multiple users to work together on coding projects simultaneously. The platform integrates live code editing, project management, real-time communication, secure code execution, and role-based access control within a single web-based environment.

The system is designed to improve collaboration, productivity, and communication among developers, students, and remote teams.

---

## Features

* Real-time collaborative code editing
* Live chat and communication
* Project and file management
* Role-based access control (Owner, Editor, Viewer)
* JWT-based authentication and authorization
* Secure code execution using Docker
* Version management and file tracking
* Real-time synchronization using WebSocket
* Responsive and modern user interface

---

## Technologies Used

### Frontend

* React.js
* JavaScript
* CSS
* Vite

### Backend

* Java
* Spring Boot
* Spring Security
* WebSocket
* JWT Authentication

### Database

* PostgreSQL

### Containerization

* Docker

### Build Tools

* Maven
* npm

---

## Project Structure

```bash
CodeCollab/
│
├── frontend/
├── backend/
├── docker/
└── README.md
```

---

## Installation and Setup

### Clone Repository

```bash
git clone https://github.com/Urmila-Bhadagave/CodeCollab.git
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Backend Setup

```bash
cd backend
mvn spring-boot:run
```

---

## Database Setup

1. Install PostgreSQL
2. Create a database
3. Configure database credentials in:

```bash
backend/src/main/resources/application.yaml
```

---

## Docker Setup

Make sure Docker is installed and running for secure code execution.

---

## Main Modules

* Authentication Module
* Project Management Module
* Real-Time Code Editor
* Chat System
* File Management
* Code Execution Engine
* Role-Based Access Control

---

## Applications

* Collaborative software development
* Coding interviews
* Online coding practice
* Educational institutions
* Remote development teams
* Coding bootcamps

---

## Future Enhancements

* Support for more programming languages
* Video/audio collaboration
* AI-assisted coding suggestions
* Git integration
* Cloud deployment

---

## Author

Urmila Uttam Bhadagave

---

## License

This project is developed for educational and internship purposes.
