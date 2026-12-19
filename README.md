# BURGBERI

[![Validate](https://github.com/Jhonny-Buff/burgbery/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/Jhonny-Buff/burgbery/actions/workflows/validate.yml)

**Food ordering and restaurant management application.**

BURGBERI is a web application for a food-delivery business. It combines a customer-facing menu and checkout flow with an administration interface for managing day-to-day restaurant operations.

> **Project status:** The repository contains an early application snapshot. It is not yet a production-ready, turnkey product. Review the configuration, security settings, database schema, and deployment requirements before using it with real customer data.

[Русская версия](README.ru.md)

## Features

The current codebase includes:

- Customer-facing home page, menu, product details, cart, and checkout.
- Product and category management.
- Order creation, order listing, and order-status updates.
- Customer records and a phone-number blacklist.
- Promotional codes and promotions.
- Site settings, including configurable image URLs.
- Vacancy management.
- Administrator login and protected management routes.
- PostgreSQL persistence through Drizzle ORM.

Some features may require additional configuration or verification in a running environment. See [Known limitations](#known-limitations).

## Technology

- React 18 and TypeScript
- Vite
- Express 4
- PostgreSQL
- Drizzle ORM and Drizzle Kit
- Tailwind CSS and Radix UI components
- Zod for request validation

## Repository layout

The application source currently lives in `repo/BurgBeri/`:

```text
repo/BurgBeri/
├── client/          # React application
├── server/          # Express API and persistence layer
├── shared/          # Shared database schema and types
├── script/          # Build script
├── package.json
├── drizzle.config.ts
├── tailwind.config.ts
└── vite.config.ts
```

The root-level `BurgBeri.zip` is a historical archive, not the recommended development entry point. Work from the source directory instead.

## Requirements

- Node.js 20 or newer (recommended)
- npm
- PostgreSQL

## Quick start

From the repository root:

```bash
cd repo/BurgBeri
npm ci
```

Create a local `.env` file (see [.env.example](repo/BurgBeri/.env.example)) and set at least:

- `DATABASE_URL` — PostgreSQL connection string.
- `SESSION_SECRET` — a long, unique random value.

For a local development database, create an empty PostgreSQL database and set `DATABASE_URL` to its connection string.

Apply the current Drizzle schema to the configured database:

```bash
npm run db:push
```

> Run schema changes against a disposable or backed-up database first. Do not use `db:push` against a production database without reviewing the proposed changes and taking a backup.

Start the development server:

```bash
npm run dev
```

The server listens on port `5000` by default. Set `PORT` to use another port.

## Available scripts

Run these commands from `repo/BurgBeri/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check` | Run the TypeScript compiler |
| `npm run build` | Build the client and bundled server |
| `npm start` | Start the production server after building |
| `npm run db:push` | Push the Drizzle schema to the configured database |
| `npm run db:seed:demo` | Add sample burger products to a guarded local demo database |

### Local demo data

To explore the storefront and admin product screens with sample burgers, use a separate disposable local PostgreSQL database and follow [docs/DEMO_DATA.md](docs/DEMO_DATA.md). The seed command refuses production mode, non-local database hosts, and databases that already contain products, customers, or orders. It does not create fake customers or orders.

For a production build:

```bash
npm ci
npm run check
npm run build
NODE_ENV=production npm start
```

The application serves both the API and the built client from the same Express server.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SESSION_SECRET` | Yes for deployment | Unique secret used to sign session cookies |
| `DEFAULT_ADMIN_USER` | No | Initial administrator username; defaults to `admin` |
| `DEFAULT_ADMIN_PASSWORD` | Strongly recommended | Initial administrator password; the application has a development fallback, which must not be used in a real deployment |
| `SESSION_COOKIE_SECURE` | No | Set to `true` when serving over HTTPS |
| `PORT` | No | HTTP port; defaults to `5000` |
| `NODE_ENV` | No | Use `production` for the production server |

The application creates the initial administrator if the configured username does not already exist. Set a unique administrator password before the first start. Do not commit `.env` files or real credentials.

## Security notes

- Use a unique, high-entropy `SESSION_SECRET`.
- Set `DEFAULT_ADMIN_USER` and `DEFAULT_ADMIN_PASSWORD` before first startup; never rely on development defaults.
- Set `SESSION_COOKIE_SECURE=true` behind HTTPS.
- Back up the database before schema changes or restores.
- Treat database backups and uploaded files as sensitive data.
- The default Express in-memory session store is intended for development. Configure a persistent production session store before deploying multiple instances or relying on sessions across restarts.
- Do not expose the administration interface publicly until authentication, HTTPS, session storage, upload handling, and operational access controls have been reviewed.

Please report security issues privately where possible. See [SECURITY.md](SECURITY.md).

## Screenshots

These screenshots are captured from the running application in an isolated CI environment with a disposable PostgreSQL database and illustrative demo products. They are not screenshots of a live restaurant deployment.

<details>
<summary>Storefront — homepage</summary>

![BURGBERI storefront homepage](docs/screenshots/01-storefront-home.png)
</details>

<details>
<summary>Storefront — menu</summary>

![BURGBERI storefront menu](docs/screenshots/02-storefront-menu.png)
</details>

<details>
<summary>Storefront — product details</summary>

![BURGBERI product details](docs/screenshots/03-product-details.png)
</details>

<details>
<summary>Admin — login</summary>

![BURGBERI admin login](docs/screenshots/04-admin-login.png)
</details>

<details>
<summary>Admin — dashboard</summary>

![BURGBERI admin dashboard](docs/screenshots/05-admin-dashboard.png)
</details>

<details>
<summary>Admin — product management</summary>

![BURGBERI admin product management](docs/screenshots/06-admin-products.png)
</details>

## Known limitations

This repository does not currently include a complete deployment guide, a Docker Compose setup, or an automated test suite. The documented `npm run check` command performs TypeScript checking; it is not a substitute for integration or end-to-end testing.

Before production use, review the authentication and session configuration, upload validation, backup/restore workflow, database migrations, and all third-party asset and dependency licenses.

## Contributing

Contributions, bug reports, and documentation improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Please include reproduction steps and test results, and avoid submitting real customer data or secrets.

## License

The project is published under the MIT License; see [LICENSE](LICENSE).

The license covers the original project code and documentation contributed to this repository by the project maintainer. Third-party dependencies and any externally sourced materials remain subject to their own copyright notices and license terms. Review those terms before redistributing a bundled deployment or derivative package.
