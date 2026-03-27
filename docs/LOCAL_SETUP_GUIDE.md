# AuraSense A/B Testing Platform - Local Setup Guide

This guide will help you set up the AuraSense A/B Testing Platform locally for development.

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.17.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v9+) or **pnpm** (v8+) or **yarn** (v1.22+)
- **Git** - [Download](https://git-scm.com/)

---

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/rohanr-fnl/abtesting.git
cd abtesting
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Fill in the required environment variables (see [Environment Variables](#environment-variables) section below).

### 4. Start the Development Server

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

The application will be available at **http://localhost:3000**

---

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# ===========================================
# DATABASE (Required for production)
# ===========================================
MONGODB_URI=mongodb://localhost:27017/aurasense
# or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aurasense

# ===========================================
# AUTHENTICATION (Required)
# ===========================================
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
NEXTAUTH_SECRET=your-nextauth-secret-key
NEXTAUTH_URL=http://localhost:3000

# ===========================================
# EMAIL SERVICE (Optional - for password reset)
# ===========================================
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASSWORD=your-email-password
EMAIL_FROM=noreply@aurasense.io

# ===========================================
# ANALYTICS (Optional)
# ===========================================
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

### Generating Secrets

Generate secure secrets using:

```bash
# For JWT_SECRET
openssl rand -base64 32

# For NEXTAUTH_SECRET
openssl rand -hex 32
```

---

## Project Structure

```
aurasense-platform/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                   # Auth pages group
│   │   ├── login/
│   │   ├── signup/
│   │   └── forgot-password/
│   ├── dashboard/                # Dashboard pages
│   │   ├── analytics/
│   │   ├── api-keys/
│   │   ├── audit/
│   │   ├── experiments/
│   │   ├── flags/
│   │   ├── projects/
│   │   ├── settings/
│   │   └── team/
│   ├── docs/                     # Documentation pages
│   └── api/                      # API Route Handlers (to be implemented)
├── components/
│   ├── dashboard/                # Dashboard-specific components
│   ├── landing/                  # Landing page components
│   └── ui/                       # Reusable UI components (shadcn/ui)
├── hooks/                        # Custom React hooks
├── lib/                          # Utility functions and configurations
├── docs/                         # Documentation files
├── public/                       # Static assets
└── types/                        # TypeScript type definitions
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code quality |

---

## Development Workflow

### 1. Running the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### 2. Accessing the Dashboard

Navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to view the dashboard.

> **Note:** The current build uses mock data. Once the backend is implemented, authentication will be required.

### 3. Viewing Documentation

Navigate to [http://localhost:3000/docs](http://localhost:3000/docs) to view the SDK documentation.

---

## Database Setup (For Backend Development)

### Option 1: Local MongoDB

1. Install MongoDB Community Server: [Download](https://www.mongodb.com/try/download/community)

2. Start MongoDB:
```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

3. Set your connection string:
```env
MONGODB_URI=mongodb://localhost:27017/aurasense
```

### Option 2: MongoDB Atlas (Cloud)

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Get your connection string from the Atlas dashboard
3. Add to `.env.local`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/aurasense
```

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.0.10 | React framework with App Router |
| React | 19.2.0 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling |
| shadcn/ui | Latest | UI component library |
| Recharts | 2.15.4 | Charts and data visualization |
| Lucide React | 0.454.0 | Icons |
| Zod | 3.25.76 | Schema validation |
| React Hook Form | 7.60.0 | Form handling |

---

## Troubleshooting

### Port 3000 Already in Use

```bash
# Find and kill the process
lsof -ti:3000 | xargs kill -9

# Or start on a different port
npm run dev -- -p 3001
```

### Node Version Issues

Use nvm to manage Node versions:

```bash
nvm install 18
nvm use 18
```

### Dependency Issues

Clear the cache and reinstall:

```bash
rm -rf node_modules .next
npm cache clean --force
npm install
```

### TypeScript Errors

Run type checking:

```bash
npx tsc --noEmit
```

---

## IDE Setup (Recommended)

### VS Code Extensions

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **TypeScript Importer** - Auto import suggestions

### VS Code Settings

Add to `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

---

## Next Steps

1. Review the [API Implementation Guide](./API_IMPLEMENTATION_GUIDE.md) for backend development
2. Check [REMAINING_WORK.md](./REMAINING_WORK.md) for what needs to be completed
3. Set up your development database
4. Start implementing the backend API routes

---

## Support

For issues or questions:
- Open a GitHub issue
- Contact the development team
