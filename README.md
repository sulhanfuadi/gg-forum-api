# GG Forum API

A production-style discussion forum backend built with **Node.js**, **Hapi**, **PostgreSQL**, and **JWT authentication** using a layered **Clean Architecture** approach.

Designed as a portfolio-ready backend project, this API emphasizes maintainability, domain-driven separation, and testability across use cases and repositories.

## What This Project Demonstrates
- Clean Architecture (Domains, Applications, Infrastructures, Interfaces)
- JWT-based authentication with refresh token flow
- Thread, comment, and reply lifecycle management
- Soft-delete behavior for comments/replies in thread detail retrieval
- Strong automated testing setup (unit + integration style)

## Core Features
- User registration and profile retrieval
- Authentication (login, refresh access token, logout)
- Thread creation and thread listing/detail
- Comment creation and deletion
- Comment reply creation and deletion

## Main Endpoints
### Users
- `POST /users`
- `GET /users/me` (auth)
- `GET /users/{userId}` (auth)

### Authentications
- `POST /authentications`
- `PUT /authentications`
- `DELETE /authentications`

### Threads
- `POST /threads` (auth)
- `GET /threads`
- `GET /threads/{threadId}`

### Comments
- `POST /threads/{threadId}/comments` (auth)
- `DELETE /threads/{threadId}/comments/{commentId}` (auth)

### Comment Replies
- `POST /threads/{threadId}/comments/{commentId}/replies` (auth)
- `DELETE /threads/{threadId}/comments/{commentId}/replies/{commentReplyId}` (auth)

## Architecture Overview
- `src/Domains/` - Business rules, entities, repository contracts
- `src/Applications/` - Use cases and application services
- `src/Infrastructures/` - DB repositories, security, HTTP server wiring
- `src/Interfaces/` - API handlers/routes and transport boundary
- `src/Commons/` - shared config and exception helpers
- `tests/` - integration helpers and data fixtures

## Environment Variables
Copy from `.env.example` and configure:
- `HOST`, `PORT`
- `PGHOST`, `PGUSER`, `PGDATABASE`, `PGPASSWORD`, `PGPORT`
- `ACCESS_TOKEN_KEY`, `REFRESH_TOKEN_KEY`, `ACCESS_TOKEN_AGE`

## Run Locally
```bash
npm install
npm run migrate up
npm run start:dev
```

## Testing
```bash
npm test
```

## Author
**Sulhan Fuadi**
