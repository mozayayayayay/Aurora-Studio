# Accounts, Google Login, and Cross-Device Sync

## Decision
Use Supabase Auth with Google OAuth and a PostgreSQL database protected by Row Level Security (RLS). The same account is used by the PC and Android clients. The clients must never contain a Supabase service-role key.

## User experience
- Sign in, sign up, and sign out with Google.
- Restore a session securely after app restart.
- A user can sign in on PC and Android and see the same projects, conversations, project memory, preferences, approvals, artifacts, and task status.
- Local drafts are migrated to the authenticated account after sign-in, with conflict-safe merge behavior.
- Show sync state (synced, syncing, offline, needs attention) and last successful sync time.
- Offline edits enter a durable outbox and synchronize when connectivity returns.
- Account deletion/export must be supported; deletion must explain irreversible effects.

## Data model
The initial schema is in `supabase/migrations/0001_initial_schema.sql`. Every user-owned row includes an owner identifier and RLS policy. Project child records must be authorized through ownership of the parent project. Storage buckets must use equivalent owner/project policies.

## Google OAuth setup required
1. Create a Supabase project.
2. In Supabase Authentication providers, enable Google.
3. Create a Google OAuth web client in Google Cloud Console.
4. Add the Supabase callback URL shown in the Supabase dashboard to the Google OAuth client's authorized redirect URIs.
5. Add the PC and Android application callback/deep-link URLs to Supabase's allowed redirect URLs.
6. Configure the OAuth consent screen and publish/verify it as required for the intended users.
7. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in local environment and GitHub Actions secrets.
8. Apply the SQL migration and test RLS with two separate test accounts.

Do not commit real credentials. The anon/publishable key is designed for client use only when RLS is correctly enabled. Never expose a service-role key.

## Sync correctness
- Use server-generated IDs and timestamps.
- Use optimistic concurrency/version fields for mutable records.
- Keep append-only activity and agent-message history where practical.
- Never resolve conflicts by silently overwriting newer cloud data.
- Persist task checkpoints and artifact references before reporting a task as safely resumable.
- A signed-in account is not a backup unless cloud writes have been confirmed. Clearly surface pending and failed sync.

## Status
- [x] Architecture selected.
- [x] Initial RLS schema drafted.
- [ ] Supabase project created by owner.
- [ ] Google OAuth credentials configured by owner.
- [ ] Client auth flow implemented and tested.
- [ ] Cross-device sync/outbox implemented and tested.
- [ ] Account export and deletion flows tested.
