# Architecture Overview

Last updated: 2025-11-13

Installers BIBLE is built as a TypeScript-first monorepo with web, admin, and native
mobile clients backed by Supabase.

## High-level components

- **Web app** (`apps/web`): Marketing site + installer portal.
- **Admin app** (`apps/admin`): Internal operations & content management.
- **iOS app** (`apps/mobile-ios`): Native Swift client for in-bay usage.
- **Android app** (`apps/mobile-android`): Native Kotlin client.
- **Core package** (`packages/core`): Shared domain models & core logic.
- **UI package** (`packages/ui`): Shared React UI primitives.
- **API client** (`packages/api-client`): Supabase client wrapper & typed queries.
- **Content package** (`packages/content`): Guide metadata and content plumbing.
