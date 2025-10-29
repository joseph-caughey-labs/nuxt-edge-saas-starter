# nuxt-edge-saas-starter

> 🌊 A full‑stack **Nuxt 3 SaaS Starter** with Pinia, Stripe subscriptions, i18n, Vitest + Playwright testing, and GitHub Actions CI/CD — designed for modern developers building scalable, global SaaS products.

---

## 🧠 Overview

The **Nuxt Edge SaaS Starter** provides a best‑practice foundation for full‑stack web applications using **Nuxt 3**, **TypeScript**, **Stripe**, and **Pinia**. It includes end‑to‑end setup for billing, internationalization, testing, and CI — everything you need to launch a production‑grade SaaS quickly.

---

## ⚙️ Features

* ⚡ **Nuxt 3 + TypeScript + SCSS** — modern full‑stack Vue with SSR/ISR
* 🧩 **Pinia Store + Composables** — lightweight global state management
* 💳 **Stripe Billing Integration** — checkout session + webhook stub
* ☁️ **Upload Endpoint** — stubbed signed URL (extendable for S3 or GCS)
* 🌍 **i18n (English/French)** — lazy‑loaded translation files
* 🧪 **Vitest + Playwright** — unit + end‑to‑end testing out of the box
* 🔄 **GitHub Actions CI** — test, build, and deploy automation

---

## 🧱 Stack

| Layer    | Technology                         |
| -------- | ---------------------------------- |
| Frontend | Nuxt 3 + Vue 3 + TypeScript        |
| Backend  | Nitro Server API Routes            |
| State    | Pinia + Composables                |
| Billing  | Stripe Checkout + Webhook handler  |
| i18n     | @nuxtjs/i18n (lazy‑loaded locales) |
| Tests    | Vitest (unit) + Playwright (E2E)   |
| CI/CD    | GitHub Actions                     |

---

## 🏗️ Project Structure

```
nuxt-edge-saas-starter/
├── app.vue                     # Root layout
├── pages/                      # App pages
│   ├── index.vue               # Landing page
│   └── dashboard.vue           # Auth-protected demo page
├── assets/main.scss            # Global SCSS
├── composables/useUser.ts      # Demo user composable
├── plugins/pinia.client.ts     # Pinia store setup
├── locales/                    # i18n JSON files (en/fr)
├── server/api/stripe/          # Stripe checkout & webhook
├── server/api/upload.post.ts   # Signed URL upload stub
├── tests/                      # Vitest unit tests
├── e2e/                        # Playwright E2E tests
├── .github/workflows/ci.yml    # Continuous Integration pipeline
├── .env.example                # Example environment variables
├── nuxt.config.ts              # Nuxt configuration
├── package.json                # Scripts & dependencies
└── README.md                   # Documentation
```

---

## ⚡ Quick Start

### 1️⃣ Install dependencies

```bash
pnpm install
```

### 2️⃣ Copy environment variables

```bash
cp .env.example .env
```

Update `.env` with your Stripe credentials.

### 3️⃣ Run the development server

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🔧 Environment Variables

| Variable                | Description                   |
| ----------------------- | ----------------------------- |
| `STRIPE_SECRET_KEY`     | Stripe API key                |
| `STRIPE_PRICE_ID`       | Price ID for subscriptions    |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |

---

## 💳 Stripe Integration

The Stripe integration includes a demo subscription flow:

* `POST /api/stripe/checkout` — creates a Stripe Checkout session
* `POST /api/stripe/webhook` — webhook handler stub

Listen for webhooks locally:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

---

## 🌍 Internationalization (i18n)

Translations live under `/locales/en.json` and `/locales/fr.json`.
Add more locales by extending the config in `nuxt.config.ts`.

---

## 🧪 Testing

### Unit Tests

```bash
pnpm test
```

### End‑to‑End Tests

```bash
pnpm e2e
```

### Continuous Integration

Automated with GitHub Actions: runs tests, builds, and E2E validations on every push.

---

## 🧰 Developer Experience

* TypeScript strict mode enabled
* ESLint & Prettier pre‑configured
* SCSS styling with custom variables
* Modular structure ready for scaling

---

## 🧭 Roadmap

* [ ] Add authentication & user dashboard
* [ ] Integrate Stripe Customer Portal
* [ ] Add file upload via AWS S3 or Google Cloud Storage
* [ ] Add TailwindCSS & Shadcn UI support
* [ ] Add Lighthouse CI integration for performance audits


---

## MIT License

[MIT License](./LICENSE) Copyright (c) 2025 Joseph Caughey (https://www.josephcaughey.com
)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.