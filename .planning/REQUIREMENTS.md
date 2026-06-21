# Requirements

This document details the functional and non-functional requirements for the Library Management System v2 (LMS v2), mapped with numbered Feature IDs (F-IDs).

## 1. Authentication & Authorization (AUTH)
- **F01 (Patron Registration)**: The system shall allow new users to register as Students (Patrons) using name, email, and password.
- **F02 (User Login)**: The system shall authenticate registered users using email and password, returning a secure JWT.
- **F03 (Role-Based Access Control)**: 
  - Patrons (Students) can only view/search books and request/borrow them.
  - Librarians (pre-seeded or setup via environment variables) can manage the catalog, approve requests, and view analytics.
  - Secured endpoints must return 401/403 for unauthorized access.

## 2. Catalog Management (CAT)
- **F04 (Catalog Management - Librarian)**: Librarians shall have full CRUD capability on books, including Title, Author, Category, ISBN, Description, and Quantity (Total vs Available).
- **F05 (Search & Filter - All)**: Users shall be able to list, search (by title, author, ISBN), and filter books by Category and Availability status.

## 3. Borrow Request & Approval Flow (BORROW)
- **F06 (Borrow Request - Student)**: A student can request to borrow a book that is currently available, specifying a borrow period (e.g., up to 14 days). This creates a request in a `PENDING` state.
- **F07 (Request Approval - Librarian)**: Librarians can view a queue of pending borrow requests and either `APPROVE` or `REJECT` them.
  - Upon approval, the request changes to `BORROWED`, the book's available quantity decreases by 1, and a borrow date and due date are set.
  - Upon rejection, the request is marked `REJECTED`.
- **F08 (Book Return - Librarian)**: Librarians shall process returns. When a book is returned, its status changes to `RETURNED`, the available quantity increases by 1, and the return date is saved.

## 4. Notifications & Alerts (NOTIF)
- **F09 (Real Email Notification System)**: The backend shall implement a production-ready mailer service (e.g., via Nodemailer with SMTP server configuration) to send actual emails.
- **F10 (Overdue Email Alerts)**: The system shall scan for overdue borrow logs (due date < current date and status is `BORROWED`) and send actual email notifications to the student's email.

## 5. Dashboard & Analytics (DASH)
- **F11 (Librarian Analytics)**: The librarian home view shall display key metrics:
  - Total Books / Books Out / Pending Approvals / Overdue Books.
- **F12 (Visual Statistics)**: The dashboard shall display list or chart structures of the most active borrowers, most requested books, and monthly borrow trend data.

## 6. System & UI Design (SYS)
- **F13 (Database Schema)**: The database shall be SQLite, initialized with migrations or scripts defining Tables: Users, Books, BorrowRequests, OverdueAlerts.
- **F14 (Docker Support)**: The system shall be containerized. It should run with `docker-compose up` containing:
  - `backend`: Node.js/Express API.
  - `frontend`: React SPA web app.
- **F15 (Sleek Minimalist UI)**: The UI shall have:
  - Clean layout, toggleable Light/Dark theme, soft shadows, clear visual hierarchy, and modern typography (Inter).
  - Micro-animations for buttons, cards, and modal states.
