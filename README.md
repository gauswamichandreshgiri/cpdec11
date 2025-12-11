# Banking React App (TypeScript + Vite)

This is a small demo banking application built with React + TypeScript. It demonstrates:

- Customer management (create customers)
- Accounts per customer (Savings / Current)
- Transactions per account (Credit / Debit)
- Simple in-browser persistence using localStorage
- Relationships: Customer -> Accounts -> Transactions

Quick start:

1. Install dependencies
   - npm: `npm install`
   - yarn: `yarn`

2. Start dev server
   - npm: `npm run dev`
   - yarn: `yarn dev`

3. Open the app at the URL shown by Vite (usually http://localhost:5173)

Notes / Next steps:
- Add validation business rules (overdraft prevention, min balances)
- Add edit/delete operations and confirmations
- Add backend API for multi-user persistence and authentication
- Improve UI/UX with design system or component library

This scaffold is intentionally small so you can quickly extend it into a full-featured banking project.
