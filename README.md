
# Euly's Creation01 – Shop Website

A simple, fast storefront for Euly's Creation01 with a cart and checkout that emails order notifications.

**Stack**: Static HTML/CSS/JS + Vercel Serverless API + Resend for email.

## Features
- Product catalogue with variants and two‑dimensional options (e.g., shirt size + type)
- Cart with quantity controls and JMD currency formatting
- Checkout form (name, email, phone, delivery, address/pickup, notes)
- Sends order notifications to your email(s) and a confirmation to the customer
- Mobile‑friendly design

## 1) Local setup
```bash
# clone or unzip
cd eulys-creation01

# optional: preview locally via any static server
# python3 -m http.server 8080
# then open http://localhost:8080
```

## 2) Email provider (Resend)
1. Create a free account at https://resend.com/ and generate an API key.
2. (Optional) Add and verify a sending domain for better deliverability. You can also use a `onboarding@resend.dev` test sender during setup.

Create a `.env` file in Vercel later using the `.env.example` as a guide.

## 3) Deploy on Vercel (no Netlify needed)
### Option A — GitHub import
1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and **Import Git Repository**.
3. Build settings: defaults are fine (framework: **Other**).
4. After first deploy, open the project in Vercel → **Settings → Environment Variables** and add:
   - `RESEND_API_KEY` = your key from Resend
   - `ORDER_FROM` = something like `orders@yourdomain.com` (must be verified in Resend)
   - `ORDER_TO` = comma‑separated list of your notification emails, e.g. `owner@example.com,orders@example.com`
   - (Optional) `CUSTOMER_BCC` = comma‑separated emails to BCC on every order
5. Redeploy (or trigger a redeploy) so the API picks up env vars.

### Option B — Drag & drop
1. Zip this folder (already provided) and upload at https://vercel.com/new → **Deploy**.
2. After deploy, set the same environment variables and redeploy.

## 4) Add your logo
Replace `assets/logo.png` with your real logo file (PNG/SVG/JPG). Keep the same filename.

## 5) Update prices/products
Edit `products.js`. Prices are in JMD. Feel free to change descriptions or add new items following the same structure.

> **Note**: You listed `Polo Jersey` at **J$300** which seems much lower than similar items. If that's intentional, keep it. If not, change the number in `products.js`.

## 6) Test order flow
1. Open your deployed site.
2. Add a few items to the cart → Checkout → fill the form → Place order.
3. You should receive an email (to `ORDER_TO`). The customer gets an acknowledgement email too.

## 7) Customise
- Colours/spacing: tweak `styles.css`
- Fields: edit the form in `index.html`
- Email template: update `/api/order.js` HTML

## Troubleshooting
- **No emails arrive**: Check Vercel logs (Project → **Logs**). Ensure `RESEND_API_KEY`, `ORDER_FROM`, and `ORDER_TO` are set and your sender is verified in Resend. Also check spam.
- **CORS/local errors**: Use Vercel preview URL to test the API; local static server cannot call `/api/order` unless also running an API.

## Alternative hosting
If you prefer Cloudflare Pages, you can deploy the static files there and implement an email Worker that posts to Resend or SendGrid. Vercel is simpler since this repo already includes the API route.

---
© Euly's Creation01
