# Dayflow Backend Foundation Design

## Status

Approved on 2026-08-17 for the first Codex-owned implementation slice.

## Objective

Turn Dayflow's visual prototype into a secure, persistent personal productivity application by proving one complete vertical path: an authenticated user can manage projects, tags, and tasks through the existing interface, with writes validated by the application and isolated by PostgreSQL Row Level Security (RLS).

This slice establishes patterns that recurrence, time blocking, focus, insights, and calendar synchronization can reuse. It does not implement those later subsystems.

## Verified Starting Point

The repository contains one commit (`1e5dfa6`) and no additional remote branches. It is a responsive Next.js 16 prototype with routes for Today, Tasks, Calendar, Focus, Insights, and Settings. Search, Quick Add, the Eisenhower board, a timeline, and a focus timer are present.

All product data currently comes from `features/tasks/mock-data.ts` and is held by client-side React contexts. The existing Supabase migration is not connected to the application. There is no authentication flow, repository layer, server mutation layer, generated database types, or integration test environment.

The untouched baseline results were:

- TypeScript: passed with `npx tsc --noEmit`.
- Unit tests: 2 files and 6 assertions passed with `npx vitest run`.
- Production build: passed with `npm run build`.
- Lint: failed with 2 errors and 40 warnings.
- Playwright/E2E: not configured.

## Scope

### Included

- Clean verification scripts and the existing lint failures.
- Authoritative domain types and Zod command schemas.
- Supabase browser and server clients with environment validation.
- Email magic-link and Google authentication entry points, plus sign-out.
- A protected application shell and an unauthenticated sign-in route.
- A corrected initial database migration with ownership constraints, indexes, triggers, RLS, and activity history.
- Project and tag reads needed by the task interface.
- Task list, create, update, complete, reopen, and delete operations.
- Project assignment, tags, Eisenhower flags, one visible subtask level, and task dependencies.
- Dependency cycle prevention and a warning—not a hard prohibition—when completing a blocked task.
- Immutable task activity events.
- A Supabase repository for production and an explicitly named fixture repository for development/demo continuity.
- Unit tests for domain rules and database tests for authentication, ownership, and RLS.
- Adapting the existing task-facing UI without redesigning it.

### Deferred

- Recurrence and reminders.
- Persisted time blocks and drag/drop scheduling.
- Persisted focus sessions and production timer restoration.
- Real insights aggregation.
- Internal and Google Calendar persistence or synchronization.
- Push notifications, offline conflict resolution, and service-worker behavior.

Deferred screens may continue to use fixture data, but they must be labeled in code as fixture-backed and must not claim that external services are connected.

## Architecture

The implementation will use four boundaries:

1. **Domain** contains data shapes, invariants, and pure functions. It has no React, Next.js, or Supabase dependencies.
2. **Application services** authenticate intent, coordinate repositories, apply domain rules, and record activity. They return typed success or expected-failure results.
3. **Infrastructure repositories** implement the application ports with Supabase. A fixture adapter preserves unsupported prototype screens during migration.
4. **Delivery adapters** are server actions or route handlers. They validate input, obtain the authenticated user, call one application service, and translate its result for the client.

React components consume view models and mutation functions. They do not construct database rows, enforce ownership, detect dependency cycles, or decide activity-event semantics.

Suggested module layout:

```text
features/
  tasks/
    domain/
    application/
    infrastructure/
    schemas/
    ui/
  projects/
  tags/
lib/
  auth/
  supabase/
supabase/
  migrations/
  tests/
```

The exact file split may be adjusted to keep modules cohesive and small.

## Database Design

Because the repository has no deployed schema history recorded, the current initial migration may be replaced with a coherent baseline migration. If a linked Supabase project is later discovered to have applied it, the implementation must preserve it and add forward-only corrective migrations instead.

The first slice includes these tables:

- `profiles`
- `projects`
- `tasks`
- `task_dependencies`
- `tags`
- `task_tags`
- `activity_events`

Task hierarchy uses `tasks.parent_task_id`; subtasks are tasks rather than embedded JSON. Task tags and dependencies use join tables. Recurrence is omitted from the task row until the recurrence subsystem defines its series and occurrence semantics.

All identifiers are UUIDs. Absolute moments are `timestamptz`; task-only dates are `date`. User-facing timezone is stored on the profile with `Asia/Kolkata` as the initial user default, not as a global application constant.

Every user-owned row carries `user_id`. Join tables also carry `user_id` so RLS can be direct and indexes can support owner-scoped queries. Composite foreign keys or database triggers ensure related project, parent task, tag, and dependency rows belong to the same user.

Database checks enforce task status, priority, progress range, non-negative estimates, non-self dependencies, and basic title constraints. A trigger maintains `updated_at`. Service logic controls `completed_at` transitions, while database constraints prevent impossible persisted values.

Activity events record actor/owner, event type, entity type, entity ID, structured metadata, and creation time. They are insertable by authenticated application paths and readable by their owner; authenticated clients cannot update or delete them.

## Row Level Security

RLS is enabled on every table in scope. Policies are operation-specific:

