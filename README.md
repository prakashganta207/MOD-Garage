# ModGarage

See motorcycle mods on your exact bike in 3D, hear the exhaust, check the price and get a quote from a shop near you. Built for Indian riders.

**Status:** milestone 2 of 8. The database, sample data and API are in place. The bike picker and 3D garage come next.

Every brand, part, price and shop in the seed data is invented and marked as sample data. The stock bike figures are the published ones.

## Run it

You need [Git](https://git-scm.com), [Node.js](https://nodejs.org) 22.13 or newer, and [Docker Desktop](https://www.docker.com/products/docker-desktop/).

1. Install pnpm 11, the package manager:

   ```
   npm install -g pnpm@11
   ```

2. Install dependencies. This also downloads Node 24 for this project only:

   ```
   pnpm install
   ```

3. Create your local settings files. In PowerShell:

   ```powershell
   Copy-Item apps/api/.env.example apps/api/.env
   Copy-Item apps/web/.env.example apps/web/.env.local
   ```

   On macOS or Linux, use `cp` with the same paths.

4. Start Docker Desktop. Then start the database, create its tables and load the sample data:

   ```
   pnpm db:setup
   ```

5. Start the website and the API:

   ```
   pnpm dev
   ```

Open <http://localhost:3000>. The badge at the top right should say **API online**. Browse and try the API at <http://localhost:4000/docs>.

## Commands

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `pnpm dev`        | Runs the website and API, reloading when you save         |
| `pnpm check`      | Runs lint, format check, typecheck and tests in parallel  |
| `pnpm lint`       | Looks for likely mistakes                                 |
| `pnpm format`     | Formats every file                                        |
| `pnpm typecheck`  | Checks TypeScript types                                   |
| `pnpm test`       | Runs unit tests                                           |
| `pnpm build`      | Makes production builds                                   |
| `pnpm db:setup`   | Starts Postgres, applies migrations and loads sample data |
| `pnpm db:migrate` | Creates a migration after you edit `schema.prisma`        |
| `pnpm db:up`      | Starts Postgres                                           |
| `pnpm db:down`    | Stops Postgres and keeps its data                         |

## Layout

| Folder            | Contents                                             |
| ----------------- | ---------------------------------------------------- |
| `apps/web`        | Website: Next.js, React and Tailwind                 |
| `apps/api`        | API: Fastify, Prisma and Zod                         |
| `packages/shared` | Types, Zod schemas and helpers that both apps import |

## Troubleshooting

**"An Application Control policy has blocked this file" when running pnpm.** Windows Smart App Control blocks pnpm 12, which ships as an unsigned program. Install pnpm 11, which runs through Node: `npm install -g pnpm@11`.

**"Cannot connect to the Docker API".** Docker Desktop isn't running. Open it, wait until it says the engine is running, and try again.

**"Could not prepare the test database".** The API tests need Postgres. Run `pnpm db:up`. They use their own database, `modgarage_test`, so your development data is safe.

**Port 5433, 3000 or 4000 is in use.** The database uses 5433 because a locally installed Postgres often has 5432. To change it, copy `.env.example` to `.env`, edit `POSTGRES_PORT`, and use the same port in `DATABASE_URL` in `apps/api/.env`. For 3000 or 4000, stop the other program, often a `pnpm dev` left open in another terminal.

**The badge says "API offline".** Look for an API error in the `pnpm dev` terminal. Then check that `WEB_ORIGIN` in `apps/api/.env` exactly matches the address in your browser.
