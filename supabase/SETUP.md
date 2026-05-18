# Supabase Backend Setup

## Step 1: Schema And Policies

1. Open your Supabase project.
2. Go to `SQL Editor`.
3. Run the SQL files in this exact order:
   `01_extensions_and_types.sql`
   `02_tables.sql`
   `03_indexes_and_functions.sql`
   `04_triggers.sql`
   `05_rls_policies.sql`
   `06_seed_data.sql`
4. Confirm these tables were created:
   `profiles`, `ambulances`, `hospitals`, `emergency_requests`, `volunteers`
5. Confirm seed rows exist for ambulances, hospitals, and volunteers.

## What Step 1 Gives You

- typed enums for statuses and roles
- row-level security turned on
- public read access for app data
- public insert for emergency creation and volunteer signup
- authenticated role scaffolding for future dispatcher and driver access
- indexes and update triggers for common queries

## Important Note

The current frontend can still run in demo mode or anonymous Supabase mode.
Role-based authenticated admin and driver access is prepared in the schema, but the UI auth flow has not been built yet.

That will be the next backend step.
