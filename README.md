# Brighte Eats

A small full-stack application for collecting and viewing expressions of interest in Brighte Eats services.

Customers can register for delivery, pick-up, payment, or multiple services. The React frontend communicates with a real Node.js API, which validates and stores leads in a JSON file.

## How to run

### Requirements

- Node.js 20 or later
- npm

### Install

From the project root:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

### Start

```bash
npm run dev
```

This starts:

- Frontend: `http://localhost:5173`
- API: `http://localhost:3001`

The frontend uses `http://localhost:3001` by default. To use a different API URL, copy `client/.env.example` to `client/.env` and update:

```env
VITE_API_URL=http://localhost:3001
```

### Test

```bash
npm test
```

### Lint and build

```bash
npm run lint --prefix client
npm run build
```

## What I built

- A React and TypeScript registration form
- Fields for name, email, mobile, postcode, and services
- Client-side validation with field-level feedback
- Submission loading, success, and error states
- A leads list with loading, empty, error, and retry states
- A Node.js, Express, and TypeScript REST API
- `POST /api/leads` to create a lead
- `GET /api/leads` to list saved leads
- Server-side validation
- Persistent JSON file storage
- One backend integration test
- One frontend validation test

## Why I chose the storage / framework / libraries

React was required by the brief, and TypeScript makes the form data, API responses, and component props explicit.

Express provides a simple REST API without unnecessary structure for a project of this size.

I chose JSON file storage because it keeps the project easy to run and is suitable for this small, timeboxed exercise. For a production application, I would replace it with a database such as MySQL to support concurrent access, stronger data integrity, and more reliable data management.

I used native `fetch` because the frontend only needs two API requests. Vitest, React Testing Library, and Supertest provide lightweight testing for the most important frontend and backend behaviours.

## Validation strategy

Validation happens on both the client and server.

The client provides immediate feedback for:

- Required fields
- Email format
- Mobile number length and characters
- Four-digit postcode
- At least one selected service

The server repeats validation because client-side checks can be bypassed. It also trims values, normalises email addresses, removes duplicate services, and rejects unsupported service types.

The server is the authoritative source of validation.

## What I'd change or add with more time

- Replace JSON file storage with MySQL
- Add filtering by service type
- Add more tests for validation and API errors
- Make the API and CORS settings configurable
- Prevent accidental duplicate submissions

## TODOs / known gaps

- JSON file writes are not safe for concurrent requests or multiple server instances
- CORS is configured for the local Vite development URL
- Client and server lead types are duplicated
- The project is designed for local development rather than production deployment

## AI Assistance

I used AI to help plan the project structure, draft parts of the API and form, suggest validation cases, write initial tests, and review the code.

I reviewed and changed the generated output rather than accepting it unchanged. For example, the initial file-storage code treated every file read error as though the data file did not exist. I changed it so a new file is created only for an `ENOENT` error, while other errors are rethrown.

AI also suggested features and abstractions that were unnecessary for this timeboxed exercise. I chose not to add authentication, global state management, a hosted database, or an LLM feature because they would add complexity without improving the required end-to-end flow.

One limitation was that some AI-generated code was more verbose or complex than needed, so I simplified it and verified the final implementation using linting, tests, and a production build.