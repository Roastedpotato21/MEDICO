# MediAlert

Frontend emergency response dashboard built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui components.

## Supabase setup

1. Copy `.env.example` to `.env`.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Run the SQL in `supabase/schema.sql` inside your Supabase project.
4. Use `supabase/SETUP.md` for the ordered backend rollout.

If `.env` is missing, the app still runs in demo data mode.
