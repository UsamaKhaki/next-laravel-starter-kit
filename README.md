# Next-Nest Starter Kit

A production-ready **Turborepo monorepo** with **Next.js 15** and **Nest.js 11** — featuring end-to-end type safety from database to UI using **ts-rest** shared contracts.

## ✨ Features

- **Monorepo** — Turborepo + pnpm workspaces, shared packages, single lint/format config
- **End-to-end type safety** — ts-rest contracts + Zod schemas shared between frontend & backend
- **Authentication** — NextAuth v5 with Google OAuth + Credentials (email/password), JWT strategy
- **Forgot password** — OTP-based reset flow via SendGrid email
- **UI components** — shadcn/ui (57+ components), Tailwind CSS v4, dark mode via next-themes
- **Forms** — React Hook Form + Zod validation with reusable field wrappers (`InputField`, `SelectField`, `CheckboxField`)
- **Dashboard** — Sidebar layout (shadcn sidebar-08 block) with nav, user menu, and sign-out
- **API docs** — Auto-generated Swagger/OpenAPI from ts-rest contracts
- **Database** — Prisma ORM with PostgreSQL, migrations, and seeding
- **Code quality** — ESLint, Prettier, Husky, lint-staged, commitlint (Conventional Commits)
- **Backend architecture** — Single Responsibility Principle (Controller → Service → Repository)

## 🏗 Tech Stack

| Layer      | Technology                            | Version     |
| ---------- | ------------------------------------- | ----------- |
| Monorepo   | Turborepo + pnpm                      | 2.8 / 10.6  |
| Frontend   | Next.js (App Router, Turbopack)       | 15.5        |
| Backend    | Nest.js                               | 11.1        |
| UI Library | shadcn/ui + Tailwind CSS              | v4          |
| Contracts  | ts-rest + Zod                         | 3.52 / 3.24 |
| Auth       | NextAuth (Auth.js)                    | v5 beta     |
| Database   | Prisma + PostgreSQL                   | 6.19        |
| Forms      | React Hook Form + @hookform/resolvers | 7.71 / 5.2  |
| Language   | TypeScript (strict)                   | 5.7+        |

## 📁 Project Structure

```
next-nest-starter-kit/
├── apps/
│   ├── admin/                    → Next.js frontend (port 3002)
│   │   └── src/
│   │       ├── app/
│   │       │   ├── (auth)/       → Login, Register, Forgot Password
│   │       │   ├── (dashboard)/  → Protected dashboard pages
│   │       │   └── ...           → Home, Not Found, Loading, Error
│   │       ├── components/
│   │       │   ├── ui/           → shadcn components (57+)
│   │       │   ├── form-fields/  → Reusable form wrappers
│   │       │   ├── icons/        → Shared icon components
│   │       │   ├── app-sidebar.tsx
│   │       │   ├── nav-main.tsx
│   │       │   ├── nav-user.tsx
│   │       │   └── providers.tsx
│   │       ├── lib/              → tsr client, auth-token store
│   │       ├── hooks/            → Custom hooks
│   │       ├── auth.ts           → NextAuth config
│   │       └── middleware.ts     → Route protection
│   │
│   └── api/                      → Nest.js backend (port 3003)
│       └── src/
│           ├── modules/
│           │   ├── auth/         → Auth controller, service, strategies
│           │   ├── users/        → Users controller, service, repository
│           │   ├── email/        → SendGrid email service
│           │   └── health/       → Health check endpoint
│           ├── common/
│           │   ├── decorators/   → @CurrentUser() etc.
│           │   ├── filters/      → Exception filters
│           │   ├── guards/       → JwtAuthGuard
│           │   └── interceptors/ → Logging interceptor
│           ├── database/         → DatabaseService (Prisma)
│           └── main.ts           → Bootstrap, Swagger, CORS, Helmet
│
├── packages/
│   ├── contracts/                → Shared ts-rest contracts + Zod schemas
│   │   └── src/
│   │       ├── contracts/        → auth.contract.ts, users.contract.ts
│   │       └── schemas/          → auth.schema.ts, user.schema.ts, common.schema.ts
│   ├── database/                 → Prisma schema + migrations
│   ├── eslint-config/            → Shared ESLint config
│   └── typescript-config/        → Shared tsconfig
│
├── turbo.json
├── pnpm-workspace.yaml
├── commitlint.config.mjs
├── .prettierrc
├── eslint.config.mjs
└── CLAUDE.md                     → AI assistant conventions reference
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 10.6 (`npm install -g pnpm`)
- **PostgreSQL** running locally (or a remote connection string)

### 1. Clone & Install

```bash
git clone <repo-url> next-nest-starter-kit
cd next-nest-starter-kit
pnpm install
```

### 2. Set Up Environment Variables

Copy the example files and fill in your values:

```bash
# Database
cp packages/database/.env.example packages/database/.env

