# WHY DID YOU PAY? — launch package

A Next.js app for a one-time €2 payment and an anonymously published reason. Reasons appear only after Stripe confirms payment and an administrator approves them.

## Before launch — required
This project is not legally or operationally launch-ready until you complete the owner-specific settings below:
- Add your real domain to `SITE_URL`.
- Provision a PostgreSQL database and set `DATABASE_URL`.
- Add Stripe **live** secret key and live webhook signing secret as hosting environment variables. Never put secrets in source control or send them in chat.
- Set `ALLOW_LIVE=yes` only after completing a successful end-to-end test.
- Set a strong `ADMIN_PASSWORD` and a long random `IP_SALT`.
- Complete the operator identity/contact details and have Terms, Privacy and Refunds reviewed for your business and applicable EU consumer law/VAT rules.
- Confirm Stripe account, business category, statement descriptor and payment method availability.

## Local setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill it with Stripe test credentials and a PostgreSQL URL.
3. `npx prisma db push`
4. `stripe listen --forward-to localhost:3000/api/webhook` and set the printed `whsec_...` as `STRIPE_WEBHOOK_SECRET`.
5. `npm run dev`
6. `npm test`

Test card: `4242 4242 4242 4242` (Stripe test mode).
Admin: `/admin` (HTTP Basic Auth; username `admin`).

## Deploy
Deploy to a Node-compatible host (Vercel is supported) with PostgreSQL. Set all environment variables from `.env.example`. Configure a Stripe webhook at `https://YOUR-DOMAIN/api/webhook` for:
- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`
- `checkout.session.expired`

Use the **live** webhook signing secret in production. Enable Apple Pay / Google Pay in Stripe payment-method settings if available for the account and domain. Add and verify your domain in Stripe for wallet payments.

## Operational notes
- Currencies are EUR and USD; fixed prices are €2 and $2.
- Stripe Checkout is hosted by Stripe. Card and wallet availability is determined by Stripe/account/browser eligibility.
- Payment is verified server-side. The browser return page is not treated as proof of payment.
- Paid reasons remain pending until manually approved in `/admin`.
- Keep database backups enabled and test refund, report, moderation and webhook retry procedures.
