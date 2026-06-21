# Requirements

This document details the functional and non-functional requirements for the Library Management System v2 (LMS v2), tagged with unique requirement IDs.

## 1. Authentication & Authorization (AUTH)
- **REQ-AUTH-01 (Patron Registration)**: The system shall allow new users to register as Students (Patrons) using name, email, and password.
- **REQ-AUTH-02 (User Login)**: The system shall authenticate registered users using email and password, returning a secure JWT.
- **REQ-AUTH-03 (Role-Based Access Control)**: 
  - Patrons (Students) can only view/search books and request/borrow them.
  - Librarians (pre-seeded or with a special key) can manage catalog, approve requests, and view analytics.
  - Secured endpoints must return 401/403 for unauthorized access.

## 2. Catalog Management (CAT)
- **REQ-CAT-01 (Catalog Management - Librarian)**: Librarians shall have full CRUD capability on books, including Title, Author, Category, ISBN, Description, and Quantity (Total vs Available).
- **REQ-CAT-02 (Search & Filter - All)**: Users shall be able to list, search (by title, author, ISBN), and filter books by Category and Availability status.

## 3. Borrow Request & Approval Flow (BORROW)
- **REQ-BORROW-01 (Borrow Request - Student)**: A student can request to borrow a book that is currently available, specifying a borrow period (e.g., up to 14 days). This creates a request in a `PENDING` state.
- **REQ-BORROW-02 (Request Approval - Librarian)**: Librarians can view a queue of pending borrow requests and either `APPROVE` or `REJECT` them.
  - Upon approval, the request changes to `BORROWED`, the book's available quantity decreases by 1, and a borrow date and due date are set.
  - Upon rejection, the request is marked `REJECTED`.
- **REQ-BORROW-03 (Book Return - Librarian)**: Librarians shall process returns. When a book is returned, its status changes to `RETURNED`, the available quantity increases by 1, and the return date is saved.

## 4. Notifications & Alerts (NOTIF)
- **REQ-NOTIF-01 (Email Simulation System)**: The backend shall have a modular mailer service that logs outgoing email text to files or console (mock) or sends it via custom configurations.
- **REQ-NOTIF-02 (Overdue Alerts)**: The system shall check for overdue borrow logs (where due date < current date and status is `BORROWED`) and send/log an alert notification to the student's email.

## 5. Dashboard & Analytics (DASH)
- **REQ-DASH-01 (Librarian Analytics)**: The librarian home view shall display key metrics:
  - Total Books / Books Out / Pending Approvals / Overdue Books.
- **REQ-DASH-02 (Visual Statistics)**: The dashboard shall display list or chart structures of the most active borrowers, most requested books, and monthly borrow trend data.

## 6. System & UI Design (SYS)
- **REQ-SYS-01 (Database Schema)**: The database shall be SQLite, initialized with migrations or scripts defining Tables: Users, Books, BorrowRequests, OverdueAlerts.
- **REQ-SYS-02 (Docker Support)**: The system shall be containerized. It should run with `docker-compose up` containing:
  - `backend`: Node.js/Express API.
  - `frontend`: React SPA web app.
- **REQ-SYS-03 (Sleek Minimalist UI)**: The UI shall have:
  - Clean layout, toggleable Light/Dark theme, soft shadows, clear visual hierarchy, and modern typography (Inter).
  - Micro-animations for buttons, cards, and modal states.
