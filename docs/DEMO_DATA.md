# Local demo catalog

This seed command adds a small burger menu to a **disposable local PostgreSQL database** so the storefront and admin product screens can be explored with sample content.

It is intentionally guarded:

- It refuses to run when `NODE_ENV=production`.
- It requires the explicit `DEMO_SEED_CONFIRM=YES` confirmation.
- It only accepts a local database host (`localhost`, `127.0.0.1`, or `::1`).
- It refuses to run if the database already contains any products, customers, or orders.
- It creates catalog categories/products only. It does not create fake customers or orders.

Do not point this command at a live restaurant database. Use a separate local database named, for example, `burgbery_demo`.

## Setup

From `repo/BurgBeri/`:

```bash
npm ci
npm run db:push
```

Set `DATABASE_URL` to your local disposable database and set the confirmation variable.

Linux/macOS:

```bash
export DATABASE_URL="postgresql://postgres:YOUR_LOCAL_PASSWORD@127.0.0.1:5432/burgbery_demo"
export DEMO_SEED_CONFIRM=YES
npm run db:seed:demo
```

PowerShell:

```powershell
$env:DATABASE_URL = "postgresql://postgres:YOUR_LOCAL_PASSWORD@127.0.0.1:5432/burgbery_demo"
$env:DEMO_SEED_CONFIRM = "YES"
npm run db:seed:demo
```

Then start the app:

```bash
npm run dev
```

Open `http://localhost:5000` for the storefront and `http://localhost:5000/admin/login` for the admin sign-in screen. Set `DEFAULT_ADMIN_USER` and `DEFAULT_ADMIN_PASSWORD` to your own local-only values before the first app start. Never publish demo credentials.

## Sample menu

The seed adds six active burger products to the `Бургеры` category. Prices, names, descriptions and weights are illustrative only; they are not real restaurant offers.

The product images are remote Unsplash image URLs, so the demo browser needs internet access. They are illustrative stock photos, not photos of actual BURGBERI menu items. Photo sources:

- [Louis Hansel — burger with fries](https://unsplash.com/photos/burger-with-fries-on-plate-eHLMHx2gohs)
- [Manu Ros — cheeseburger with fries](https://unsplash.com/photos/a-cheeseburger-with-fries-on-the-side-cMHYgDXDzW4)
- [Manu Ros — cheeseburger with bacon and onions](https://unsplash.com/photos/a-cheeseburger-with-onions-and-bacon-on-a-bun-HctOsrD_z_c)
- [Shoeib Abolhassani — chicken burger](https://unsplash.com/photos/a-delicious-chicken-burger-with-lettuce-and-cucumber-S9CjBUhWZus)

Each source page marks the photo as free to use under the Unsplash License. Check the source page and current license terms before redistributing assets separately from this demo.

## Resetting the demo

The seed command is not a reset command and will refuse to run again after products exist. To start over, drop and recreate only your disposable `burgbery_demo` database, run `npm run db:push`, then repeat the seed command. Never drop or reset a production database.
