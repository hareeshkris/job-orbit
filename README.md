# Job Orbit

Job Orbit is a job portal web application built with React, TypeScript, and Vite. It enables job seekers to discover remote opportunities, save listings, manage their profiles, and track applications. Supabase provides authentication and database services, while TanStack React Query handles data fetching and caching.

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)

## Features

- **Home Page:** A landing page that introduces the platform and guides users to job opportunities.
- **Authentication:** Sign-up, sign-in, and session management with Supabase Auth, with authentication state managed in Zustand.
- **Job Search:** Browsing and searching of job listings, with dedicated loading, empty, and error states.
- **Saved Jobs:** A personalized list of saved jobs, synced with the user's account.
- **Application Tracking:** Job applications with status tracking: Applied, Interview, Selected, Rejected, and Withdrawn.
- **Profile Management:** Candidate profile editing, with form validation using React Hook Form and Zod.

## Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Jobs Listing
![Jobs Listing](screenshots/jobs.png)

### Job Details
![Job Details](screenshots/job-details.png)

### Saved Jobs
![Saved Jobs](screenshots/saved-jobs.png)

### Applications
![Applications](screenshots/applications.png)

### Profile
![Profile](screenshots/profile.png)

## Tech Stack

| Category           | Technology                               |
| ------------------ | ---------------------------------------- |
| Framework          | React 19, TypeScript                     |
| Build Tool         | Vite                                     |
| Routing            | React Router DOM                         |
| State Management   | Zustand                                  |
| Server State       | TanStack React Query                     |
| Backend / Database | Supabase (Auth, PostgreSQL)              |
| Forms              | React Hook Form, Zod, @hookform/resolvers |
| Charts             | Recharts                                 |
| Styling            | SCSS, CSS                                |
| Icons              | Lucide React                             |
| HTTP Client        | Axios                                    |
| Linting            | ESLint, typescript-eslint, React Hooks and React Refresh plugins |
| Deployment         | GitHub Pages (gh-pages)                  |

## Project Structure

```text
job-orbit/
├── screenshots/              # Application screenshots
│   ├── home.png
│   ├── jobs.png
│   ├── job-details.png
│   ├── saved-jobs.png
│   ├── applications.png
│   └── profile.png
├── src/
│   ├── app/                  # Application setup (router, providers)
│   ├── components/           # Shared components
│   ├── features/             # Feature-based modules
│   │   ├── applications/     # Job applications
│   │   ├── auth/             # Authentication
│   │   ├── home/             # Home page
│   │   ├── jobs/             # Job listings and details
│   │   ├── profile/          # Candidate profile
│   │   └── saved-jobs/       # Saved jobs
│   ├── hooks/                # Shared hooks (e.g. useJobs)
│   ├── lib/                  # Library integrations (e.g. Supabase client)
│   ├── schemas/              # Zod validation schemas
│   ├── services/             # API service layer
│   ├── store/                # Global stores
│   ├── styles/               # Global styles
│   ├── types/                # Shared TypeScript types
│   ├── App.tsx               # Root component
│   └── main.tsx              # Entry point
├── package.json
├── vite.config.ts
└── tsconfig*.json
```

Feature modules follow a consistent structure:

- `api/` for API calls
- `components/` for UI elements
- `hooks/` for reusable data and mutation logic
- `pages/` for route-level components

Some features also include `store/`, `schemas/`, or `providers/` directories where required.

## Getting Started

### Prerequisites

- Node.js (a version supported by your installed Vite release)
- npm
- A Supabase project for authentication and database services

### 1. Clone and Install

```bash
git clone git@github.com:hareeshkris/job-orbit.git
cd job-orbit
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root and add your Supabase project credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

These values are available in your Supabase project's API settings.

> **Security note:** Do not commit the `.env` file, and never expose service-role keys in frontend code.

### 3. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Available Scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the development server                      |
| `npm run lint`    | Run ESLint                                        |
| `npm run build`   | Type-check (`tsc -b`) and build for production    |
| `npm run preview` | Preview the production build locally              |
| `npm run deploy`  | Build and deploy to GitHub Pages                  |