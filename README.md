# Next-Laravel Starter Kit

A production-ready **monorepo** with **Next.js 15** and **Laravel 12** — featuring a clean SRP architecture with interface-based service binding, JWT authentication, Google OAuth, and a modern React frontend.

## ✨ Features

- **Monorepo** — Turborepo + pnpm workspaces (frontend), Composer (backend)
- **Authentication** — JWT (access + refresh tokens) via php-open-source-saver/jwt-auth, with token rotation and DB-backed revocation
- **Google OAuth** — Laravel Socialite backend integration + NextAuth v5 frontend flow
- **Forgot password** — OTP-based reset flow via SendGrid email
- **SRP architecture** — Controller → Service → Repository with interface-based service binding
- **API docs** — L5-Swagger (OpenAPI) auto-generated from annotations
- **UI components** — shadcn/ui (57+ components), Tailwind CSS v4, dark mode via next-themes
- **Forms** — React Hook Form + Zod validation with reusable field wrappers (`InputField`, `SelectField`, `CheckboxField`)
- **API calls** — React Query (TanStack Query v5) with `apiFetch` wrapper + `useAccessToken()` hook for authenticated requests
- **Dashboard** — Sidebar layout (shadcn sidebar-08 block) with nav, user menu, and sign-out
- **Database** — Eloquent ORM with PostgreSQL, UUID primary keys, migrations, and seeding
- **Refresh tokens** — DB-stored with hashing, per-token revocation, rotation, and scheduled cleanup
- **Code quality** — ESLint, Prettier, Husky, lint-staged, commitlint (Conventional Commits)

## 🏗 Tech Stack

| Layer      | Technology                            | Version    |
| ---------- | ------------------------------------- | ---------- |
| Monorepo   | Turborepo + pnpm                      | 2.8 / 10.6 |
| Frontend   | Next.js (App Router, Turbopack)       | 15.5       |
| Backend    | Laravel                               | 12.x       |
| Language   | PHP                                   | 8.4+       |
| UI Library | shadcn/ui + Tailwind CSS              | v4         |
| Auth (FE)  | NextAuth (Auth.js)                    | v5 beta    |
| Auth (BE)  | php-open-source-saver/jwt-auth        | latest     |
| OAuth      | Laravel Socialite                     | latest     |
| Database   | Eloquent ORM + PostgreSQL             | latest     |
| API Docs   | L5-Swagger (OpenAPI)                  | latest     |
| Forms      | React Hook Form + @hookform/resolvers | 7.x / 5.x  |
| Validation | Zod (frontend) + Form Requests (BE)   | 3.x        |
| API Client | TanStack React Query                  | v5         |
| Language   | TypeScript (strict)                   | 5.7+       |

## 📁 Project Structure

```
next-laravel-starter-kit/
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
│   │       ├── lib/
│   │       │   ├── api-client.ts → Fetch wrapper with auth headers
│   │       │   ├── schemas.ts    → Zod validation schemas
│   │       │   ├── auth-token.ts → In-memory token store
│   │       │   └── utils.ts
│   │       ├── hooks/            → Custom hooks
│   │       ├── auth.ts           → NextAuth config (Google + Credentials)
│   │       └── middleware.ts     → Route protection
│   │
│   └── api/                      → Laravel backend (port 3003)
│       ├── app/
│       │   ├── Contracts/        → Service & repository interfaces
│       │   ├── Enums/            → Role enum
│       │   ├── Http/
│       │   │   ├── Controllers/  → AuthController, UserController
│       │   │   ├── Middleware/    → JWT auth, request logging
│       │   │   └── Requests/     → Form Request validation classes
│       │   ├── Models/           → User, RefreshToken (Eloquent)
│       │   ├── Providers/        → Service provider bindings
│       │   ├── Repositories/     → Eloquent data access layer
│       │   ├── Services/         → Business logic layer
│       │   ├── Mail/             → Mailable classes (OTP email)
│       │   └── EmailProviders/   → SendGrid provider implementation
│       ├── database/
│       │   ├── migrations/       → users, refresh_tokens tables
│       │   └── seeders/
│       ├── routes/
│       │   └── api.php           → API route definitions
│       └── config/               → jwt, cors, l5-swagger, services
│
├── packages/
│   ├── eslint-config/            → Shared ESLint config
│   └── typescript-config/        → Shared tsconfig
│
├── turbo.json
├── pnpm-workspace.yaml
├── commitlint.config.mjs
├── eslint.config.mjs
└── CLAUDE.md                     → AI assistant conventions reference
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 10.6 (`npm install -g pnpm`)
- **PHP** ≥ 8.4
- **Composer** ≥ 2.x
- **PostgreSQL** running locally (or a remote connection string)

### 1. Clone & Install

```bash
git clone <repo-url> next-laravel-starter-kit
cd next-laravel-starter-kit

# Install frontend dependencies
pnpm install

# Install backend dependencies
cd apps/api
composer install
cd ../..
```

### 2. Set Up Environment Variables

Copy the example files and fill in your values:

```bash
# Backend API
cp apps/api/.env.example apps/api/.env

