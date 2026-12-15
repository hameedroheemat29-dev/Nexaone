# Nexaone

A responsive, app-style payments dashboard for a Nigerian everyday-payments service. It uses the supplied Nexaone logo and a compact, OPay-inspired home-screen layout while keeping Nexaone's identity.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` for account features. The publishable key is intended for browser use; never put a Supabase secret/service-role key in the frontend. Create a production build with `npm run build`.

## Included

- Email/password account creation and sign-in through Supabase Auth, with email confirmation.
- Signed-in account view, sign-out, and verified account-email changes.
- Quick service tiles for airtime, data, betting, TV, electricity, education, internet, and water.
- Bottom navigation, account prompt, share action, and responsive dashboard layout.
- Interactive payment-detail and review previews.
- Supplied Nexaone logo in `public/assets/nexaone-logo.jpeg`.

## Service status

Supabase Auth stores the account name as user metadata and requires email confirmation before first sign-in. Payment forms are still illustrative previews and do not charge users; wallet balances, payment processing, and service-provider APIs are not connected. Sample plan prices are illustrative. The default Supabase email sender has delivery/rate limits; configure a production SMTP provider before opening signup broadly.
