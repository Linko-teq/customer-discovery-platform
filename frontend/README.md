# Customer Discovery Survey Frontend

A mobile-friendly Next.js survey for researching how engineering teams reconstruct CAD and BIM deliverables from historical drawings.

## Included

- Research landing page
- Four-step survey with progress indicator
- Client-side and server-side validation
- Optional email and contact consent
- Supabase REST submission route
- Privacy notice and thank-you page
- No respondent login required

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Supabase setup

1. Create a Supabase project.
2. Open the SQL Editor.
3. Run `../docs/supabase-survey-setup.sql`.
4. Copy the Project URL and anonymous public key into `.env.local`:

```env
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

The database policy permits anonymous inserts only. It does not permit anonymous reading, updating or deleting of survey responses.

## Vercel deployment

Set the project Root Directory to `frontend` and add the same two environment variables in Vercel Project Settings. Redeploy after adding or changing variables.

## Security notes

- Never commit `.env.local`.
- Never expose a Supabase service-role key in the browser or repository.
- View responses through the restricted Supabase dashboard until an authenticated admin dashboard is created.
- Do not request confidential client or project information in the survey.

## Checks

```bash
npm run lint
npm run build
```
