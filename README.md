# AFFILIATE GLOBAL HUB

A verified-offers affiliate marketplace for Nepal and international audiences.

## Status
- GitHub repository confirmed and writable.
- Frontend starter and database schema are being added.
- Public catalogue starts empty: no offers are shown until verified from an authorized affiliate partner feed or report.
- No affiliate networks, commission feeds, database credentials, or domain are connected yet.

## Stack
React + Vite; Supabase Postgres schema is provided in `supabase/schema.sql`.

## Run locally
```bash
npm install
npm run dev
```

## Database setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Copy `.env.example` to `.env` and add the project URL and anon key.
4. Never commit service-role keys or partner API secrets.

## Data integrity
Never invent commission rates, discounts, coupon codes, or availability. Store source network, source offer ID, source URL, verification timestamp and expiry. Click tracking is not proof of a purchase; conversions and commission must be reconciled against partner reporting/API.
