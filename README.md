# Brighte Eats

A small full-stack take-home project for collecting and viewing expressions of interest in Brighte Eats services.

Customers can register their interest in one or more of the following services:

- Delivery
- Pick-up
- Payment

The React frontend submits leads to a real Node.js API. The API validates each request, stores the lead in a JSON file, and returns saved leads for display in the application.

## How to run

### Prerequisites

- Node.js 20 or later
- npm

### Install dependencies

Clone the repository, open a terminal in the project root, and run:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

### Start the application

```bash
npm run dev
```

This starts both applications:

- Frontend: `http://localhost:5173`
- API: `http://localhost:3001`

The API health endpoint is available at:

```text
http://localhost:3001/api/health
```

### Environment variables

The frontend uses `http://localhost:3001` as its default API URL, so no environment file is required for normal local development.

To use a different API URL, copy:

```text
client/.env.example
```

to:

```text
client/.env
```

Then update:

```env
VITE_API_URL=http://localhost:3001
```

### Run tests

Run all tests from the project root:

```bash
npm test
```

Or run them separately:

```bash
npm run test --prefix server
npm run test --prefix client
```

### Lint and build

```bash
npm run lint --prefix client
npm run build
```

## What I built

The project includes:

- A React and TypeScript registration form
- Fields for name, email, mobile, postcode, and service selection
- Client-side validation with field-level feedback
- A loading state while a lead is being submitted
- Success and error messages after submission
- A leads list loaded from the real backend API
- Loading, empty, and error states for the leads list
- A Node.js, Express, and TypeScript REST API
- `POST /api/leads` for creating a lead
- `GET /api/leads` for listing saved leads
- Server-side validation
- Persistent JSON file storage
- A backend integration test
- A frontend validation test

## Why I chose the storage / framework / libraries

### React and TypeScript

React was required by the brief. I used TypeScript to make the form values, API requests, API responses, and component props explicit.

This helps reduce mismatches between the frontend and backend and makes the code easier to understand and modify.

### Express

I chose Express because the API is small and REST-based. It provides the routing and middleware needed for this exercise without adding unnecessary complexity.

### JSON file storage

I chose JSON file storage because the exercise was timeboxed and the data model is small.

It provides persistence between server restarts while keeping setup simple for the reviewer. No database installation, credentials, or migrations are required.

For a production application, I would use PostgreSQL with:

- Schema migrations
- Database constraints
- Indexes
- Transactional writes
- Managed backups
- Appropriate authentication and access controls

The JSON implementation is not designed for concurrent writes or multiple running API instances.

### Native fetch

I used the browser's native `fetch` API because the frontend only needs two API operations. Adding another HTTP library would not provide much value at this scope.

### Vitest, React Testing Library, and Supertest

I used:

- Supertest to exercise the Express API through HTTP-style requests
- Vitest as the test runner
- React Testing Library to test the form from the user's perspective

The tests focus on the most important behaviours rather than aiming for exhaustive coverage.

## Validation strategy

Validation happens on both the client and the server.

### Client-side validation

The client validates that:

- Name is present
- Email is present and has a plausible format
- Mobile is present and contains between 8 and 15 digits
- Postcode contains exactly 4 digits
- At least one service is selected

Client-side validation gives immediate feedback and avoids unnecessary API requests.

### Server-side validation

The server repeats the validation because browser validation can be bypassed.

It also:

- Trims text values
- Normalises email addresses to lowercase
- Removes duplicate service selections
- Rejects unsupported service values
- Rejects malformed request bodies

The server is the authoritative source of validation.

I intentionally did not add business rules that were not requested, such as requiring unique email addresses or restricting mobile numbers to a particular Australian prefix.

## What I'd change or add with more time

With more time, I would:

- Replace JSON storage with PostgreSQL
- Add filtering by service type
- Add pagination for larger lead lists
- Move duplicated client and server types into a shared package
- Add structured logging
- Add request rate limiting
- Make CORS configuration environment-specific
- Add more accessibility testing
- Add tests for invalid API requests and failed network requests
- Add Docker configuration for consistent local setup
- Add production deployment configuration

## TODOs / known gaps

- JSON file storage is not safe for concurrent writes
- The application does not include authentication or authorisation
- The API does not support filtering, pagination, editing, or deletion
- CORS currently allows the local Vite development URL
- Client and server lead types are duplicated
- The project is configured for local development rather than production deployment

These limitations were accepted to keep the solution focused on the required end-to-end flow within the assessment timebox.

## AI Assistance

I used AI to help:

- Plan the application structure
- Scaffold parts of the Express API
- Draft the React form and API service
- Identify useful validation cases
- Draft the initial tests
- Review the README structure

I reviewed and adjusted the generated output rather than accepting it unchanged.

One example was the initial React data-loading implementation. It called a function from `useEffect` that synchronously updated loading state, which triggered the `react-hooks/set-state-in-effect` ESLint rule. I changed the initial loading logic so state is updated after the asynchronous request resolves, while keeping a separate retry function that can set the loading state explicitly.

I also changed the initial TypeScript server configuration from the deprecated Node module-resolution setting to `NodeNext` instead of suppressing the warning.

A limitation of the AI assistance was that some generated suggestions were more complex than this exercise required. I kept the solution deliberately small and did not add authentication, a hosted database, global state management, or an LLM integration because those additions would not improve the required core flow within the timebox.