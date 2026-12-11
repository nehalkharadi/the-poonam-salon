# The Poonam Hair Salon

Official website for **The Poonam Hair Salon** (*Bharuch No.01 Professional Salon*), built with **Next.js 16 (App Router)**, **JavaScript**, **Tailwind CSS v4**, **Framer Motion**, **Supabase**, and **WhatsApp Business Cloud API**, ready for **Vercel** deployment via **GitHub**.

## Completed Pages

- `/` — Homepage (Hero, About Preview, 4 Service Categories, Why Choose Us, Gallery Preview, Appointment CTA, Contact Preview)
- `/about` — About Us page
- `/services` — Complete Services menu across all 4 categories and 20 services
- `/gallery` — Editorial Studio & Style Gallery with horizontal snap-scroll and accessible lightbox
- `/contact` — Contact page with salon address, WhatsApp Chat CTA, and validated Contact Form
- `/book-appointment` — Multi-step Appointment Booking system (`/book` redirects here)

## Required Environment Variables

Copy `.env.example` to `.env.local` locally and configure these in **Vercel → Project Settings → Environment Variables**:

### Site & SEO
- `NEXT_PUBLIC_SITE_URL` — Production domain (e.g. `https://thepoonamsalon.shop`)

### Supabase
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key (server-side only; never expose to the browser)

### WhatsApp Business Cloud API & Direct Chat
- `WHATSAPP_ACCESS_TOKEN` — Meta Graph API access token (server-side only)
- `WHATSAPP_PHONE_NUMBER_ID` — WhatsApp Business Phone Number ID (server-side only)
- `WHATSAPP_BUSINESS_NUMBER` — Salon owner's WhatsApp number with country code (digits only, e.g. `91XXXXXXXXXX`)
- `WHATSAPP_TEMPLATE_NAME` — Optional approved Meta WhatsApp template name
- `NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER` — Optional public WhatsApp chat number for `/contact` (falls back to `WHATSAPP_BUSINESS_NUMBER` on the server)

## Database Setup

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the Supabase SQL Editor to create `public.appointments` and `public.contact_messages` with Row Level Security enabled.
3. Configure environment variables in `.env.local` and Vercel.

## Build & Run

```bash
npm install
npm run dev
npm run build
```