# Frontend Admin
cp apps/admin/.env.example apps/admin/.env
```

#### `apps/api/.env`

```env
APP_PORT=3003
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=starter_kit
DB_USERNAME=postgres
DB_PASSWORD=postgres
JWT_SECRET=change-me-to-a-real-secret
JWT_REFRESH_SECRET=change-me-to-a-real-refresh-secret
JWT_TTL=15
JWT_REFRESH_TTL=10080
CORS_ORIGINS=http://localhost:3001,http://localhost:3002
SENDGRID_API_KEY=your-sendgrid-api-key
MAIL_FROM_ADDRESS=noreply@example.com
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

#### `apps/admin/.env`

```env
NEXT_PUBLIC_API_URL=http://localhost:3003
AUTH_SECRET=generate-with-npx-auth-secret
AUTH_URL=http://localhost:3002
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
BACKEND_URL=http://localhost:3003
```

> **Tip:** Generate `AUTH_SECRET` by running `npx auth secret`

### 3. Set Up Database

```bash
cd apps/api

# Generate application key
php artisan key:generate

# Run migrations
php artisan migrate

# (Optional) Seed the database
php artisan db:seed
```

### 4. Start Development

Start both servers with a single command from the root:

```bash
pnpm dev
```

Or start them individually:

```bash
# Backend only
pnpm dev:api

# Frontend only
pnpm dev:admin
```

| App             | URL                        |
| --------------- | -------------------------- |
| Admin (Next.js) | http://localhost:3002      |
| API (Laravel)   | http://localhost:3003      |
| Swagger Docs    | http://localhost:3003/docs |

## 📜 Available Scripts

### Root (pnpm / Turborepo)

| Command            | Description                                      |
| ------------------ | ------------------------------------------------ |
| `pnpm dev`         | Start both frontend + backend (via concurrently) |
| `pnpm dev:admin`   | Start frontend only (port 3002)                  |
| `pnpm dev:api`     | Start backend only (port 3003)                   |
| `pnpm build`       | Build frontend packages                          |
| `pnpm lint`        | Lint frontend packages                           |
| `pnpm check-types` | Type-check frontend packages                     |
| `pnpm format`      | Format all files with Prettier                   |

### Backend (apps/api — Artisan)

| Command                            | Description                        |
| ---------------------------------- | ---------------------------------- |
| `php artisan serve --port=3003`    | Start Laravel dev server           |
| `php artisan migrate`              | Run database migrations            |
| `php artisan migrate:fresh --seed` | Reset DB and re-seed               |
| `php artisan db:seed`              | Run seeders                        |
| `php artisan l5-swagger:generate`  | Regenerate Swagger/OpenAPI docs    |
| `php artisan schedule:run`         | Run scheduled tasks (prune tokens) |
| `composer install`                 | Install PHP dependencies           |

## 🔐 Authentication

The starter kit comes with a complete auth system:

### Providers

- **Credentials** — Email + password login with bcrypt hashing
- **Google OAuth** — Sign in with Google via Laravel Socialite (backend user creation) + NextAuth (frontend session)

### Flow

1. **Credentials login:** User signs in → NextAuth calls `POST /api/auth/login` on Laravel → Laravel validates, returns `{ user, accessToken, refreshToken }` → tokens stored in NextAuth JWT → `useAccessToken()` hook provides token to components → `apiFetch(path, options, token)` attaches `Authorization: Bearer <token>` to API requests
2. **Google OAuth:** User clicks "Sign in with Google" → NextAuth handles OAuth flow → on success, NextAuth calls `POST /api/auth/social-login` on Laravel with Google access token → Laravel uses Socialite to validate + upsert user → returns `{ user, accessToken, refreshToken }` → same flow as credentials from here
3. **Token refresh:** NextAuth `jwt` callback checks `accessTokenExpiry` timestamp (set at 14 min) → when expired, calls `POST /api/auth/refresh` → Laravel verifies, revokes old refresh token, issues new pair (rotation) → NextAuth JWT updated with new expiry

### Forgot Password

1. User enters email → `POST /api/auth/forgot-password` → Laravel generates 6-digit OTP, stores on user record, sends via SendGrid
2. User enters OTP → `POST /api/auth/verify-otp` → Laravel verifies OTP and expiry
3. User sets new password → `POST /api/auth/reset-password` → Laravel re-verifies OTP, hashes new password, clears OTP fields

### Route Protection

- **Frontend:** NextAuth middleware protects all routes except `/login`, `/register`, `/forgot-password`
- **Backend:** Global JWT middleware on all `/api/*` routes; `#[Public]` attribute exempts auth routes

### Refresh Tokens

- Stored in `refresh_tokens` table (hashed, with expiry and revocation timestamps)
- **Rotation:** Each refresh issues a new pair and revokes the old token
- **Revocation:** Logout revokes current token; admin can revoke all tokens for a user
- **Cleanup:** Scheduled Laravel command prunes expired/revoked tokens daily

## 🏛 Backend Architecture

Every API module follows the **Single Responsibility Principle** with interface-based service binding:

