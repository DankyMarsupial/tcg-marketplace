This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Local Postgres (Docker) setup

This project uses Prisma for the database. For local development you can run a Postgres instance in Docker.

1. Start Postgres in Docker (this example maps container port 5432 to host port 5433 to avoid conflicts with an existing local Postgres):

```bash
docker run -d \
	--name tcg-postgres \
	-e POSTGRES_USER=postgres \
	-e POSTGRES_PASSWORD=postgres \
	-e POSTGRES_DB=tcg_market_dev \
	-p 5433:5432 \
	postgres:15-alpine
```

2. Create or update `prisma/.env` with your connection string (this repo includes a sample `prisma/.env.example`). Example:

```
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5433/tcg_market_dev?schema=public"
```

3. Run Prisma migration (this will create the schema in the Postgres DB):

```bash
npx prisma migrate dev --name init
```

4. Seed the database with sample data (optional):

```bash
pnpm run prisma:seed
# or
node scripts/seed-prisma.js
```

Notes:
- If you already run a host Postgres on port 5432, map the container to a different host port (e.g., 5433) as shown above.
- The `prisma/.env` file is ignored by git; keep your credentials secure.
- You can stop the Docker container with `docker stop tcg-postgres` and remove it with `docker rm tcg-postgres`.

If you'd like, I can add a `docker-compose.yml` for an easier dev workflow.
