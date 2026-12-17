<div align="center">

<img src="docs/logo.svg" alt="OpenStudio logo" width="104" height="104" />

# OpenStudio

### An AI studio for video, images and voice, built for teams

Direct a scene, make a portrait talk or turn a product photo into a video ad.

![OpenStudio showing the Cinema, Marketing and Lipsync studios](docs/openstudio.jpg)

</div>

## Features

- **Cinema Studio**: pick a genre, camera, lens and camera move for a shot.
- **Lipsync Studio**: pair a portrait with a line of speech to make a talking video.
- **Marketing Studio**: upload product photos and choose an ad format.
- **Video editing**: transfer motion from a reference clip, or swap an object in it.
- **Images and voiceovers**: generate stills and speech in the same workspace.
- **Team credits**: an organization shares one balance, and failed generations are refunded automatically.

## Stack

| Tool | Used for |
| --- | --- |
| Next.js 16 and React 19 | The studio interface and the API routes |
| AI SDK and AI Gateway | Every model call, with models and credit prices in [lib/catalog.ts](lib/catalog.ts) |
| Trigger.dev | [Background tasks](src/trigger/) that run each generation, so it keeps going after the tab closes |
| Clerk | Sign-in, organizations and plans, backed by a [credit ledger](lib/credits.ts) |
| Neon | [Postgres with Drizzle](lib/db/schema.ts), and a private bucket for uploads and results ([lib/storage.ts](lib/storage.ts)) |
| shadcn/ui | The components, on Base UI |
| Sentry | Optional error tracking in the app and the tasks |

## Getting started

You need Node.js 22 or later and npm.

```sh
git clone https://github.com/meharsulaiman/open-studio.git
cd open-studio
npm ci
```

### 1. Set up the services

- **Clerk**: create an application. Turn on Organizations and require every user to join or create one. Turn on organization billing and add two plans with the slugs `studio` and `scale`. They grant 5,000 and 22,000 credits a month.
- **Neon**: install the CLI and link a project. `neon deploy` creates what [neon.ts](neon.ts) declares: the Postgres database and a private bucket named `videos`. `neon env pull` then writes their connection variables to `.env.local`.

  ```sh
  npm i -g neon@latest
  neon link
  neon deploy
  neon env pull
  ```

- **Trigger.dev**: create a project and put its reference in the `project` field of [trigger.config.ts](trigger.config.ts).
- **AI Gateway**: create a Vercel AI Gateway API key. Generations cost real money, even while Clerk billing is in test mode.

### 2. Configure the environment

`.env.local` needs these variables:

```dotenv
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Neon, written by `neon env pull`
DATABASE_URL=
DATABASE_URL_UNPOOLED=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_ENDPOINT_URL_S3=
AWS_REGION=

# The bucket declared in neon.ts
AWS_S3_BUCKET_NAME=videos

# Trigger.dev (the development key locally) and AI Gateway
TRIGGER_SECRET_KEY=
AI_GATEWAY_API_KEY=
```

### 3. Run it

Migrations need Neon's direct connection rather than the pooled one, so run them with `DATABASE_URL` set to your `DATABASE_URL_UNPOOLED` value. Then start the app.

```sh
DATABASE_URL="<your DATABASE_URL_UNPOOLED>" npm run db:migrate
npm run dev
```

In a second terminal, start the Trigger.dev worker:

```sh
npx trigger.dev@4.9.3 dev --env-file .env.local
```

Open [localhost:3000](http://localhost:3000), sign up and create an organization. A new organization has no credits, so pick a plan on the [pricing page](http://localhost:3000/pricing) with a Clerk test card.

## Notes

- **Plan changes**: Clerk sends them to [`/api/webhooks/clerk`](app/api/webhooks/clerk/route.ts), which needs a public URL and `CLERK_WEBHOOK_SIGNING_SECRET`. Without the webhook, the credits page still adds a plan's credits when it opens.
- **Sentry**: set `NEXT_PUBLIC_SENTRY_DSN` and `SENTRY_DSN` to turn it on. To upload source maps, put your own org and project in [next.config.ts](next.config.ts) and set `SENTRY_AUTH_TOKEN`.

## License

[MIT](LICENSE) © 2026 Mehar Sulaiman. Includes code from [OpenStudio](https://github.com/code-with-antonio/open-studio) by Antonio Erdeljac, also MIT.
