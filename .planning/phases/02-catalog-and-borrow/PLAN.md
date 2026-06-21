# Phase 2 Plan: Catalog, Borrow/Return Backend, and Real Email Service

This plan outlines the tasks required to set up the catalog CRUD operations, search/filter criteria, borrow request and approval hooks, returns check-in logic, SMTP local infrastructure integration (MailDev), and overdue alert schedules.

## Tasks

### T01: Seeding Catalog Books & ORM Validation
* **Description**: Update the `prisma/seed.ts` script to include pre-seeded book entries (spanning different categories) to assist development and verification.
* **Requirements**: `F13` (SQLite Database)
* **Acceptance Criteria**:
  - `backend/prisma/seed.ts` updated to seed at least 3 distinct books.
  - Running `npx prisma db seed` runs successfully and updates the catalog.
* **Status**: 🔴 Pending

### T02: Book Catalog CRUD Endpoints (F04)
* **Description**: Implement creation, modification, and deletion APIs for books under `POST /api/books`, `PUT /api/books/:id`, and `DELETE /api/books/:id` restricted to librarians.
* **Requirements**: `F04` (Catalog CRUD)
* **Acceptance Criteria**:
  - Only users with role `librarian` can access these endpoints.
  - Adding a book requires unique ISBN validation.
  - Updating the `totalQuantity` appropriately recalculates the `availableQuantity`.
* **Status**: 🔴 Pending

### T03: Public Search & Filter API (F05)
* **Description**: Implement index routing `GET /api/books` with support for optional query parameter searching (`title`, `author`, `isbn`) and filtering (`category`, `available`).
* **Requirements**: `F05` (Search & Filter)
* **Acceptance Criteria**:
  - Return HTTP 200 list of books matching search/filter params.
  - Filtering by `available=true` returns only books where `availableQuantity > 0`.
* **Status**: 🔴 Pending

### T04: Borrow Requests & History Listing API (F06)
* **Description**: Create endpoints allowing students to request to borrow available books, and check their checkout queues.
* **Requirements**: `F06` (Borrow Requests)
* **Acceptance Criteria**:
  - `POST /api/borrow/request` submits a request with validation: checks available stock, blocks request if student already has active `PENDING` or `BORROWED` status for the same book.
  - `GET /api/borrow/requests` displays borrow histories (filters list for students to their own records; allows librarians to view all logs).
* **Status**: 🔴 Pending

### T05: Request Approvals, Rejections & Book Returns API (F07, F08)
* **Description**: Implement the administrative actions queue allowing librarians to approve checkout requests, reject requests, and check in returned books.
* **Requirements**: `F07` (Approvals), `F08` (Returns)
* **Acceptance Criteria**:
  - `PUT /api/borrow/requests/:id/approve` moves status to `BORROWED`, calculates due date, and decrements book stock.
  - `PUT /api/borrow/requests/:id/reject` updates status to `REJECTED`.
  - `PUT /api/borrow/requests/:id/return` moves status to `RETURNED` and increments book stock.
* **Status**: 🔴 Pending

### T06: MailDev Integration & SMTP Service Setup (F09)
* **Description**: Add `maildev` configuration to `docker-compose.yml`, install `nodemailer`, and build an SMTP transport helper in the backend to send outbound emails.
* **Requirements**: `F09` (Real SMTP Setup)
* **Acceptance Criteria**:
  - `maildev` container successfully configured in `docker-compose.yml` (SMTP port 1025, Web UI port 1080).
  - Outgoing mail service instantiates a configured `nodemailer` SMTP client reading credentials from environment variables.
* **Status**: 🔴 Pending

### T07: Automated Overdue Cron & Manual API Scan (F10)
* **Description**: Write the overdue checking algorithm, integrate `node-cron` for automated daily scanning, and build a secured manual scanning API endpoint for testing.
* **Requirements**: `F10` (Overdue Alerts)
* **Acceptance Criteria**:
  - `POST /api/borrow/overdue/scan` (Librarian only) checks for overdue checkouts, fires emails to students, and logs alerts in the database.
  - Database entry created in `OverdueAlert` table to track sent notifications.
  - Daily cron schedule configured to trigger automatic scanning.
* **Status**: 🔴 Pending

### T08: Phase 2 Integration Tests
* **Description**: Implement a test script validating catalog browsing, request submission, approvals, return states, and MailDev mail delivery triggers.
* **Requirements**: `F04`, `F05`, `F06`, `F07`, `F08`, `F09`, `F10` (Quality Check)
* **Acceptance Criteria**:
  - Executing `npm run test:catalog-borrow` runs end-to-end catalog and borrow requests tests.
  - Output displays test coverage and validation status logs.
* **Status**: 🔴 Pending
