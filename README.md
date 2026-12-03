# Xonthrox — Beyond Intelligence

A MERN-stack marketing website for **Xonthrox**, an AI/ML company. Dark, futuristic
design with a cyan→violet gradient matching the brand mark.

```
Xonthrox/
├── client/   → React + Vite frontend
└── server/   → Express + MongoDB (Mongoose) API
```

## Features
- Animated hero, services grid, about, animated stat counters, "why us", contact form, footer
- Contact form  → `POST /api/contact`  (stored in MongoDB)
- Newsletter    → `POST /api/newsletter`
- Payments (Razorpay: UPI, Indian + international cards) — custom amounts on `/pay`, optional fixed course prices → `POST /api/payments/order`, `POST /api/payments/verify`
- Works **without** MongoDB too — the API degrades gracefully so you can demo the UI

## Run it

### 1. Backend
```bash
cd server
npm install
# optional: edit .env (defaults to mongodb://127.0.0.1:27017/xonthrox)
npm run dev          # http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev          # http://localhost:5173
```

The Vite dev server proxies `/api/*` to the backend on port 5000.

## Payments (Razorpay)

**`/pay` — custom payments.** Anyone can pay any amount (₹100 – ₹5,00,000) for a
service or course: they enter the amount, type what it's for, and add an optional
note/invoice number. Course cards on `/training` have a **Pay fees** button that
opens `/pay` with that course pre-selected.

**Fixed course prices** are currently hidden (`SHOW_PRICES = false` in
`client/src/courses.js`). Set it to `true` to show prices and an **Enroll & Pay**
button on each course. The server creates a
Razorpay order (it sets the price — see `server/config/courses.js`), the visitor
pays in Razorpay Checkout (UPI, cards, netbanking, wallets, international cards),
and the server verifies the payment signature before marking it paid in MongoDB
(`payments` collection) and emailing a notification.

Set these environment variables on the **server** (Render), never in the client:

```
RAZORPAY_KEY_ID=rzp_test_xxxxxxxx      # from Razorpay Dashboard → Settings → API Keys
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxx   # keep secret
```

Use **test-mode** keys first; switch to live keys after KYC. Enable
*International Payments* in the Razorpay dashboard to accept foreign cards.
Without keys, the Pay button shows "Online payments are not set up yet".

Prices live in two places — keep them in sync:
- `server/config/courses.js` — what is actually charged
- `client/src/courses.js` — what is displayed

## Tech
React 18 · Vite · Express · Mongoose · MongoDB
