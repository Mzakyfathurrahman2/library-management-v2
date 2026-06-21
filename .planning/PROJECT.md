# Project: Library Management System v2

A modern, containerized web application for managing library books, borrow requests, patron access (Student), and librarian operations.

## Overview
Library Management System v2 (LMS v2) is designed to replace traditional paper-based or basic library catalogs with an interactive, spec-driven, and highly visual digital experience. The system streamlines the borrowing flow, allowing students to search/filter books and submit request approvals, which librarians can easily manage and track from a central dashboard.

## Core Values
- **Security & RBAC**: Strict separation of student and librarian roles secured by JWT authentication.
- **Workflow Efficiency**: A clear digital request/approval loop for checking out books.
- **User Experience**: A sleek, minimalist light/dark-themed UI with premium typography and smooth transitions.
- **Portability**: Fully containerized using Docker and Docker Compose for easy local setup and deployment.

## Tech Stack
- **Frontend**: React + TypeScript (Vite SPA) + CSS Modules / Tailwind CSS (Sleek Minimalist style)
- **Backend**: Node.js + Express + TypeScript
- **Database**: SQLite (local single-file database for light-weight deployment)
- **Authentication**: JWT-based access tokens with secure cookies or authorization headers
- **Containerization**: Docker, Docker Compose

## System Constraints & Scope
- Single-instance SQLite database runs inside the backend container (using persistent Docker volumes).
- Email notifications for overdue alerts are simulated (mock email client, log output, or configurable SMTP service).
- The user interface supports a toggleable Light/Dark theme.