- `SELECT` requires `user_id = auth.uid()`.
- `INSERT` uses `WITH CHECK (user_id = auth.uid())`.
- `UPDATE` uses both `USING` and `WITH CHECK`.
- `DELETE` uses `USING`.

The profile uses `id = auth.uid()`. Join-table policies additionally rely on database-enforced same-owner relationships. Service-role credentials remain server-only and are not used for ordinary user CRUD.

Database tests create two authenticated users and prove that neither can select, insert, update, delete, associate, or re-parent the other's records. Tests also cover unauthenticated rejection.

## Authentication

The application supports Google OAuth and email magic links through Supabase Auth. Middleware refreshes sessions and protects application routes. Authentication callbacks remain server-side. Browser code receives only the public Supabase URL and publishable/anon key; no service-role key or provider refresh token is exposed.

Local development without configured Supabase credentials uses the fixture adapter and displays an explicit demo-state indication. Production must fail configuration validation rather than silently falling back to fixtures.

## Task Commands and Rules

All command payloads pass through Zod schemas before reaching services. Separate create and update schemas avoid treating partial writes as complete task records.

Supported commands are:

- create task;
- update task fields and project assignment;
- replace task tags;
- complete task, with explicit confirmation if blockers remain;
- reopen task;
- delete task;
- add or remove a dependency;
- move a task between Eisenhower quadrants by setting `important` and `urgent` independently.

Completing a task sets status to `completed`, progress to 100, and `completed_at` to the server timestamp. Reopening clears `completed_at`, returns the task to `todo`, and resets progress to zero. Task estimates are not changed by completion.

A dependency command rejects self-dependencies, cross-owner references, and any edge that would create a directed cycle. A blocked task returns blocker details before completion. A second command with explicit confirmation may complete it.

Every important mutation appends its activity event in the same database transaction. PostgreSQL functions provide the atomic mutation boundary, verify `auth.uid()`, apply the business transition, and insert the corresponding event. The application service remains responsible for payload validation and dependency-rule orchestration before invoking that boundary.

## Data Flow

Initial page rendering obtains the authenticated user on the server, loads a task view model through the application service, and passes serializable data to the existing client UI. Mutations use server actions:

```text
UI intent
  -> server action
  -> authenticate
  -> Zod validation
  -> application service
  -> Supabase repository/database function
  -> RLS and constraints
  -> typed result
  -> revalidate affected views
```

Optimistic updates are allowed only where rollback is clear. The first implementation should favor confirmed mutations for destructive or dependency-sensitive actions.

## Error Handling

Expected failures use stable error codes such as `UNAUTHENTICATED`, `VALIDATION_FAILED`, `NOT_FOUND`, `FORBIDDEN`, `BLOCKED_TASK`, `DEPENDENCY_CYCLE`, and `CONFLICT`. Components map these to actionable messages.

Unexpected infrastructure errors are logged server-side with request context that excludes secrets and sensitive payloads. The client receives a generic failure code. Failed writes never leave the UI displaying a confirmed success state.

## Existing UI Integration

The visual shell, navigation, responsive breakpoints, task cards, Quick Add modal, and Eisenhower board remain in place. Their data source changes from direct context-owned arrays to a provider facade backed by server-loaded view models and server mutations.

The facade is transitional: it preserves component contracts where reasonable while delegating rules to application services. New persistence concepts are not added to the React context merely to mimic the database.

Calendar, focus, time-block, and insights fixtures are separated from task production data so a future migration cannot accidentally mix fixture IDs with persisted UUIDs.

## Verification

The repository will expose these standard commands:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Domain tests cover creation defaults, completion/reopen transitions, Eisenhower flags, blocker warnings, forced completion, ownership-independent pure rules, and dependency cycle detection.

Database tests run against a disposable local Supabase instance when Docker and the Supabase CLI are available. They cover schema constraints, RLS isolation, unauthenticated access, invalid ownership mutations, join-table isolation, and immutable activity events. If the environment cannot run Supabase locally, the unit/build suite remains runnable and the handoff reports the unexecuted database suite explicitly.

The first slice is complete only when the four standard commands pass and the database security suite passes in an environment capable of running it. Responsive browser smoke tests should verify that task loading and mutations do not regress the existing phone, tablet, and desktop shells.

## Delivery Sequence

1. Add verification scripts and restore a clean baseline.
2. Introduce pure task domain types, schemas, and tests.
3. Replace or correct the initial migration and add database tests.
4. Configure Supabase clients, session middleware, and authentication UI.
5. Implement repositories and application services.
6. Wire task/project/tag reads and task mutations into the existing UI.
7. Add activity history and dependency operations.
8. Run the complete verification and responsive smoke suite.

## Success Criteria

- An authenticated user can view and mutate only their own tasks, projects, tags, dependencies, and activity.
- Task creation, edits, completion, reopening, deletion, tags, Eisenhower movement, and dependencies survive reloads.
- Dependency cycles are rejected and blocked completion requires explicit confirmation.
- Expected failures are presented accurately and failed mutations do not appear successful.
- Existing task visuals and responsive navigation remain materially unchanged.
- Unsupported subsystems are clearly isolated behind fixture adapters.
- Typecheck, lint, unit tests, production build, and available database security tests pass.
