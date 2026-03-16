# CozyFinder 🌿

AI-powered cozy game recommender with Fanatical affiliate links.

## Files
- `index.html` — the frontend
- `api/recommend.js` — backend API route (runs on Vercel)
- `vercel.json` — Vercel config

## Deploy to Vercel (free, ~10 minutes)

### Step 1 — Get an Anthropic API key
1. Go to https://console.anthropic.com
2. Sign up / log in
3. Go to "API Keys" → create a new key
4. Copy the key (starts with sk-ant-...)

### Step 2 — Deploy to Vercel
1. Go to https://vercel.com and sign up for free (use GitHub login)
2. Click "Add New Project"
3. Choose "Upload" and drag in this entire folder
4. Click "Deploy" — wait ~30 seconds

### Step 3 — Add your API key
1. In Vercel, go to your project → Settings → Environment Variables
2. Add a new variable:
   - Name: ANTHROPIC_API_KEY
   - Value: your key from Step 1
3. Go to Deployments → click the three dots → "Redeploy"

Your site is now live! Vercel gives you a free URL like cozyfinder.vercel.app

## Affiliate setup
Sign up at https://www.fanatical.com/en/affiliate-program
Replace the Fanatical links in index.html with your affiliate links.