# Backend API
cp apps/api/.env.example apps/api/.env

# Frontend Admin
cp apps/admin/.env.example apps/admin/.env
```

#### `packages/database/.env`

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/starter_kit?schema=public"
```

#### `apps/api/.env`

```env
PORT=3003
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/starter_kit?schema=public"
JWT_SECRET="change-me-to-a-real-secret"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="change-me-to-a-real-refresh-secret"
JWT_REFRESH_EXPIRES_IN="7d"
CORS_ORIGINS="http://localhost:3001,http://localhost:3002"
SENDGRID_API_KEY="your-sendgrid-api-key"
SENDGRID_FROM_EMAIL="noreply@example.com"
```

#### `apps/admin/.env`

```env
NEXT_PUBLIC_API_URL="http://localhost:3003"
AUTH_SECRET="generate-with-npx-auth-secret"
AUTH_URL="http://localhost:3002"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
BACKEND_URL="http://localhost:3003"
```

> **Tip:** Generate `AUTH_SECRET` by running `npx auth secret`

### 3. Set Up Database

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database (creates tables)
pnpm db:push

# Or run migrations (recommended for production)
pnpm db:migrate
```

### 4. Start Development

```bash
pnpm dev
```

This starts both apps concurrently:

| App             | URL                        |
| --------------- | -------------------------- |
| Admin (Next.js) | http://localhost:3002      |
| API (Nest.js)   | http://localhost:3003      |
| Swagger Docs    | http://localhost:3003/docs |

## 📜 Available Scripts

Run from the project root:

| Command             | Description                            |
| ------------------- | -------------------------------------- |
| `pnpm dev`          | Start all apps in development mode     |
| `pnpm build`        | Build all packages & apps              |
| `pnpm lint`         | Lint all packages                      |
| `pnpm check-types`  | Type-check all packages                |
| `pnpm format`       | Format all files with Prettier         |
| `pnpm format:check` | Check formatting without writing       |
| `pnpm db:generate`  | Generate Prisma client                 |
| `pnpm db:migrate`   | Run database migrations                |
| `pnpm db:push`      | Push Prisma schema to database         |
| `pnpm db:studio`    | Open Prisma Studio (visual DB browser) |

## 🔐 Authentication

The starter kit comes with a complete auth system:

### Providers

- **Credentials** — Email + password login with bcrypt hashing
- **Google OAuth** — Sign in with Google (configure in [Google Cloud Console](https://console.cloud.google.com/apis/credentials))

### Flow

1. User signs in via NextAuth on the frontend
2. NextAuth calls the Nest.js API to validate credentials (or creates user via OAuth)
3. JWT access token is returned and stored in the NextAuth session
4. `AuthSync` component syncs the token to an in-memory store
5. `tsr` (ts-rest client) attaches `Authorization: Bearer <token>` to every API request
6. Nest.js API validates the JWT via `JwtAuthGuard`

### Forgot Password

1. User enters email → API generates a 6-digit OTP and sends it via SendGrid
2. User enters OTP → API verifies it
3. User sets new password → API updates the password hash

### Route Protection

- Frontend middleware protects all routes except `/login`, `/register`, `/forgot-password`
- Backend uses `@UseGuards(JwtAuthGuard)` on protected controllers

## 🧩 Shared Contracts

The `@repo/contracts` package is the **single source of truth** for all API types:

```typescript
// packages/contracts/src/index.ts
export const contract = c.router(
  {
    auth: authContract, // login, register, forgot-password, verify-otp, reset-password
    users: usersContract, // getMe, getUsers, getUser, updateUser, deleteUser
  },
  { pathPrefix: '/api' },
);
```

- **Backend** uses contracts with `@TsRestHandler(contract.resource.method)` decorators
- **Frontend** gets fully typed hooks automatically via `tsr.resource.method.useQuery()` / `.useMutation()`
- **Zod schemas** are shared for both API validation and form validation (`zodResolver`)

## 🎨 UI & Components

### shadcn/ui

All 57+ shadcn components are installed in `apps/admin/src/components/ui/`. Add more with:

```bash
cd apps/admin
npx shadcn@latest add <component-name>
```

### Form Field Wrappers

Reusable wrappers in `src/components/form-fields/` that combine shadcn form primitives:

```tsx
<InputField name="email" label="Email" type="email" placeholder="you@example.com" />
<SelectField name="role" label="Role" options={[{ label: 'Admin', value: 'admin' }]} />
<CheckboxField name="terms" label="I accept the terms" />
```

These use `useFormContext()` internally — just wrap your form in `<FormProvider {...form}>`.

### Dashboard Layout

Uses the shadcn **sidebar-08** block pattern with:

- Collapsible sidebar with nav items
- User menu with avatar, sign-out, profile/settings links
- Responsive — collapses on mobile with `SidebarTrigger`

### Toasts

```tsx
import { toast } from 'sonner';
toast.success('Saved successfully');
toast.error('Something went wrong');
```

### Dark Mode

Handled via `next-themes` with class-based toggling. The `ThemeProvider` is pre-configured in `providers.tsx`.

## 🏛 Backend Architecture

Every API module follows the **Single Responsibility Principle** with a 3-layer split:

```
Controller  →  HTTP handling, decorators, guards
Service     →  Business logic, validation, data transformation
Repository  →  Database queries (Prisma)
```

Example module structure:

```
modules/users/
├── users.controller.ts    → @TsRestHandler, delegates to service
├── users.service.ts       → Business logic, calls repository
├── users.repository.ts    → Prisma queries via DatabaseService
└── users.module.ts        → Module declaration
```

## 🗄 Database

### Prisma Schema

Located at `packages/database/prisma/schema.prisma`:

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String?
  password  String
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  otp          String?
  otpExpiresAt DateTime?
}

enum Role { USER  ADMIN }
```

