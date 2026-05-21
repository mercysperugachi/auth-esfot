# Agent Guidance for auth-esfot

## Overview
- Root project is an Expo React Native app built with `expo-router` and `TypeScript`.
- Core auth logic uses `@supabase/supabase-js` and `@tanstack/react-query`.
- The repo also contains a separate web subproject under `apps/web` with its own Vite/React app.

## Key locations
- `app/` — Expo Router file-based route components and layout.
- `src/` — app architecture for the mobile app:
  - `src/core/providers/QueryProvider.tsx`
  - `src/features/auth/model/` — `useLogin`, `useRegister`, `useForgotPassword`
  - `src/features/session/model/useSession.ts`
  - `src/shared/api/supabase.ts`
  - `src/pages/*/ui/` — page UI components
- `apps/web/` — separate web app with its own package and environment setup.

## Build and run
- Root app commands (from `package.json`):
  - `npm install`
  - `npm start`
  - `npm run android`
  - `npm run ios`
  - `npm run web`
  - `npm run lint`
- Web subproject commands:
  - `cd apps/web && npm run dev`
  - `cd apps/web && npm run build`

## Important conventions
- Root `tsconfig.json` uses path alias `@/*` → `./src/*`.
- Root `tsconfig.json` excludes `apps/**`.
- Root Expo app environment variables are `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
- Web app environment variables are `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- Auth state is managed with Supabase Auth hooks and React Query.
- The mobile app uses `app/(auth)/...` route grouping and `app/_layout.tsx` to guard auth flows.

## Agent priorities
- For mobile app work, prefer root `app/` and `src/` files.
- For auth flows, inspect `src/features/auth/model/*`, `src/features/session/model/useSession.ts`, `src/shared/api/supabase.ts`, and `app/_layout.tsx`.
- For UI changes, follow existing component patterns in `src/shared/ui/`, `src/pages/*/ui/`, and `app/` route files.
- For web-specific requests, use `apps/web/src/` and `apps/web/package.json`.

## Notes for AI coding agents
- Do not assume the root package manages the `apps/web` app.
- Preserve Expo Router page structure when modifying routes.
- Keep state and side-effect handling consistent with existing Supabase auth event listeners.
- Prefer small, incremental changes unless the user explicitly asks for architecture redesign.
