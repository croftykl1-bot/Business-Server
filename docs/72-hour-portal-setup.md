# PortalCraft — 72-Hour Client Portal Setup Guide

**Goal:** From signed contract to live client portal in under 72 hours.

## Prerequisites

- A signed PortalCraft agreement (build fee + monthly subscription)
- Client's brand assets (logo, colors, preferred fonts)
- Client's Stripe account or our managed Stripe integration
- Client's calendar/booking preferences (Calendly or similar)
- This guide assumes you have `team-db` access and the PortalCraft codebase

---

## Hour 0–2: Onboarding & Discovery

### 1. Send Client Intake
- Send the client our **brand questionnaire** (see `/src/templates/business-coach/config.ts` for fields)
- Collect: logo (SVG preferred), brand colors, tagline, business description
- Identify which portal features they need:
  - [ ] Intake forms
  - [ ] Project dashboard
  - [ ] File sharing
  - [ ] Payment collection (Stripe)
  - [ ] Scheduling/calendar sync
  - [ ] Messaging / comments

### 2. Choose Pricing Tier
- **Starter** ($1,500 build / $149/mo): Basic portal with intake + dashboard
- **Professional** ($2,500 build / $249/mo): Adds payments + file sharing + automation
- **Enterprise** ($3,500 build / $349/mo): Full suite + custom workflows

### 3. Set Up Project in Task Board
```bash
team-db "INSERT INTO tasks (id, title, description, status, created_by, assigned_to) VALUES (
  'portal-<client-slug>',
  'Build portal for <Client Name>',
  'Build custom portal for <Client Name>. Config in src/clients/<slug>/config.ts',
  'backlog',
  'agent-portal-engineer',
  'agent-portal-engineer'
)"
```

---

## Hour 2–12: Portal Generation

### 4. Copy Template
```bash
cp -r src/templates/business-coach src/clients/<client-slug>
```

### 5. Edit Configuration
Edit `src/clients/<client-slug>/config.ts`:
- Set `business.name`, `business.tagline`, `business.primaryColor`, `business.secondaryColor`
- Set `pricing` array to match their packages
- Customize `intakeForm.sections` with their specific questions
- Set `defaultMilestones` for their workflow
- Upload their logo to `public/clients/<client-slug>/logo.svg`

### 6. Generate Portal Pages
Create a route for the client's portal in `src/App.tsx`:
```tsx
<Route path="/<client-slug>" element={<ClientPortal slug="<client-slug>" />} />
```

### 7. Create Client Brand Theme
Add to `src/index.css`:
```css
[data-client="<client-slug>"] {
  --color-primary: <primaryColor>;
  --color-secondary: <secondaryColor>;
}
```

### 8. Configure Supabase (if enabled)
- Create a new project in Supabase dashboard
- Set up `auth` with email/password or magic link
- Create tables: `clients`, `projects`, `files`, `invoices`
- Copy the anon key and URL to the client config

### 9. Configure Stripe (if enabled)
- Create a Stripe Connect account or use our platform account
- Set up products/prices in Stripe dashboard
- Add webhook endpoint for payment events

---

## Hour 12–24: Testing & Review

### 10. Start Dev Server
```bash
cd portalcraft && npm run dev
```
Navigate to `http://localhost:3000/<client-slug>` to preview.

### 11. Run Through All Features
- [ ] Intake form submits correctly
- [ ] Dashboard shows project milestones
- [ ] File upload works (test with PDF, JPG)
- [ ] Payment flow processes test transaction (Stripe test mode)
- [ ] Responsive on mobile + tablet
- [ ] All links work
- [ ] Brand colors and logo display correctly

### 12. Share Preview Link
Send the client a preview link. Ask for feedback on:
- Branding accuracy
- Intake form questions
- Pricing display
- General look & feel

---

## Hour 24–48: Refinements

### 13. Apply Client Feedback
- Tweak colors, spacing, copy
- Add/remove intake form fields
- Adjust pricing if needed
- Customize dashboard milestones

### 14. Set Up Automation
Configure the welcome flow from `config.ts`:
- Welcome email template (customize `welcomeMessage`)
- Kickoff call scheduling link
- Auto-create workspace trigger

### 15. Security Check
- [ ] HTTPS enabled
- [ ] Auth configured (Supabase)
- [ ] File upload size limits set
- [ ] Stripe webhooks secured
- [ ] CORS configured properly

---

## Hour 48–72: Launch

### 16. Production Build
```bash
npm run build
# Output goes to dist/ folder
```

### 17. Deploy
Serve the `dist/` folder on port 3000:
```bash
npx serve dist -l 3000
```
Or start the dev server:
```bash
nohup npx vite --host 0.0.0.0 --port 3000 > /tmp/portalcraft.log 2>&1 &
```

### 18. Final Verification
- [ ] Production build compiles without errors
- [ ] All pages load in browser
- [ ] Forms submit correctly
- [ ] Payments process in live mode (test with small transaction)
- [ ] Email notifications send

### 19. Notify Client
Send the client their portal URL with login instructions.

### 20. Complete Task
```bash
team-db "UPDATE tasks SET status = 'done', result = 'Portal for <Client Name> launched successfully.' WHERE id = 'portal-<client-slug>'"
```

---

## Checklist Summary

| Phase | Hours | Status |
|-------|-------|--------|
| Onboarding & Discovery | 0–2 | ☐ |
| Portal Generation | 2–12 | ☐ |
| Testing & Review | 12–24 | ☐ |
| Refinements | 24–48 | ☐ |
| Launch | 48–72 | ☐ |

---

## Quick Reference

**Stripe test card:** `4242 4242 4242 4242` (any future date, any CVC)

**Supabase test credentials:** Use the Supabase dashboard "SQL Editor" to run seed queries

**Common issues:**
- *Port 3000 in use:* `fuser -k 3000/tcp`
- *team-db lock errors:* Already fixed via `lockRetry.ts` module
- *Tailwind not working:* Verify `@tailwindcss/vite` plugin is in `vite.config.ts`

---

*Last updated: June 2026 — PortalCraft Team*