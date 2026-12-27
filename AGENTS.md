# Agent guide

Living Dex is a local-first Pokémon collection app built with React, TypeScript, and Vite. Collection data lives in IndexedDB; Supabase provides optional authentication and cloud sync. Read [README.md](README.md) for the overview and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing how layers interact.

## Commands

Use Node.js 22 and pnpm 10.15.0, matching CI. On Node.js 26, test suites fail because `localStorage` is undefined; switch to Node.js 22 instead of changing the code.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run lint, typecheck, test, and build before opening a PR.

`pnpm test:e2e` starts Vite from the current checkout at `http://127.0.0.1:4173`, runs the tests, and stops the server. It needs no `.env.local` and fails if that address is occupied; it never reuses an existing server. Sprites still require CDN access. To test a deployed site, set `PLAYWRIGHT_BASE_URL` to its URL; Playwright then starts no local server. For example, in PowerShell: `$env:PLAYWRIGHT_BASE_URL='https://living-dex-companion.vercel.app'; pnpm test:e2e`. Remove the override afterward with `Remove-Item Env:PLAYWRIGHT_BASE_URL`.

## Branches and pull requests

- Branch from `origin/main` and open PRs against `main`, the QA branch.
- `prd` is production. Do not push to it or open a PR against it unless the user asks.
- Do not merge PRs; the user decides.
- Never commit `.env.local` or real credentials.

## Working in worktrees

- Use one worktree per issue. The user gives each agent its issue number; do not pick one yourself.
- Before starting, check whether the issue already has a branch or an open PR. If it does, stop and ask.

  ```sh
  git fetch --prune origin
  git ls-remote --heads origin "*/<N>-*"
  gh pr list --state open --search "<N>"
  ```

- Create the branch without switching to `main`, which may be checked out in another worktree:

  ```sh
  git switch --no-track -c <type>/<N>-<summary> origin/main
  ```

- Do not push a branch just to reserve an issue: a push runs CI and can create a Vercel Preview deployment.
- To sync, run `git fetch --prune origin`; do not check out `main`.
- Install dependencies in every worktree. Do not share or link `node_modules`.
- Delete branches only when asked, and never one that is checked out in a worktree.

### Shared resources

- **Port 5173:** local sign-in is configured only for this port. Vite picks another port when it is busy, so test sign-in in one worktree at a time.
- **Supabase:** worktrees with the same `.env.local` use the same project. Run migrations and cloud sync tests in one worktree at a time, and apply migrations to a remote project only when the user asks.
- Lint, typecheck, unit tests, builds, and local use without sign-in can run in parallel.
