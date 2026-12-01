# Affiliate network onboarding and integration

The platform has a network registry for AfnoBazar Nepal, Daraz Affiliate Nepal, and Admitad Global.

## Current state
All three networks are registered as `pending` and `manual`. This is an onboarding placeholder, not an approved publisher account, active API connection, or verified offer feed.

## Activation requirements
For each network, the account owner must complete publisher signup, email/KYC checks, accept the network's publisher terms, and obtain approval. Then provide authorized API/feed credentials through Vercel Environment Variables (never commit secrets or paste them into source files).

## Integration sequence
1. Confirm publisher account approval.
2. Obtain official API/feed documentation and permitted credentials.
3. Configure credentials as encrypted Vercel environment variables.
4. Implement the network-specific adapter using the provider's official API/feed.
5. Import offers as `pending`.
6. Verify destination URL, current discount, commission basis, currency, market eligibility, and expiry against the provider source.
7. Change an offer to `verified` only after evidence review.
8. Add conversion postback/report ingestion only where the network officially supports it.
9. Reconcile reported conversions and commissions with the provider's statements.

## Safety and accounting
- Never invent commission rates, discounts, coupons, or product availability.
- Click tracking is not conversion tracking.
- Do not mark a network connected until a real authenticated API/feed test succeeds.
- Do not expose API keys, publisher IDs, or private credentials in public API responses.
