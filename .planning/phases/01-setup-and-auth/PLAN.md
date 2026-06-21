# Phase 1 Plan: Setup, Core Infrastructure & Authentication Backend

This plan details the tasks required to set up the workspace, configure Prisma ORM with SQLite, implement the authentication endpoints, establish RBAC middleware, and draft the Docker orchestration files.

## Tasks

### T01: Workspace Initialization & Root Config
* **Description**: Set up the project directories, initialize git, write a global `.gitignore`, and configure base configuration structures.
* **Requirements**: `F14` (Infrastructure)
* **Acceptance Criteria**:
  - `backend/` and `frontend/` directories created.
  - `.gitignore` configured to ignore `node_modules`, `.env`, and SQLite databases (`*.db`, `*.db-journal`).
* **Status**: 🟢 Completed

### T02: Backend Project Setup & TypeScript Configuration
* **Description**: Initialize the Express API service in TypeScript with essential dependencies (`express`, `cors`, `dotenv`, `jsonwebtoken`, `bcryptjs`, and dev typings).
* **Requirements**: `F14` (Infrastructure)
* **Acceptance Criteria**:
  - `backend/package.json` initialized.
  - `backend/tsconfig.json` configured for compilation.
  - Running boilerplate server at `backend/src/index.ts`.
* **Status**: 🟢 Completed

### T03: Prisma ORM Integration, SQLite Schema & Seeding
* **Description**: Set up Prisma ORM, define the initial `User` schema (along with definitions for `Book`, `BorrowRequest`, and `OverdueAlert`), configure migrations, and write a database seeding script to insert the default librarian user.
* **Requirements**: `F13` (SQLite Database)
* **Acceptance Criteria**:
  - `backend/prisma/schema.prisma` successfully created with the SQLite datasource.
  - Migrations initialized and database tables created.
  - Database seed script populated with one default librarian account (`librarian@library.com` / `Librarian123!`).
  - Running `npx prisma db seed` successfully populates the librarian user.
* **Status**: 🟢 Completed

### T04: User Authentication Controller (F01, F02)
* **Description**: Create helper utilities for password hashing (`bcryptjs`) and JWT creation, and implement registration/login route controllers.
* **Requirements**: `F01` (Registration), `F02` (Login)
* **Acceptance Criteria**:
  - `POST /api/auth/register` creates a student user with hashed password and role defaulting to `student`.
  - `POST /api/auth/login` checks credentials and returns a valid JWT Bearer token on success.
  - Endpoint responses return correct status codes (`200`/`201` for success, `400`/`401` for failures).
* **Status**: 🟢 Completed

### T05: Auth & Role-Based Access Control Middlewares
* **Description**: Build JWT verification middleware and role enforcement middleware to secure endpoints based on user roles (`student` vs `librarian`).
* **Requirements**: `F03` (RBAC rules)
* **Acceptance Criteria**:
  - `authenticateJWT` middleware extracts user context from the `Authorization: Bearer <token>` header.
  - `requireRole(role)` middleware permits or blocks requests.
  - Unauthorized requests return `401 Unauthorized` or `403 Forbidden` status codes.
  - `GET /api/auth/me` retrieves details of the currently logged-in user to verify the token context.
* **Status**: 🟢 Completed

### T06: Docker Configuration for Services
* **Description**: Write `Dockerfile` configurations for the backend API and frontend React placeholder, and orchestrate them using `docker-compose.yml` with SQLite persistence.
* **Requirements**: `F14` (Docker Setup)
* **Acceptance Criteria**:
  - `backend/Dockerfile` defines a multi-stage production container build.
  - Root `docker-compose.yml` coordinates the `backend` running on port `5000` and maps a persistent volume for the database file (`sqlite-data`).
* **Status**: 🟢 Completed

### T07: Automated Integration Tests for Auth & API
* **Description**: Implement a test suite or verification script to test the APIs for user registration, user login, token-based requests, and RBAC security rules.
* **Requirements**: `F01`, `F02`, `F03` (Quality Check)
* **Acceptance Criteria**:
  - Testing suite can register students, authenticate, block students from librarian paths, and allow librarian logins.
  - Runs cleanly via package commands (e.g. `npm run test` or a dedicated shell script).
* **Status**: 🟢 Completed
