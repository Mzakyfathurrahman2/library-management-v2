# Project State

## Current Position
- **Current Phase**: Phase 1: Setup, Core Infrastructure & Authentication Backend
- **Active Task**: Phase 1 completed successfully! Ready to transition to Phase 2.
- **Current Focus**: Transitioning to Phase 2 (Catalog, Borrow/Return Backend, and Real Email Service).

## Requirements Status
- **F01 (Patron Registration)**: 🟢 Completed
- **F02 (User Login)**: 🟢 Completed
- **F03 (Role-Based Access Control)**: 🟢 Completed
- **F04 (Catalog Management - Librarian)**: 🔴 Not Started
- **F05 (Search & Filter - All)**: 🔴 Not Started
- **F06 (Borrow Request - Student)**: 🔴 Not Started
- **F07 (Request Approval - Librarian)**: 🔴 Not Started
- **F08 (Book Return - Librarian)**: 🔴 Not Started
- **F09 (Real Email Notification System)**: 🔴 Not Started
- **F10 (Overdue Email Alerts)**: 🔴 Not Started
- **F11 (Librarian Analytics)**: 🔴 Not Started
- **F12 (Visual Statistics)**: 🔴 Not Started
- **F13 (Database Schema)**: 🟢 Completed
- **F14 (Docker Support)**: 🟢 Completed
- **F15 (Sleek Minimalist UI)**: 🔴 Not Started

## Active Blockers
- None

## Recent Decisions
- **Architecture**: Separated Frontend (React Vite + TypeScript) and Backend (Node + Express + TypeScript) with a SQLite database.
- **Environment**: Containerized workflow with Docker and Docker Compose.
- **Theme**: Sleek Minimalist design featuring light/dark style and soft shadows.
- **Messaging**: Integrated real SMTP email notification capability (using Nodemailer).
- **ORM Choice**: Using Prisma ORM to manage database migrations and queries in SQLite.
- **Auth Token Strategy**: Employing standard Bearer Token (Authorization Headers) for API client JWT delivery.
- **Seed Configuration**: Seeding a default librarian account `librarian@library.com` with password `Librarian123!`.
- **Database Persistence**: Persistent Docker volume maps `/app/database` containing the SQLite DB file.
