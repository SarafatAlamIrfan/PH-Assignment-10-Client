# StartupForge

**StartupForge** is a startup team builder platform. Founders publish their startup, open roles and review applicants. Developers, designers and marketers browse startups, apply with their portfolio and track every application. Admins keep the platform clean and see the revenue from premium founders.

**Live site:** https://ph-assignment-10-client-delta.vercel.app

## Features

### For everyone
- Home page with an animated team board (Motion), featured startups, latest opportunities, live startup statistics and a "Why join" section
- Browse startups with search by name and industry filters
- Browse opportunities with search by role title or skill (MongoDB `$regex`), work type and industry filters (MongoDB `$in`), sorting and **server-side pagination**
- Startup and opportunity details pages
- Dark and light theme with the choice remembered

### Authentication
- Better Auth with email/password and Google login
- Role selection on sign up: **Founder** or **Collaborator** (also works for Google sign up)
- Profile photo by imgbb upload or image link
- Password rules: at least 6 characters, one uppercase and one lowercase letter
- Redirect back to the page you wanted after login
- JWT stored in an **httpOnly cookie** for every dashboard API
- Role based access on pages (server-side) and APIs; blocked users cannot log in

### Founder dashboard
- Overview with total opportunities, applications and accepted members, a team analytics chart and an applications chart
- Create, update and delete the startup (logo uploaded to imgbb, reviewed by an admin)
- Add, update and delete opportunities
- Review applications and accept or reject them
- **Stripe Checkout**: free founders can post 3 opportunities, Premium Founders can post unlimited

### Collaborator dashboard
- Overview with application status and activity charts
- Apply with portfolio link and motivation, see a **skill match percentage** on every role
- My Applications with status tracking and withdraw for pending applications
- Bookmark startups and see them in Saved Startups

### Admin dashboard
- Overview with total users, startups, opportunities and revenue, plus charts
- Manage users: search, filter by role, block and unblock
- Manage startups: approve, reject and remove
- Transactions from Stripe payments

### Extras
- Notifications for new applications, accept/reject decisions and startup approval (checked every 30 seconds)
- Loading states, empty states, toasts, custom 404 page and error page
- Fully responsive on mobile, tablet and desktop

## Tech stack

- Next.js 16 (App Router), React 19
- Tailwind CSS 4 and DaisyUI 5
- Better Auth with the MongoDB adapter
- Motion (Framer Motion) and Recharts
- React Hot Toast and React Icons
- Express + MongoDB server ([server repository](https://github.com/SarafatAlamIrfan/PH-Assignment-10-Server))

## Run locally

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example`:

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `DB_NAME` | Database name (same as the server) |
| `BETTER_AUTH_SECRET` | Long random secret for Better Auth |
| `BETTER_AUTH_URL` / `NEXT_PUBLIC_BETTER_AUTH_URL` | Site URL, e.g. `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |
| `SERVER_URL` | Express server URL, e.g. `http://localhost:5000` |
| `IMGBB_API_KEY` | imgbb API key for image uploads |
| `ADMIN_EMAIL` | The account with this email becomes admin when it signs up |
