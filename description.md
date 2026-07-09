# Project 1 — NestJS Library Management API

## Overview

This is a **RESTful API** built with [NestJS](https://nestjs.com/) as part of a fullstack course. It implements a simple **Library Management System** where users can manage books and track borrow/return records. The database is hosted on **Neon** (serverless PostgreSQL) and accessed through **Prisma ORM v7** using the `@prisma/adapter-pg` driver adapter.

---

## Tech Stack

| Technology | Version | Role |
|---|---|---|
| NestJS | ^11.0.1 | Backend framework |
| TypeScript | ^5.7.3 | Language |
| Prisma ORM | ^7.8.0 | Database ORM |
| @prisma/adapter-pg | ^7.8.0 | PostgreSQL driver adapter |
| pg | ^8.22.0 | PostgreSQL client |
| Neon | (cloud) | Hosted PostgreSQL database |
| dotenv | ^17.4.2 | Environment variable loading |
| RxJS | ^7.8.1 | Reactive streams (used by NestJS internals) |

---

## Project Structure

```
project1/
├── prisma/
│   ├── schema.prisma          # Database schema (User, Book, Borrow models)
│   ├── migrations/            # Prisma migration history
├── src/
│   ├── main.ts                # App entry point, bootstraps NestJS
│   ├── app.module.ts          # Root module (imports all feature modules)
│   ├── app.controller.ts      # Root controller (GET / returns "hello")
│   ├── app.service.ts         # Root service
│   ├── prisma/
│   │   ├── prisma.module.ts   # Prisma module (exports PrismaService globally)
│   │   └── prisma.service.ts  # PrismaService (extends PrismaClient with pg adapter)
│   ├── user/
│   │   ├── user.module.ts     # User feature module
│   │   ├── user.controller.ts # User REST endpoints
│   │   ├── user.service.ts    # User business logic
│   │   ├── user.logger.ts     # Custom logger for the user module
│   │   └── dto/
│   │       ├── create-user.dto.ts
│   │       └── update-user.dto.ts
│   ├── book/
│   │   ├── book.module.ts     # Book feature module
│   │   ├── book.controller.ts # Book REST endpoints
│   │   ├── book.service.ts    # Book business logic
│   │   ├── book.logger.ts     # Custom logger for the book module
│   │   └── dto/
│   │       ├── create-book.dto.ts
│   │       └── update-book.dto.ts
│   ├── borrow/
│   │   ├── borrow.module.ts   # Borrow feature module
│   │   ├── borrow.controller.ts # Borrow REST endpoints
│   │   ├── borrow.service.ts  # Borrow business logic (stubs)
│   │   ├── borrow.logger.ts   # Custom logger for the borrow module
│   │   └── dto/
│   │       └── borrow.dto.ts
│   └── utils/
│       └── transform.interceptor.ts  # Global response wrapper interceptor
├── prisma.config.ts           # Prisma CLI configuration (dotenv + datasource URL)
├── .env                       # Environment variables (DATABASE_URL)
├── package.json
└── tsconfig.json
```

---

## Database Schema

Defined in `prisma/schema.prisma`. Three models with relations:

### User
| Field | Type | Notes |
|---|---|---|
| id | Int | Auto-increment primary key |
| name | String | |
| email | String | Unique |
| createdAt | DateTime | Auto-set on create |
| updatedAt | DateTime | Auto-updated |
| borrow | Borrow[] | Relation to Borrow records |

### Book
| Field | Type | Notes |
|---|---|---|
| id | Int | Auto-increment primary key |
| tittle | String | (note: typo in schema — "tittle") |
| author | String | |
| isbn | String | |
| available | Boolean | |
| createdAt | DateTime | Auto-set on create |
| updatedAt | DateTime | Auto-updated |
| borrows | Borrow[] | Relation to Borrow records |

### Borrow
| Field | Type | Notes |
|---|---|---|
| id | Int | Auto-increment primary key |
| borrowDate | DateTime | |
| returnDate | DateTime | |
| returned | Boolean | |
| userId | Int | FK to User |
| bookId | Int | FK to Book |
| createdAt | DateTime | Auto-set on create |
| updatedAt | DateTime | Auto-updated |

---

## API Endpoints

The server runs on port **3000** (or `process.env.PORT`).

### Root
| Method | Path | Description |
|---|---|---|
| GET | `/` | Returns "hello" |

### Users — `/user`
| Method | Path | Description |
|---|---|---|
| POST | `/user` | Create a new user |
| GET | `/user` | Get all users (optional `?name=` query filter) |
| GET | `/user/:id` | Get a single user by ID |
| PUT | `/user/:id` | Update a user by ID |
| DELETE | `/user/:id` | Delete a user by ID |

> Note: `getAllUser` uses Prisma (`findMany`) with name filtering and descending ID order. All other User methods still use an in-memory array.

### Books — `/book`
| Method | Path | Description |
|---|---|---|
| POST | `/book` | Create a new book |
| GET | `/book` | Get all books (optional `?title=` query filter) |
| GET | `/book/:id` | Get a single book by ID |
| PUT | `/book/:id` | Update a book by ID |
| DELETE | `/book/:id` | Delete a book by ID |

> Note: All book operations use an in-memory array — not yet connected to Prisma.

### Borrows — `/borrow`
| Method | Path | Description |
|---|---|---|
| POST | `/borrow` | Create a borrow record (stub) |
| GET | `/borrow` | Get all borrowed books (stub) |
| GET | `/borrow/:id/return` | Get returned books (stub) |
| GET | `/borrow/user/:userId` | Get borrows by user ID (stub) |
| GET | `/borrow/book/:bookId` | Get borrows by book ID (stub) |

> Note: All borrow operations are stubs — they return placeholder strings and are not yet implemented.

---

## Key Concepts Demonstrated

- **NestJS Modules** — Each feature (User, Book, Borrow, Prisma) is a self-contained module.
- **Dependency Injection** — Services and loggers are injected via constructors.
- **Custom Logger** — Each module has its own Logger class wrapping `console.log` with a `[LOG]` prefix.
- **DTOs (Data Transfer Objects)** — Plain classes define the shape of incoming request bodies.
- **ParseIntPipe** — Automatically parses and validates route parameter IDs as integers.
- **Global Response Interceptor** — `TransformInterceptor` wraps all responses in: `{ status, message: "Success", data }`.
- **Prisma v7 with Driver Adapter** — `PrismaService` extends `PrismaClient` and uses `PrismaPg` from `@prisma/adapter-pg`, passing `DATABASE_URL` from environment variables.
- **Prisma CLI Config** — `prisma.config.ts` at the project root configures the Prisma CLI with dotenv and the datasource URL for migrations.

---

## Current State / Work In Progress

- `getAllUser` is the only method fully integrated with Prisma (live database queries).
- All other User CRUD, all Book CRUD, and all Borrow operations still use in-memory data structures.
- Borrow endpoints for user/book lookup are stubs returning hardcoded strings.
- `OnModuleInit` / `OnModuleDestroy` lifecycle hooks in `PrismaService` are commented out.
- The `.env` file contains a Neon PostgreSQL connection string with SSL and channel binding.

---

## Running the Project

```bash
# Install dependencies
npm install

# Run in development (watch mode)
npm run start:dev

# Run in production
npm run start:prod

# Run tests
npm test
```

> **Important:** Make sure the `.env` file at the project root contains a valid `DATABASE_URL` before running.
