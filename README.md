# Vicky Singh Financial Services

This is a standalone Indian financial marketplace demonstration built with React, TypeScript and Vite. It uses 69 fictional listings and three sample credit profiles. All transactions are simulated. Provider names and marks identify comparison examples and imply no business relationship. No server, API key or customer information is required.

## Present the demo

Open Vicky-Singh-Marketplace.html in Chrome, Safari or Edge. The CSS, code, pictures, font and provider marks are included. Hash-based links let a presenter navigate with Back and Forward without a server. Local bookmarks, selected filters for loan amounts, comparisons and enquiries may persist on the device. Storage is optional. Use My account → Profile → Reset demo to clear the demonstration.

1. Choose Check score for free. Switch from Aarav to Nisha to see the credit report and recommendations change. Explore the preference dropdown.
2. Open Credit Cards → Cashback cards. Sort by cashback and select two cards. Choose Compare now and Show differences only. Save the comparison.
3. Open an offer, choose Preview application and review the fictional profile. View the resulting local enquiry in My account.
4. Try Personal Loan or Home Loan and change the amount and term. Open the EMI calculator to change the rate. Try the insurance menu and filter plans by insurer.

## Run from source

Use Node.js 22.13 or newer and npm. From the project directory run the following commands.

    npm ci
    npm run dev

Use npm test to run the catalogue and calculation checks. Use npm run build for the type check and static site, npm run preview to serve the dist folder, or npm run offline to regenerate the self-contained HTML file. The dist directory is ready to serve at the root of a static host. The routes script generates conventional links including /credit-score, /personal-loans, /credit-cards and /insurance/health. These open corresponding views in the single-page app.

For responsive checks, open /review.html?all on the development server. The page renders 17 sample views at ten widths and checks content and overflow. /review.html?details&w=390,1280 checks all detail pages. These tests can change local demo selections, so use an isolated browser session. The review page is excluded from the deployment.

## Code map

- src/catalog.ts contains provider labels, fictional data, comparison fields, EMI and matching rules.
- src/main.tsx manages navigation, search, dialog flows and browser-local state. src/common.tsx contains shared controls.
- src/home.tsx provides the homepage, report and directories. src/market.tsx provides listings, filters, product pages and comparisons.
- src/tools.tsx contains the 14 calculators. src/support.tsx contains the account, enquiry, guides, FAQ and information pages.
- src/style.css and public hold styling and offline-ready assets. See BRANDS.md for attribution and NOTICES.txt for software notices.

The credit history is illustrative and fixed for each profile. Changing a preference filters cards by topic and sample income. The personal loan match uses a ₹5 lakh example for 36 months and a sample 45% debt-service budget. The health example uses the lowest sample premium. These rules do not represent lender approvals, underwriting or advice. The eligibility figure, product catalogue, fees, exclusions and insurance calculations are examples. The loan and plan preference forms demonstrate profile review without changing provider pricing. Contact forms discard message content. A local record retains only the chosen service or product and request type.

Reference material includes the [Paisabazaar product directory](https://www.paisabazaar.com/) and [CIBIL report overview](https://www.cibil.com/freecibilscore). The demo uses locally packaged assets and makes no runtime requests to these sites or Brandfetch.