### Useful Commands

```bash
pnpm db:studio    # Visual database browser at http://localhost:5555
pnpm db:migrate   # Create & apply migrations
pnpm db:push      # Quick schema sync (dev only, no migration file)
```

## ✅ Code Quality

| Tool        | Purpose                                                               |
| ----------- | --------------------------------------------------------------------- |
| ESLint      | Linting with `@typescript-eslint`, `consistent-type-imports` rule     |
| Prettier    | Formatting — single quotes, trailing commas, 100 char width           |
| Husky       | Git hooks — runs lint-staged pre-commit, commitlint on commit-msg     |
| lint-staged | Auto-fix lint + format on staged files before commit                  |
| commitlint  | Enforces [Conventional Commits](https://www.conventionalcommits.org/) |

### Commit Message Format

```
type(scope?): subject

# Examples:
feat(auth): add Google OAuth login
fix(api): handle duplicate email on register
refactor: migrate forms to shadcn/ui
docs: update README with setup instructions
```

**Types:** `feat`, `fix`, `refactor`, `chore`, `docs`, `style`, `perf`, `test`, `ci`, `build`

## 🤖 AI Development

This project includes a `CLAUDE.md` file at the root that serves as a conventions reference for AI assistants. It documents all architectural decisions, patterns, and practices so that Claude (or any AI) follows the project's established patterns when generating code.

## 📄 License

MIT
