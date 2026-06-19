# PortalCraft 🚀

**Custom, fully automated client portals for service professionals.**

Built with Vite + React + TypeScript + Tailwind CSS. Powered by Supabase + Stripe.

## Quick Start

```bash
npm install
npm run dev    # Dev server on http://localhost:3000
npm run build  # Production build to dist/
```

## Routes

| Path | Description |
|------|-------------|
| `/` | PortalCraft landing page (marketing site) |
| `/demo` | Lens & Light Photography — demo client portal |
| `/demo/dashboard` | Project dashboard with milestones |
| `/demo/intake` | Client intake form |
| `/demo/files` | File sharing interface |
| `/demo/payments` | Payment collection (Stripe) |

## Building a Client Portal

**Estimated time: 2–4 hours per client.**

1. Copy the business coach template:
   ```bash
   cp -r src/templates/business-coach src/clients/<client-name>
   ```

2. Edit `src/clients/<client-name>/config.ts` with their branding, pricing, and form fields.

3. Generate the portal and deploy on port 3000.

See `docs/72-hour-portal-setup.md` for the full process.

## Tech Stack

- **Frontend:** Vite 8 + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v6
- **Auth & DB:** Supabase (optional, per client)
- **Payments:** Stripe (optional, per client)

## Project Structure

```
src/
├── App.tsx              # Main router
├── main.tsx             # Entry point
├── index.css            # Global styles + Tailwind
├── pages/               # Page components
│   ├── Home.tsx         # PortalCraft landing page
│   ├── DemoHome.tsx     # Demo portal overview
│   ├── Dashboard.tsx    # Project dashboard
│   ├── IntakeForm.tsx   # Client intake form
│   ├── FileSharing.tsx  # File upload/sharing
│   └── Payments.tsx     # Payment management
├── components/          # Shared components
│   └── DemoSidebar.tsx  # Demo portal sidebar
├── templates/           # Reusable client templates
│   └── business-coach/
│       └── config.ts    # Configurable template
└── clients/             # Generated client portals
```

## GitHub

Repository: https://github.com/croftykl1-bot/Business-Server

## License

Proprietary — PortalCraft Inc.