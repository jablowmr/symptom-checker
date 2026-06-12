# SymptomSense

An educational symptom checker built with React + Vite.

> **Disclaimer:** This app is for educational purposes only and does not provide medical diagnoses. Always consult a qualified healthcare professional.

---

## Getting started

### Prerequisites
- Node.js 18+ and npm

### Install and run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

### Build for production

```bash
npm run build
npm run preview   # preview the build locally
```

---

## Project structure

```
src/
├── components/
│   ├── Layout.jsx          # Nav + shell
│   ├── SymptomButton.jsx   # Toggleable symptom chip
│   ├── ResultCard.jsx      # System / condition result card
│   └── UrgentSection.jsx   # Urgent care flags
├── data/
│   └── symptoms.js         # All symptom, system, condition, and urgent rule data
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── Checker.jsx         # Main symptom checker
│   ├── History.jsx         # Session history (localStorage)
│   └── NotFound.jsx        # 404
├── App.jsx                 # Routes
├── main.jsx                # Entry point
└── index.css               # Global CSS + design tokens
```

---

## Deploying to Vercel (free)

1. Push this project to a GitHub repo
2. Go to https://vercel.com and sign in with GitHub
3. Click "Add New Project" and import your repo
4. Leave all settings as default and click **Deploy**
5. Your site will be live at `https://your-project.vercel.app`

---

## Deploying to Netlify (free)

```bash
npm run build
```

Then drag and drop the `dist/` folder at https://app.netlify.com/drop

---

## Next steps (scaling up)

| Step | What to add |
|------|-------------|
| 1    | **Supabase** — replace localStorage with a real database for session persistence |
| 2    | **Auth** — add user accounts via Supabase Auth or Clerk |
| 3    | **API layer** — move symptom scoring logic to an Express/Next.js API route |
| 4    | **Infermedica API** — upgrade condition matching with a clinical NLP engine |
| 5    | **Analytics** — add Posthog or Mixpanel for anonymous usage tracking |

---

## Environment variables (for future backend)

Create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_INFERMEDICA_APP_ID=your_app_id
VITE_INFERMEDICA_APP_KEY=your_app_key
```
