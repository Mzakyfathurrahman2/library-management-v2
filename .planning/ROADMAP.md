# Roadmap

Project phases and requirements coverage.

## Phase 1: Setup, Core Infrastructure & Authentication Backend
- **Goal**: Set up workspace, SQLite database connection, JWT authentication API, and containerize baseline infrastructure.
- **Coverage**:
  - `REQ-SYS-01` (SQLite Database)
  - `REQ-SYS-02` (Docker setup)
  - `REQ-AUTH-01` (Registration API)
  - `REQ-AUTH-02` (Login API)
  - `REQ-AUTH-03` (RBAC middlewares)
- **Deliverables**:
  - `Dockerfile` / `docker-compose.yml` for local development.
  - Database schema tables (`Users`, `Books`, `BorrowRequests`, `OverdueAlerts`).
  - Running Express server in TypeScript with authentication endpoints.

## Phase 2: Catalog & Borrow/Return Workflows Backend
- **Goal**: Build all business logic APIs for books, borrow requests, librarian approvals, returns, and simulated notifications.
- **Coverage**:
  - `REQ-CAT-01` (Librarian Book CRUD API)
  - `REQ-CAT-02` (Search/Filter API)
  - `REQ-BORROW-01` (Submit borrow request API)
  - `REQ-BORROW-02` (Approve/Reject request API)
  - `REQ-BORROW-03` (Return book API)
  - `REQ-NOTIF-01` (Email simulation setup)
  - `REQ-NOTIF-02` (Overdue scanning and simulated mail logging)
- **Deliverables**:
  - REST API documentation (or summary) of working endpoints.
  - Integration/unit tests verifying request/approval transitions.

## Phase 3: Frontend Base, Theme & Authentication Views
- **Goal**: Initialize Vite + React + TypeScript, configure router, lay down core design system (Sleek Minimalist with Light/Dark toggle), and build Login/Register forms.
- **Coverage**:
  - `REQ-SYS-03` (Sleek Minimalist Theme & Light/Dark toggle)
  - `REQ-AUTH-01` & `REQ-AUTH-02` (Authentication UI integration)
- **Deliverables**:
  - Responsive layout wrapper with theme switcher.
  - Fully functional Login / Sign-up views interfacing with Phase 1 backend.

## Phase 4: Frontend Catalog & Request Flows
- **Goal**: Implement the user's book catalog browsing experience, borrowing submission, and librarian's borrow requests queue interface.
- **Coverage**:
  - `REQ-CAT-02` (Catalog UI with filters & search)
  - `REQ-BORROW-01` (Request borrowing interaction)
  - `REQ-BORROW-02` & `REQ-BORROW-03` (Librarian queue approval & return panel)
- **Deliverables**:
  - Catalog page (Grid view, Search/Filter bar, detail modals).
  - Queue management dashboard interface for librarians.

## Phase 5: Librarian Dashboard, Analytics, Overdue Alerts, & Verification
- **Goal**: Build analytics summaries, charts, email status log view, Docker-compose testing, and final bug validation.
- **Coverage**:
  - `REQ-DASH-01` & `REQ-DASH-02` (Librarian stats and graphs)
  - `REQ-NOTIF-02` (Overdue alerts verification interface)
  - Full end-to-end local validation via Docker.
- **Deliverables**:
  - Beautiful metrics widgets & visualization graphs on the Librarian Home.
  - Completed system ready for launch.
