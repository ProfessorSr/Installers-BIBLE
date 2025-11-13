# Installers BIBLE Monorepo

Investor-ready scaffold for the Installers BIBLE platform:

- **Web**: Next.js app for marketing + installer portal
- **Admin**: Next.js-based internal dashboard
- **Mobile**: Native iOS (Swift) and Android (Kotlin) apps
- **Backend**: Supabase (Postgres, Auth, Edge Functions)
- **Shared**: TypeScript packages for domain logic, UI, and API client

## Tech Overview

- Monorepo managed via **npm workspaces**
- Deployed on **Vercel** (web + admin)
- **Supabase** for database, auth, and edge functions
- Clear separation of concerns between apps and shared packages
- Ready to extend into CI/CD, analytics, and premium features
