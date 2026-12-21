# Tomato

A Zomato-inspired restaurant browsing demo built during an AICTE and EY Global Delivery Services internship. It recreates delivery, dining and nightlife listing screens using sample restaurant data.

## Run the client

Install Node.js and npm, then run from the repository root:

```sh
npm ci
npm start
```

Open http://localhost:3000. The bundled JSON fixtures make the browsing interface independent of MongoDB. Use `npm run build` for a production build.

## Run the API

The Express API is a separate exercise in MongoDB-backed restaurant listings. Start a local MongoDB instance or provide a database URI, then:

```sh
cd backend
npm ci
cp .env.example .env
npm start
```

On Windows PowerShell use `Copy-Item .env.example .env`. Set the database URI in the local file. The API binds to 127.0.0.1:5000 by default and starts listening only after MongoDB connects.

| Method | Route |
| --- | --- |
| GET | /health |
| GET | /api/restaurants |
| GET | /api/diningout |
| GET | /api/nightlife |

The collections must be populated separately for the API to return data. JSON examples are in `backend/data/`.

## Layout

- `src/components/` – React screens, cards and shared UI
- `src/data/` – client-side sample listings
- `backend/routes/` – Express routes
- `backend/models/` – Mongoose models

## Scope

This is a learning project, not an operational food delivery service. The client uses fixtures rather than live ordering. Authentication and order models are present but not integrated into the running client/API. Images and branding are third-party references; the sample listings are not current restaurant information.

Keep credentials out of Git. Do not deploy the API publicly without reviewing access controls, database configuration and dependencies.

## Checks

Run `npm run build` in the root and `npm run check` in `backend/`. GitHub Actions installs dependencies from both lockfiles, builds the frontend and checks API JavaScript syntax. Database integration and browser tests are not covered yet.

The root `.npmrc` enables legacy peer resolution for Create React App 5's outdated optional TypeScript peer requirement. This is a compatibility measure for the existing JavaScript client, not a dependency security upgrade.
