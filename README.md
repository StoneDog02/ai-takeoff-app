# AI Takeoff App

Construction takeoff app: upload a build plan (PDF or image), get an AI-generated materials list with national average cost estimates.

## Stack

- **Front end:** React 19, Vite, React Router 7, CSS variables (theme in one place)
- **Back end:** Node (Express), multer, pdf-to-img, OpenAI GPT-4o (vision)
- **Cost data:** Curated materials price table (JSON) on the server

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `OPENAI_API_KEY` to your OpenAI API key (optional – see demo mode below).

3. **Run locally**
   - Front end only (port 3000): `npm run dev`
   - API only (port 3001): `npm run api`
   - Both: `npm run dev:all`

   Open [http://localhost:3000](http://localhost:3000). The dev server proxies `/api` to the backend.

## Demo mode (no API key / free)

You can run the app **without paying for OpenAI**:

- **No key:** If `OPENAI_API_KEY` is not set in `.env`, the API runs in **demo mode**: uploads still work, but the takeoff is a fixed sample list (no AI call). Great for trying the UI and flow.
- **Over quota?** Set `USE_DEMO_TAKEOFF=true` in `.env` to force demo mode even if you have a key, so you can keep using the app without hitting billing.

Real AI takeoff from your plans requires an OpenAI API key and usage is billed by OpenAI after any free trial.

## OpenAI API cost (ballpark)

Costs come from **GPT-4o vision**: each plan is turned into 1–N images (one per PDF page). The app allows up to **25 pages by default**, configurable up to **100** via `MAX_PLAN_PAGES` in `.env`. Each image is sent to the API with a short prompt; text (prompt + JSON response) is a small extra.

**Approximate rates (check [OpenAI pricing](https://openai.com/api/pricing/) for current numbers):**

- **Per image (vision):** on the order of **~\$0.0025–\$0.01** per image, depending on size and how OpenAI counts it.
- **Per plan in this app:**  
  - **1-page plan or single image:** about **\$0.01–\$0.02** per takeoff.  
  - **Multi-page PDF (e.g. 5 pages):** about **\$0.03–\$0.08** per takeoff.  
  - **~25-page PDF (default max):** about **\$0.08–\$0.25** per takeoff.  
  - **~50-page PDF:** about **\$0.15–\$0.50** per takeoff.  
  - **Larger PDF (up to 100 pages):** about **\$0.30–\$1.00** per takeoff.

**Rough monthly totals (assuming a mix of plan sizes, or all 50-page plans):**

| Use level        | Plans/month | If mostly 1–5 pg | If mostly ~50 pg |
|------------------|------------:|------------------|------------------|
| Light (testing)  | ~20         | ~\$0.50–\$2      | ~\$3–\$10        |
| Moderate         | ~100        | ~\$2–\$8         | ~\$15–\$50       |
| Heavy            | ~500+       | ~\$10–\$50+      | ~\$75–\$250+     |

So for **50-page plans**, expect roughly **\$0.15–\$0.50 per plan**; running 20 such plans a month is on the order of **\$3–\$10/month**. Billing is pay-as-you-go; you can set usage limits in the [OpenAI dashboard](https://platform.openai.com/usage).

## Sample plan

A **sample floor plan PDF** is included so you can try the app without your own file:

- **In the app:** Click **“Try with sample plan”** under the upload area (with the dev server running). It uses `public/sample-plan.pdf`.
- **To regenerate the sample:** `node scripts/create-sample-plan.js` — writes `public/sample-plan.pdf` (simple one-page plan with room labels and material note).
- **Your own file:** Use any PDF or image (PNG/JPEG/WebP) of a build plan, blueprint, or sketch; max 20 MB.

| Command       | Description                    |
| ------------- | ------------------------------ |
| `npm run dev` | Start Vite dev server :3000   |
| `npm run api` | Start API server :3001        |
| `npm run dev:all` | Front end + API together |
| `npm run build`   | Production build (front end)  |
| `npm run preview` | Preview production build     |
| `npm run lint`    | Run ESLint                    |

## Theme / branding

Edit **one place** to change app name and colors everywhere:

- **`src/theme/tokens.ts`** – `brandName`, `brandShortName`, color palette, spacing, radius
- **`src/theme/theme.css`** – CSS variables (`--color-primary`, etc.) used by all components

## Project structure

```
src/
├── components/   ui/, layout/, features/
├── hooks/        useUpload, etc.
├── utils/        formatCurrency, formatQuantity, fileValidation
├── services/     API client (uploadPlan)
├── theme/        tokens + theme.css
├── types/        TakeoffResult, MaterialLine, etc.
├── routes/       Home (upload + results)
└── app/          Root layout
server/
├── routes/       POST /api/plans
├── services/     pdfToImages, aiTakeoff, costLookup, takeoffPrompt
└── data/         materials-prices.json
```

## API

- **POST /api/plans** – `multipart/form-data`, field `plan` (file). Returns `{ materials, grandTotal, meta }`.
- **GET /api/health** – `{ ok: true }`.

## Materials pricing

National average prices are in `server/data/materials-prices.json`. Add or edit entries (key, unit, unitPrice) to update costs. The backend matches AI output to this table and fills unit price and line total.