```
Controller  →  HTTP handling, Form Request validation
Service     →  Business logic (implements ServiceInterface)
Repository  →  Database queries via Eloquent (implements RepositoryInterface)
```

### Interface Binding

Controllers type-hint **interfaces only** — never concrete classes:

```php
// AppServiceProvider.php
$this->app->bind(AuthServiceInterface::class, AuthService::class);
$this->app->bind(EmailProviderInterface::class, SendGridProvider::class);
```

Swapping implementations (e.g., SendGrid → Mailgun) requires changing only the binding — no controller or service changes.

### Directory Structure

```
app/
├── Contracts/        → Interfaces (AuthServiceInterface, UserRepositoryInterface, etc.)
├── Http/Controllers/ → AuthController, UserController
├── Http/Requests/    → Form Request validation (LoginRequest, RegisterRequest, etc.)
├── Http/Middleware/   → JwtAuthenticate, RequestLogging
├── Services/         → AuthService, UserService, EmailService
├── Repositories/     → AuthRepository, UserRepository, RefreshTokenRepository
├── Models/           → User, RefreshToken
├── Enums/            → Role (USER, ADMIN)
├── Mail/             → OtpMailable
└── EmailProviders/   → SendGridProvider
```

### API Endpoints

| Method   | Path                        | Auth   | Description                |
| -------- | --------------------------- | ------ | -------------------------- |
| `POST`   | `/api/auth/register`        | Public | Create account             |
| `POST`   | `/api/auth/login`           | Public | Login, return JWT pair     |
| `POST`   | `/api/auth/refresh`         | Public | Rotate refresh token       |
| `POST`   | `/api/auth/forgot-password` | Public | Send OTP email             |
| `POST`   | `/api/auth/verify-otp`      | Public | Verify OTP code            |
| `POST`   | `/api/auth/reset-password`  | Public | Reset password with OTP    |
| `POST`   | `/api/auth/social-login`    | Public | Google OAuth via Socialite |
| `POST`   | `/api/auth/logout`          | JWT    | Revoke refresh token       |
| `GET`    | `/api/users/me`             | JWT    | Current user profile       |
| `GET`    | `/api/users`                | JWT    | Paginated user list        |
| `GET`    | `/api/users/{id}`           | JWT    | Single user by ID          |
| `PATCH`  | `/api/users/{id}`           | JWT    | Update user                |
| `DELETE` | `/api/users/{id}`           | JWT    | Delete user                |

### API Response Shapes

```jsonc
// Auth success
{ "user": { "id", "email", "name", "role" }, "accessToken": "...", "refreshToken": "..." }

// User object
{ "id", "email", "name", "role", "createdAt", "updatedAt" }

// Paginated list
{ "data": [...], "meta": { "total", "page", "limit", "totalPages" } }

// Error
{ "message": "...", "statusCode": 422, "error": "Unprocessable Entity" }
```

## 🗄 Database

### Schema

**Users table:**

| Column              | Type                 | Notes                    |
| ------------------- | -------------------- | ------------------------ |
| `id`                | UUID (PK)            | Auto-generated           |
| `email`             | string (unique)      |                          |
| `name`              | string (nullable)    |                          |
| `password`          | string (nullable)    | Nullable for OAuth users |
| `role`              | enum (USER, ADMIN)   | Default: USER            |
| `otp`               | string (nullable)    | 6-digit code             |
| `otp_expires_at`    | timestamp (nullable) | 10-minute TTL            |
| `oauth_provider`    | string (nullable)    | e.g., "google"           |
| `oauth_provider_id` | string (nullable)    | Provider's user ID       |
| `email_verified_at` | timestamp (nullable) |                          |
| `created_at`        | timestamp            |                          |
| `updated_at`        | timestamp            |                          |

**Refresh tokens table:**

| Column       | Type                 | Notes             |
| ------------ | -------------------- | ----------------- |
| `id`         | UUID (PK)            | Auto-generated    |
| `user_id`    | UUID (FK → users)    |                   |
| `token`      | string (unique)      | Hashed value      |
| `expires_at` | timestamp            |                   |
| `revoked_at` | timestamp (nullable) | Set on revocation |
| `created_at` | timestamp            |                   |
| `updated_at` | timestamp            |                   |

### Useful Commands

```bash
php artisan migrate              # Run pending migrations
php artisan migrate:fresh --seed # Reset + re-seed
php artisan db:seed              # Run seeders only
```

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

## ✅ Code Quality

| Tool        | Purpose                                                               |
| ----------- | --------------------------------------------------------------------- |
| ESLint      | Linting with `@typescript-eslint`, `consistent-type-imports` rule     |
| Prettier    | Formatting — single quotes, trailing commas, 100 char width           |
| Husky       | Git hooks — runs lint-staged pre-commit, commitlint on commit-msg     |
| lint-staged | Auto-fix lint + format on staged files before commit                  |
| commitlint  | Enforces [Conventional Commits](https://www.conventionalcommits.org/) |
| PSR-12      | PHP coding standard for Laravel backend                               |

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
