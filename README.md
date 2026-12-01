# AFFILIATE GLOBAL HUB

Verified affiliate marketplace for Nepal and global audiences.

## Connected infrastructure
- GitHub source repository.
- Neon PostgreSQL database in AWS Singapore.
- Vercel project environment variable: `DATABASE_URL` (encrypted).
- Vercel API routes: `/api/offers`, `/api/click`.

## Deploy / run
`npm install` then `npm run dev`; production builds with `npm run build`. Vercel serves the Vite frontend and functions from `api/`.

## Offer verification policy
Only offers with `status='verified'` and a non-expired `expires_at` (or no expiry) are public. Commission, coupon and discount data must come from authorized affiliate partner feeds or confirmed reporting. Clicks do not prove purchases or payable commission.

## Database
Schema is in `database/schema.sql`. Connection is supplied through the encrypted Vercel `DATABASE_URL` environment variable. Do not commit secrets.
