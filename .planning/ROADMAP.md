# Roadmap

Project phases and requirements coverage.

## Phase 1: Setup, Core Infrastructure & Authentication Backend
- **Goal**: Set up workspace, SQLite database connection, JWT authentication API, and containerize baseline infrastructure.
- **Coverage**:
  - `F13` (SQLite Database)
  - `F14` (Docker setup)
  - `F01` (Registration API)
  - `F02` (Login API)
  - `F03` (RBAC middlewares)
- **Deliverables**:
  - `Dockerfile` / `docker-compose.yml` for local development.
  - Database schema tables (`Users`, `Books`, `BorrowRequests`, `OverdueAlerts`).
  - Running Express server in TypeScript with authentication endpoints.

## Phase 2: Catalog, Borrow/Return Backend, and Real Email Service
- **Goal**: Build all business logic APIs for books, borrow requests, librarian approvals, returns, SMTP configurations, and real email notifications.
- **Coverage**:
  - `F04` (Librarian Book CRUD API)
  - `F05` (Search/Filter API)
  - `F06` (Submit borrow request API)
  - `F07` (Approve/Reject request API)
  - `F08` (Book Return API)
  - `F09` (Real Email Notification System with Nodemailer/SMTP)
  - `F10` (Overdue scanning and SMTP email dispatch)
- **Deliverables**:
  - REST API documentation (or summary) of working endpoints.
  - Working email integration configured via environment variables (SMTP host, port, user, pass).
  - Integration/unit tests verifying request/approval transitions.

## Phase 3: Frontend Base, Theme & Authentication Views
- **Goal**: Initialize Vite + React + TypeScript, configure router, lay down core design system (Sleek Minimalist with Light/Dark toggle), and build Login/Register forms.
- **Coverage**:
  - `F15` (Sleek Minimalist Theme & Light/Dark toggle)
  - `F01` & `F02` (Authentication UI integration)
- **Deliverables**:
  - Responsive layout wrapper with theme switcher.
  - Fully functional Login / Sign-up views interfacing with Phase 1 backend.

## Phase 4: Frontend Catalog & Request Flows
- **Goal**: Implement the user's book catalog browsing experience, borrowing submission, and librarian's borrow requests queue interface.
- **Coverage**:
  - `F05` (Catalog UI with filters & search)
  - `F06` (Request borrowing interaction)
  - `F07` & `F08` (Librarian queue approval & return panel)
- **Deliverables**:
  - Catalog page (Grid view, Search/Filter bar, detail modals).
  - Queue management dashboard interface for librarians.

## Phase 5: Librarian Dashboard, Analytics, Overdue Alerts, & Verification
- **Goal**: Build analytics summaries, charts, email log verification, Docker-compose testing, and final bug validation.
- **Coverage**:
  - `F11` & `F12` (Librarian stats and graphs)
  - `F10` (Overdue email triggers and log reports)
  - Full end-to-end local validation via Docker.
- **Deliverables**:
  - Beautiful metrics widgets & visualization graphs on the Librarian Home.
  - Completed system ready for launch.
