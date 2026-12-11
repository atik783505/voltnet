# VoltNet — EV Charging Station Booking

VoltNet is a marketplace for EV charging in Bangladesh. Drivers find a
charging station, see its hourly price (BDT) and availability, and book an
hourly slot. Station companies list and manage their stations. Admins
approve stations, manage users, and see platform commission revenue.

## What it does

- **Station search** — by name, location, price range; sort by price or power
- **Availability status** — available / busy / unavailable / maintenance,
  shown on every station card and set by the station owner or admin
- **Hourly slot booking** — the server calculates the total from the
  station's own price and rejects overlapping (double-booked) slots
- **Booking cancel** — drivers can cancel an upcoming booking; the slot
  becomes free again
- **Three roles, server-checked** — driver, company, admin. Station delete
  and user block are admin-only; companies can only edit their own stations
- **Commission model** — the platform keeps a configurable commission
  (default 10%) of each booking; the admin dashboard shows gross revenue,
  commission earned, station payouts and pending payments, per station
- **Honest payment status** — no payment gateway is integrated yet, so
  bookings are `PENDING` and paid at the station (bKash/card). Nothing is
  marked "Paid" without a real charge.

## Tech stack

- Next.js (App Router, TypeScript), Tailwind CSS, HeroUI
- better-auth (email/password + Google), MongoDB
- Backend: [voltnet-server](https://github.com/atik783505/voltnet-server)
  (Express + TypeScript + MongoDB) — verifies the better-auth session
  token against the shared database and enforces roles on every write

## Project structure

```
src/app/          pages (home, stations, fleet, about, dashboards per role)
src/components/   UI + dashboard components
src/lib/api/      read calls to the backend
src/lib/actions/  server actions (writes)
src/lib/core/     fetch helpers; forwards the session token to the API
src/types/        shared TypeScript types
```

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in your own values
npm run dev                  # http://localhost:3000
```

The backend must be running too (default `http://localhost:5000`).

## Environment variables

See [`.env.example`](.env.example). Never commit a real `.env`.

## Business model

Marketplace commission: each booking total is split into platform
commission (default 10%, configurable on the server) and station payout.
Future revenue options: company subscription, fleet packages, and online
payment through a local gateway (bKash/SSLCommerz) once integrated.
