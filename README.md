# ImmunVerify

**Biometric Vaccination Verification for Nigeria** — a concept landing page and interactive health worker app prototype.

## Project Structure

```
immunverify/
├── public/
│   ├── index.html        # Landing page (served at /)
│   └── prototype.html    # Interactive health worker app prototype (served at /prototype.html)
├── api/
│   └── contact.js        # Vercel Serverless Function — handles POST /api/contact
├── vercel.json           # Vercel routing & headers config
├── package.json
├── .gitignore
└── README.md
```

## Local Development

Requires [Node.js](https://nodejs.org) ≥ 18 and the [Vercel CLI](https://vercel.com/docs/cli).

```bash
# Install Vercel CLI globally (once)
npm i -g vercel

# Run the local dev server (simulates serverless functions + static serving)
npm run dev
```

Then open:
- **Landing page** → http://localhost:3000
- **App prototype** → http://localhost:3000/prototype.html

## Deploy to Vercel

### Option A — Via Vercel Dashboard (recommended for first deploy)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Leave all settings at their defaults — Vercel will auto-detect the config
5. Click **Deploy**

### Option B — Via CLI

```bash
npm run deploy
```

## API

### `POST /api/contact`

Accepts contact form submissions from the landing page.

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "organization": "NPHCDA",
  "interest": "pilot-partnership",
  "message": "We'd like to discuss a pilot in Edo State."
}
```

**Response:**
```json
{ "success": true, "message": "Submission received" }
```

Submissions are currently logged to the Vercel function log (visible under **Functions** in the Vercel dashboard). To persist submissions, replace `console.log` in `api/contact.js` with a database write.

## Notes

- No database or server is required — Vercel handles everything
- The `public/` folder is served as the static root
- `api/` functions are auto-deployed as Vercel Serverless Functions
