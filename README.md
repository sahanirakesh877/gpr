# GPR Accountants website

Frontend redesign for GPR Accountants built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React, Lucide, React Hook Form and Zod. Reference-based business content and details are centralized in `src/content/site.ts`; the research record and conflicts are in [SOURCE_AUDIT.md](./SOURCE_AUDIT.md).

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Pages

Home, About, Services, seven service details, Clients, Contact, Appointment and Tax Form. The appointment form is an enquiry request and has no scheduling integration. Contact and appointment forms validate in the browser only and never transmit or persist data. The Tax Form is for visual review only; do not enter real identity, tax or bank details.

## Before production

- Confirm the source phone numbers by location and About-page statistics against the homepage figures.
- Confirm what GPR means by Financial Reporting and whether NDIS Plan Management is currently offered.
- Confirm GPR’s company secretarial scope beyond the source homepage copy.
- Replace or approve the generated illustrative image and confirm usage rights for all final photography.
- Configure secure server-side form handling and data retention before collecting contact or tax information. The current UI intentionally has no backend.
- Confirm production canonical domain, privacy/legal pages and social profiles.
- Confirm font loading and image usage rights with the business owner.
