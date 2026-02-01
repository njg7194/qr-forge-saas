# QR Forge 🔮

A micro-SaaS QR code generator built with Next.js 14, Tailwind CSS, and Stripe.

![QR Forge Preview](https://via.placeholder.com/800x400/667eea/ffffff?text=QR+Forge)

## Features

### Free Tier
- ✅ Basic QR code generation
- ✅ PNG downloads
- ✅ Standard 256px size

### Pro Tier ($9/month)
- ✨ Custom QR colors
- ✨ Custom background colors
- ✨ High-resolution exports (up to 1024px)
- ✨ SVG downloads
- ✨ High error correction
- ✨ 7-day free trial

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Stripe

1. Create a [Stripe account](https://dashboard.stripe.com/register)
2. Get your API keys from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
3. Create a product and price:
   - Go to Products → Add product
   - Name: "QR Forge Pro"
   - Pricing: $9/month recurring
   - Copy the Price ID

4. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

5. Fill in your keys:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_PRICE_ID=price_xxx
NEXT_PUBLIC_URL=http://localhost:3000
```

### 3. Run locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 4. Test Stripe Webhooks (Local)

```bash
# Install Stripe CLI: https://stripe.com/docs/stripe-cli
stripe listen --forward-to localhost:3000/api/webhook
```

## Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/qr-forge)

### Manual Deploy

1. Push to GitHub
2. Import to [Vercel](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Configure Stripe Webhook for Production

1. Go to [Stripe Webhooks](https://dashboard.stripe.com/webhooks)
2. Add endpoint: `https://your-domain.vercel.app/api/webhook`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
4. Copy the webhook secret to Vercel env vars

## Project Structure

```
micro-saas/
├── src/
│   └── app/
│       ├── api/
│       │   ├── checkout/route.ts   # Stripe checkout session
│       │   └── webhook/route.ts    # Stripe webhooks
│       ├── success/page.tsx        # Post-payment success page
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx                # Main QR generator
├── .env.example
├── package.json
├── tailwind.config.ts
└── README.md
```

## Extending the App

### Add User Authentication
Integrate NextAuth.js or Clerk for user management.

### Add Database
Use Prisma with PostgreSQL (Vercel Postgres or Supabase) to:
- Store user subscriptions
- Save QR code history
- Track usage analytics

### Add More Features
- Logo embedding in QR codes
- Batch generation
- QR code templates
- Analytics & scan tracking

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Payments:** Stripe
- **QR Generation:** qrcode library
- **Icons:** Lucide React
- **Deployment:** Vercel

## License

MIT

---

Built with ❤️ for the indie hacker community
