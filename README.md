# Bhashani Pakwan Center

## Run the website

```bash
npm install
npm run dev
```

The email/password, Google, and phone OTP sign-in flows are local demo adapters. Google creates a demo account and phone OTPs are generated in the browser and shown on screen. Replace those adapter methods in `src/context/AuthContext.tsx` with a real identity provider before production use. Cart records are stored per signed-in demo user in browser storage.

## Order receiver

1. Create a Google Apps Script project and paste in `apps-script/Code.gs`.
2. Optional: set the script property `SPREADSHEET_ID` to a spreadsheet ID to store accepted orders in its `Orders` sheet.
3. Deploy as a web app, execute as the script owner, and allow access to anyone. Copy the `/exec` deployment URL into `NEXT_PUBLIC_ORDER_ENDPOINT` in `.env.local` (see `.env.local.example`), then restart Next.js.

Checkout posts the complete order to the configured receiver, then saves the demo order locally and opens WhatsApp with every item, option, total, and customer contact detail prefilled. The customer completes the send in WhatsApp.

## Checks

```bash
npm test
npx tsc --noEmit
npm run build
```
