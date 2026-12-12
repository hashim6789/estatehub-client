# EstateHub — Frontend

> Next.js (App Router) frontend for the EstateHub real-estate platform:
> public property browsing with search/filters/pagination, property details with
> gallery + similar properties + inquiry form, and an authenticated dashboard to
> manage your listings and received inquiries.

**Dev URL:** [http://localhost:3000](http://localhost:3000) · **Requires the backend running** — see [`../backend/README.md`](../backend/README.md) (the frontend is useless without `http://localhost:5000/api` answering).

---

## Table of Contents

1. [Tech stack](#1-tech-stack)
2. [Prerequisites](#2-prerequisites)
3. [Setup — step by step](#3-setup--step-by-step)
4. [Available scripts](#4-available-scripts)
5. [User journeys](#5-user-journeys)
6. [Routes](#6-routes)
7. [Architecture](#7-architecture)
8. [Project structure](#8-project-structure)
9. [API integration](#9-api-integration)
10. [Validation](#10-validation)
11. [Styling, components & states](#11-styling-components--states)
12. [SEO & Next.js configuration](#12-seo--nextjs-configuration)
13. [Troubleshooting](#13-troubleshooting)
14. [Known limitations](#14-known-limitations)

---

## 1. Tech stack

Versions below are taken from `package.json` of this project.

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router, `src/app`) | `16.5.1` |
| UI runtime | React / React DOM | `19.3.1` |
| Language | TypeScript (strict) | `^5` |
| Styling | Tailwind CSS v4 (CSS-first, `@import "tailwindcss"`) + `@tailwindcss/turbopack` | `4.3.3` |
| HTTP client | Axios (single configured instance, cookie credentials) | `^1.22.0` |
| Forms | React Hook Form | `^7.93.0` |
| Validation | Zod (+ `@hookform/resolvers`) | `^4.6.7` / `^7.0.12` |
| Toasts & confirms | SweetAlert2 (lazily imported, browser-only) | `^11.26.26` |
| Icons | lucide-react | `^1.88.0` |
| Linting | ESLint flat config (`eslint-config-next` core-web-vitals + TypeScript) | `^10` / `16.5.1` |

There is **no global state library and no data-fetching cache library** (no Redux/React Query): server state lives in small custom hooks (`src/hooks/`), auth state in a React context (`AuthProvider`), and every page handles its own loading/error/empty states.

---

## 2. Prerequisites

1. **Node.js 20 LTS or newer** and npm — check with `node --version` and `npm --version`.
2. **The backend running** at `http://localhost:5000` (default) — complete [`../backend/README.md`](../backend/README.md) Steps 1–7 first (PostgreSQL + Cloudinary env + `prisma generate`/`migrate deploy` + `npm run dev`). The frontend origin must be `http://localhost:3000` because the backend CORS allowlist and cookie settings are built around it.
3. Nothing else — no database or image service is contacted directly by the browser app; images go through the backend to Cloudinary.

---

## 3. Setup — step by step

### Step 1 — Install dependencies

```bash
cd frontend
npm install
```

### Step 2 — Configure the API URL (`.env.local`)

Copy the example env file, then adjust if your backend is not on the default port:

```bash
# Windows (cmd / PowerShell)
copy .env.example .env.local

# macOS / Linux
cp .env.example .env.local
```

`.env.local` content (template: `.env.example`):

```ini
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

| Variable | Used by | Notes |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `src/constants/api.constant.ts` → Axios `baseURL` | Public (browser-visible) var — the `NEXT_PUBLIC_` prefix is required. Falls back to `http://localhost:5000/api` when unset. **Include `/api`** — service paths like `/properties` are appended to it. Changing it requires a dev-server restart. |

> Keep `.env.local` out of git — it is covered by `.gitignore` (`.env*`). (.env.local already exists in this working copy; on a fresh clone you must create it.)

### Step 3 — Make sure the backend is running (separate terminal)

```bash
cd ../backend
npm run dev        # http://localhost:5000 · docs at http://localhost:5000/api-docs
```

### Step 4 — Run the frontend (development)

```bash
npm run dev        # next dev → http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000). You should see the EstateHub home page (hero search, categories, featured properties). If featured properties are empty, that is expected on a fresh database — create one via Step 5 below.

### Step 5 — Smoke-test the whole flow

1. **Register** at `/register` (name ≥ 2 chars, valid email, password ≥ 8 chars + matching confirmation) → you are redirected to `/login`.
2. **Log in** at `/login` → redirected to `/dashboard` (the backend sets httpOnly `accessToken`/`refreshToken` cookies; the UI never sees the JWTs).
3. **Add a property** via “Add Property” (`/properties/new`) with **at least one real image** (JPEG/PNG/…, ≤ 5 MB) → appears under `/dashboard/properties` and on `/properties`.
4. **Browse** `/properties`, use search + filters + pagination; open a property to see the gallery, details, “Similar properties” and the inquiry form.
5. **Send an inquiry** from a property page (as guest or logged-in user).
6. As the property owner, open `/dashboard/inquiries` and move the inquiry: `PENDING → CONTACTED → CLOSED`.

### Step 6 — Production build (when deploying)

```bash
npm run build      # next build (also type-checks)
npm start          # next start — serves the production build
```

Set `NEXT_PUBLIC_API_URL` to your **deployed** backend URL **before** `npm run build` (public env vars are inlined at build time), and point the backend CORS origin at your deployed frontend origin (see backend README → Known limitations) — otherwise cookie auth will fail with `401`s.

---

## 4. Available scripts

| Script | Command | What it does |
|---|---|---|
| `npm run dev` | `next dev` | Development server at `http://localhost:3000` (Turbopack CSS rule applies) |
| `npm run build` | `next build` | Production build + type-check |
| `npm start` | `next start` | Serve the production build (run `npm run build` first) |
| `npm run lint` | `eslint` | Lint with the flat config in `eslint.config.mjs` |

There is **no test script** in this project.

---

## 5. User journeys

**Guest**

1. Home (`/`) — hero search (location + category) jumps to `/properties?location=…&propertyType=…`; category cards do the same; “Featured Properties” loads the 3 newest featured listings.
2. Browse `/properties` — search by city/location, filter by min/max price, property type, bedrooms (minimum), sort (newest / price ↑ / price ↓), 6 per page with pagination.
3. Property detail `/properties/[id]` — image gallery (prev/next + counter), beds/baths/area, description, similar properties, and the public inquiry form (name/email/message; optional phone is a backend-only field — the form does not collect it).

**Authenticated user** (all dashboard routes are client-side guarded — unauthenticated visitors are redirected to `/login`; the backend independently enforces auth with the JWT cookie, so a forged client guard gains nothing)

1. Register → login → `/dashboard` (profile summary + shortcuts to “My Properties” and “My Inquiries”).
2. `/dashboard/properties` — your listings (including drafts), edit/delete (delete asks for SweetAlert confirmation), “Add Property”.
3. `/properties/new` and `/properties/[id]/edit` — the same `FormBuilder`-driven form; on edit you can mark existing images for removal (deleted on save) and must always keep ≥ 1 image.
4. `/dashboard/inquiries` — inquiries received on your properties, filterable by status, with forward-only status actions (`PENDING → CONTACTED → CLOSED`) and pagination.

**Session behaviour:** on every load `AuthProvider` calls `GET /auth/me` to restore the user; the Axios layer transparently refreshes an expired access token once (`POST /auth/refresh`) and retries the original request (§9). Logout clears the backend cookies and the context user. Already-logged-in users hitting `/login` or `/register` are redirected to `/dashboard`.

---

## 6. Routes

All routes live in `src/app/` (App Router). Pages are intentionally thin: they render JSX and delegate logic to hooks in `src/hooks/`.

| Route | File | Auth | What it does |
|---|---|---|---|
| `/` | `src/app/page.tsx` | public | Hero search, categories, featured properties, “Why EstateHub”, CTA |
| `/login` | `src/app/login/page.tsx` | guest¹ | Login form → `/dashboard` |
| `/register` | `src/app/register/page.tsx` | guest¹ | Register form → `/login` |
| `/properties` | `src/app/properties/page.tsx` | public | Search/filter/sort + paginated grid (`PropertyCard`); “Add Property” button only when logged in |
| `/properties/[id]` | `src/app/properties/[id]/page.tsx` → `PropertyDetailsClient.tsx` | public | Server wrapper awaits `params` (Next 16) and renders the client detail: gallery, facts, description, inquiry form, similar properties; Edit button if you own it |
| `/properties/new` | `src/app/properties/new/page.tsx` | 🔒² | Create-property form (≥ 1 image required) |
| `/properties/[id]/edit` | `src/app/properties/[id]/edit/page.tsx` | 🔒² | Edit own property; remove/replace images |
| `/dashboard` | `src/app/dashboard/page.tsx` | 🔒² | Account overview (name, email, role + shortcuts) |
| `/dashboard/properties` | `src/app/dashboard/properties/page.tsx` | 🔒² | Manage my listings (`DashboardPropertyCard`, delete with confirm) |
| `/dashboard/inquiries` | `src/app/dashboard/inquiries/page.tsx` | 🔒² | Received inquiries, status filter + status updates (`InquiryCard`) |
| — | `src/app/not-found.tsx`, `error.tsx`, `global-error.tsx` | — | 404 / route error / root error fallbacks |

¹ Logged-in users are redirected away to `/dashboard`. ² Client-side guard via `useAuth` + `router.replace('/login')` while unauthenticated (there is deliberately **no `middleware.ts`** — the backend cookie check is the real security boundary).

Listing filters are read from URL search params (`location`/`city`, `propertyType`/`type`, `minPrice`, `maxPrice`, `bedrooms`, `sort`) so home-page search deep-links work and filters survive navigation within the page (draft vs. applied filter state lives in `usePropertyList`).

---

## 7. Architecture

```text
Page (src/app/**/page.tsx)            ← thin: JSX only (+ Suspense/Loader)
   ↓ uses
Hook (src/hooks/**)                   ← all state & effects (forms, lists, details, pagination)
   ↓ calls
Service (src/services/*.service.ts)   ← typed endpoints: auth / property / inquiry
   ↓ via
apiClient (src/configs/api.configs.ts)← Axios + withCredentials, 401→refresh→retry, ApiError
   ↓ httpOnly cookies
Backend API (../backend)  ──►  /api/...   (see ../backend/README.md)
```

Cross-cutting pieces:

- **Auth state** — `src/providers/AuthProvider.tsx` exposes `user`, `isLoading`, `login`, `register`, `logout`, `refreshSession` via context + `useAuth()`; wired once in the root layout (`src/app/layout.tsx`) around `Navbar`/`Footer`. `register` does **not** log you in (backend sets no cookies on register) — the UI redirects to `/login`.
- **Forms** — one generic component, `src/components/form/FormBuilder.tsx` (React Hook Form + Zod resolver), driven by field-definition arrays in `src/constants/` (`LOGIN_FIELD`, `REGISTER_FIELD`, `propertyFormFields`, `inquiryFormFields`). It renders text/email/password/number/textarea/select/checkbox/file inputs, de-duplicates picked files, shows per-file size + remove buttons, inline Zod errors and a top-level server-error banner.
- **Conversions** — `src/conversions/property.conversion.ts`: `normalizeProperty` (Decimal price → number, derives `location`/`type`/cover `image`, guarantees an `images` array) and `propertyToFormData` (form values + `File`s + `removeImageIds` → `FormData`).
- **Toasts/dialogs** — `src/configs/toast.configs.ts`: a typed wrapper over SweetAlert2 (`success/error/warning/info` toasts, `confirm()` modal returning a boolean, `loading()`), lazily `import()`ed so it only runs in the browser.
- **Constants everywhere** — route paths, endpoint paths, UI strings, validation messages and shared enums live in `src/constants/` instead of being scattered as literals in components; types live in `src/types/`.

---

## 8. Project structure

```text
frontend/
├── public/                        # static assets (svg placeholders from scaffolding)
├── src/
│   ├── app/                       # App Router pages & layouts (see §6 route table)
│   │   ├── layout.tsx             # root layout: metadata, AuthProvider, Navbar, Footer, global CSS
│   │   ├── globals.css            # Tailwind v4 entry (@import "tailwindcss") + theme vars
│   │   ├── error.tsx / global-error.tsx / not-found.tsx
│   │   └── properties/[id]/PropertyDetailsClient.tsx  # client detail body (gallery/inquiry/similar)
│   ├── components/
│   │   ├── layout/                # Navbar, Footer
│   │   ├── home/                  # Hero, Categories, FeaturedProperties, WhyChooseUs
│   │   ├── properties/            # PropertyCard, DashboardPropertyCard, PropertyInquiryForm, SimilarProperties
│   │   ├── inquiries/             # InquiryCard (owner view + status actions)
│   │   ├── form/                  # FormBuilder.tsx (+ types.ts, index.ts)
│   │   └── ui/                    # Loader, ErrorState, Pagination
│   ├── hooks/
│   │   ├── usePaginatedList.ts    # generic paginated-list engine (page + query key + reload)
│   │   ├── auth/                  # useLoginForm, useRegisterForm (redirect-if-authed + submit)
│   │   ├── property/              # usePropertyList (filters), usePropertyDetails (gallery/similar),
│   │   │                          # useProperties (list/create/edit/delete), useFeaturedProperties
│   │   └── inquiry/               # useMyInquiries (status filter + updates)
│   ├── providers/
│   │   └── AuthProvider.tsx       # session context (GET /auth/me on load)
│   ├── services/                  # auth.service.ts, property.service.ts, inquiry.service.ts
│   ├── configs/                   # api.configs.ts (Axios + ApiError), toast.configs.ts, index.ts
│   ├── constants/                 # api/auth/property/inquiry/home/shared constants, routes, UI strings
│   ├── types/                     # auth.type.ts, property.type.ts, inquiry.type.ts, pagination.type.ts
│   ├── validations/               # Zod schemas mirroring the backend (auth/, property/, inquiry/)
│   ├── conversions/               # property.conversion.ts (normalize + FormData builder)
│   └── utils/                     # query.util.ts (buildQueryString)
├── .env.example                   # NEXT_PUBLIC_API_URL template (copy to .env.local)
├── next.config.ts                 # cacheComponents, partialPrefetching, Turbopack Tailwind CSS rule
├── eslint.config.mjs              # ESLint flat config (Next core-web-vitals + TypeScript)
├── tsconfig.json                  # strict TS; alias "@/*" → "./*" (imports look like "@/src/…")
└── package.json
```

> **Import-alias gotcha:** `tsconfig.json` maps `@/*` to the project root (`"./*"`), not to `src/` — that is why imports read `@/src/components/…`. Keep that convention when adding files.

---

## 9. API integration

All HTTP goes through `apiClient` (`src/configs/api.configs.ts`):

- One Axios instance: `baseURL = NEXT_PUBLIC_API_URL` (fallback `http://localhost:5000/api`), `withCredentials: true` (httpOnly cookies travel automatically — the frontend never handles JWTs).
- `FormData` payloads automatically drop the default `Content-Type: application/json` header so the browser sets the multipart boundary.
- **401 handling:** for any path except `login`/`register`/`refresh`, a `401` triggers **one** `POST /auth/refresh` and, on success, **one retry** of the original request. Failures surface as a typed `ApiError(message, status)` carrying the backend's `{ error }` message.
- Services (`src/services/`) are the only callers: `registerUser`, `loginUser`, `getMe`, `logoutUser`; `listProperties`, `listFeaturedProperties`, `listMyProperties`, `getProperty`, `getSimilarProperties`, `createProperty`, `updateProperty`, `deleteProperty`; `createInquiry`, `listMyInquiries`, `updateInquiryStatus`. Endpoint paths are centralised in `src/constants/api.constant.ts` + `auth.constant.ts`.
- Responses follow the backend envelope `{ data, message }` / `{ error }`; services unwrap `data` and normalize properties (`normalizeProperty`) before hooks/pages consume them.

**Image flow (create/edit property):** `FormBuilder` collects `File` objects → Zod file validation (§10) → `propertyToFormData` builds `FormData` (scalar fields stringified, files appended as repeated `images`, removals as repeated `removeImageIds`) → backend Multer + magic-byte check + Cloudinary (§11 of the backend README) → returned property is normalized and shown. If an API property somehow has no images, cards/details fall back to an Unsplash placeholder (`PROPERTY_IMAGE_FALLBACK`) — display-only; the backend still requires a real upload.

---

## 10. Validation

Client-side Zod schemas in `src/validations/` mirror the backend rules so users get instant feedback; the backend re-validates everything (never trust the client). Messages come from `src/constants/*.constant.ts`.

| Schema | Rules (highlights) |
|---|---|
| `login.schema.ts` | valid email · password required |
| `register.schema.ts` | name ≥ 2 · valid email · password ≥ 8 · `confirmPassword` required and must match (refine on `confirmPassword`) |
| `property.schema.ts` | title ≥ 3 · description ≥ 10 · price > 0 · city ≥ 2 · address ≥ 5 · `propertyType`/`listingType` enums · bedrooms/bathrooms integers ≥ 0 · area > 0 · images: image mimetype only, ≤ 5 MB each, **≥ 1 required on create** (`createPropertySchema`), optional on edit |
| `inquiry.schema.ts` | name ≥ 2 · valid email · message 10–2000 chars |

Additional guards beyond schema: `useProperties` blocks create/edit submits that would leave a property with zero images (kept existing + new files), the edit page tracks `removeImageIds`, and inquiry status buttons only offer the legal forward transitions (`PENDING → CONTACTED/CLOSED`, `CONTACTED → CLOSED`) mirroring the backend rule.

Note: `confirmPassword` is a frontend-only field — it is sent in the register payload but ignored/stripped by the backend Zod schema.

---

## 11. Styling, components & states

- **Tailwind CSS v4, CSS-first:** `src/app/globals.css` starts with `@import "tailwindcss"`; there is no `tailwind.config.*`. The Turbopack rule in `next.config.ts` wires the CSS through `@tailwindcss/turbopack`.
- **Design tokens:** a small set of constants (`src/constants/shared.constant.ts` currency `₹`, `src/constants/home.constant.ts`, `property.constant.ts` UI strings…) keeps copy consistent; brand name is **EstateHub**.
- **Responsive by default:** grids collapse `lg → sm → 1` column (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`), detail layout stacks (`lg:grid-cols-3` with inquiry aside), navbar collapses behind a menu button.
- **Every async surface has three states** — `Loader` (spinner + label), `ErrorState` (message + optional retry), and an explicit empty state (“No properties found”, “No inquiries yet.”…): home featured section, listing page, detail page (`Suspense` fallback in the server wrapper), both dashboards, and both auth forms (server-error banner). `Pagination` is shared by `/properties` and `/dashboard/inquiries`; lists fetch **6 items per page** by default.
- **Feedback:** SweetAlert2 toasts for success/error (3.5 s, bottom-end, pause-on-hover) and a danger-styled confirm modal before property deletion.
- **Icons:** `lucide-react` (gallery chevrons, file/remove icons in `FormBuilder`, etc.) — no icon fonts or copied SVGs.

---

## 12. SEO & Next.js configuration

What **is** implemented:

- **Root metadata** in `src/app/layout.tsx`: `title: "EstateHub | Find Your Perfect Property"`, `description: "Discover properties and find your dream home."` (from `APP_META`), applied site-wide via the App Router `metadata` export; semantic landmarks (`header/main/footer`), descriptive `alt`/aria-labels on interactive controls.
- **Next 16 patterns:** async `params`/`searchParams` (`await params`, `use(searchParams)` on the client), `Suspense` boundaries with `Loader` fallbacks on `/properties`, `/properties/[id]` and `/properties/[id]/edit`, and reusable `error.tsx` / `global-error.tsx` / `not-found.tsx` boundaries.
- **`next.config.ts`:** `cacheComponents: true`, `partialPrefetching: true`, and the Turbopack rule that feeds `*.css` through `@tailwindcss/turbopack`.

What is **not** (yet) — stated honestly because the assignment asks for SEO-friendly detail pages:

- Property detail pages are **client-fetched** (`usePropertyDetails` + Axios in `PropertyDetailsClient`), so crawlers that do not execute JS will not see the property title/price/description/image in the initial HTML, and there is no per-property `generateMetadata`, Open Graph tags, JSON-LD, `generateStaticParams`, or ISR/`revalidate`. The server wrapper only awaits `params` and renders the client component inside `Suspense`.
- Recommended upgrade path: fetch the property in the server component (or `generateMetadata`) with the backend URL, render the gallery/body on the server, keep only the inquiry form interactive (`"use client"`), and add `openGraph`/`twitter` images from `property.images[0]` plus `revalidate` — the backend endpoint `GET /properties/:id` already returns everything needed.

---

## 13. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Blank page / `Failed to load properties` on home & listing | Backend not running, or wrong API URL | Start the backend (`npm run dev` in `../backend`); confirm `NEXT_PUBLIC_API_URL` in `.env.local` matches it; restart `npm run dev` after env changes |
| Everything `401`s right after a successful login | Frontend not served from `http://localhost:3000` (backend CORS + `SameSite=Lax` cookies are origin-bound) | Run the frontend on port **3000** on `localhost`; make sure you did not open the dev server via a different host (e.g. `127.0.0.1` vs `localhost` cookies are separate) |
| Login “works” but dashboard bounces back to `/login` | `GET /auth/me` failing — access cookie missing/expired and refresh failed | Check the Network tab for `/auth/me` + `/auth/refresh`; verify both backend JWT secrets are set and the backend was restarted after `.env` changes |
| `At least one image is required` on create-property | No file picked, or all picked files were removed in `FormBuilder` | Attach ≥ 1 image ≤ 5 MB (JPEG/PNG/GIF/WebP/BMP/AVIF) — SVG is rejected by the backend |
| Image rejected with “Only image files are allowed” | Non-image file (or renamed PDF/DOCX), spoofed mimetype, or SVG | Use a genuine image file; the backend verifies magic bytes, not just the extension |
| Create/edit fails with `403 Forbidden` | Editing/deleting a property you do not own (or session user ≠ owner) | Only the owner sees Edit/Delete; if this appears, re-login as the owner account |
| Inquiry → `409` | Same email already inquired about this property within 24 h (backend anti-spam) | Wait 24 h or use a different email |
| Inquiry submit → `429` | More than 5 inquiry submissions / 15 min from your IP | Wait 15 minutes |
| Filters/search don’t apply | Typed into the draft fields but not applied | Click **Apply Filters** (or Reset) — typing alone only updates local draft state until applied |
| `EADDRINUSE … :3000` starting the dev server | Another app/dev-server on port 3000 | Stop it, or run on another port **and** update the backend CORS origin to match (backend README §16) |
| Styles missing / Tailwind classes do nothing | Broken CSS pipeline after config edits | Ensure `@import "tailwindcss"` is first in `globals.css` and the Turbopack rule in `next.config.ts` is intact; restart `npm run dev` |
| Type errors mentioning `@/src/…` paths | Alias confusion — `@/*` maps to project root, not `src/` | Import as `@/src/<path>` (see §8 gotcha) |

---

## 14. Known limitations

- **Client-side route guards only** (no `middleware.ts`): dashboard protection in the UI is UX, not security — the backend JWT cookie checks are the enforcement (by design).
- **Detail pages are client-rendered** — see the SEO section (§12) for the honest gap and the upgrade path.
- **No tests** (`package.json` has no test script).
- **Public env var:** `NEXT_PUBLIC_API_URL` is baked into the client bundle at build time — changing backend URLs after `npm run build` needs a rebuild.
- **Display fallbacks:** properties without images render an Unsplash placeholder cover; the backend still requires ≥ 1 uploaded image, so this only matters for legacy/partial data.
- **Auth UX details:** registration does not auto-login (backend sets cookies only on login), and the inquiry form does not collect the optional backend `phone` field.

---

*Pair with the backend: [`../backend/README.md`](../backend/README.md) · Full-stack quick-start: [`../README.md`](../README.md)*
