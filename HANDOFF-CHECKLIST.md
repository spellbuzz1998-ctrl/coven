# ThirteenCoven — Setup Checklist (Buyer's Email)

Use the buyer's Gmail for every account below.

---

## Step 1: Supabase (Database + Auth)

- [ ] Go to https://supabase.com → Sign up with buyer's Gmail
- [ ] Create a new project (name: "thirteencoven", region: closest to target audience)
- [ ] Save the password you set — you'll need it for the database
- [ ] Go to Project Settings → API → copy these 3 values:
  - `Project URL` → put in `NEXT_PUBLIC_SUPABASE_URL`
  - `anon public` key → put in `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `service_role secret` key → put in `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Go to Authentication → Providers → Enable **Google**
  - You'll need the Google OAuth Client ID and Secret from Step 4
  - Set the redirect URL Supabase gives you — save it for Step 4

## Step 2: Stripe (Payments)

- [ ] Go to https://dashboard.stripe.com → Sign up with buyer's Gmail
- [ ] **IMPORTANT**: The buyer must complete Stripe identity verification themselves (ID, bank account, tax info) — payments go to their bank
- [ ] Go to Developers → API Keys → copy:
  - `Publishable key` → put in `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
  - `Secret key` → put in `STRIPE_SECRET_KEY`
- [ ] Make sure you're using **Live** keys, not Test keys

## Step 3: Cloudinary (Product Images)

- [ ] Go to https://cloudinary.com → Sign up with buyer's Gmail
- [ ] From the Dashboard, copy:
  - `Cloud Name` → put in `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
  - `API Key` → put in `CLOUDINARY_API_KEY`
  - `API Secret` → put in `CLOUDINARY_API_SECRET`
- [ ] Upload product images to the new Cloudinary account
- [ ] Update product image URLs in the database (via /admin panel)

## Step 4: Google Cloud (OAuth Sign-In)

- [ ] Go to https://console.cloud.google.com → Sign in with buyer's Gmail
- [ ] Create a new project (name: "ThirteenCoven")
- [ ] Go to APIs & Services → OAuth consent screen → Set up (External)
- [ ] Go to APIs & Services → Credentials → Create OAuth 2.0 Client ID
  - Application type: Web application
  - Authorized redirect URIs: add the Supabase redirect URL from Step 1
  - Also add: `https://thirteencoven.com/api/auth/youtube/callback` (if keeping YouTube integration)
- [ ] Copy:
  - `Client ID` → put in `YOUTUBE_CLIENT_ID`
  - `Client Secret` → put in `YOUTUBE_CLIENT_SECRET`
- [ ] Go back to Supabase → Authentication → Providers → Google → paste the Client ID and Secret there

## Step 5: Resend (Order Emails) — Optional

- [ ] Go to https://resend.com → Sign up with buyer's Gmail
- [ ] Create an API key → put in `RESEND_API_KEY`
- [ ] Add and verify the sender domain (or use Resend's default)

## Step 6: Update .env.local

- [ ] Open `thirteencoven/.env.local`
- [ ] Replace ALL keys with the new values from Steps 1–5
- [ ] Change `ADMIN_PASSWORD` to a strong random password
- [ ] Update `YOUTUBE_REDIRECT_URI` to the live domain URL

## Step 7: GitHub

- [ ] Create a new GitHub account with buyer's Gmail (or use their existing one)
- [ ] Create a new private repo (e.g., "thirteencoven")
- [ ] Push the code:
  ```
  git remote set-url origin https://github.com/BUYER_USERNAME/thirteencoven.git
  git push -u origin main
  ```

## Step 8: Database Setup

- [ ] Run the database migration and seed:
  ```
  cd thirteencoven
  npx prisma migrate deploy
  npx prisma db seed
  ```
- [ ] Verify products loaded: visit `/api/products` on the deployed site

## Step 9: Hosting & Deploy

- [ ] Set up hosting (Hostinger, Vercel, or other) under buyer's account
- [ ] Add all `.env.local` variables to the hosting environment settings
- [ ] Connect the GitHub repo for auto-deploy
- [ ] Deploy and test

## Step 10: Domain

- [ ] Transfer `thirteencoven.com` to buyer's domain registrar account
  - OR: buyer registers their own domain
- [ ] Point DNS to the hosting provider
- [ ] Enable SSL/HTTPS

## Step 11: Final Verification

- [ ] Homepage loads
- [ ] Products display with images
- [ ] Sign in with Google works
- [ ] Add to cart works
- [ ] Stripe checkout processes a test payment
- [ ] Admin panel accessible at `/admin`
- [ ] Order confirmation email sends (if Resend is set up)

---

**Note**: Never share .env.local or commit it to GitHub — it contains secret keys.
