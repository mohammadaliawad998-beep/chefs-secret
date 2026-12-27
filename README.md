# Chef's Secret — V4 (Recreated)

A reconstructed React + TypeScript + Vite storefront inspired by the feature list from the earlier project. This is a fresh recreation, not the recovered original source archive.

## Included
- Responsive bilingual English/Arabic storefront toggle
- Sauce collection with category filters and product cards
- Add-to-bag, quantity controls, cart subtotal
- WhatsApp order handoff (opens WhatsApp with a pre-filled message)
- Flavor quiz with suggested sauce
- Brand story, meal-pairing, gift bundle, and wholesale sections
- Mobile navigation and responsive layouts

## Run locally
1. Install Node.js 20+ (Node 22 recommended).
2. Extract this ZIP.
3. Open the project folder in VS Code.
4. In the terminal run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Customize before publishing
- Replace the sample products, descriptions, sizes, and prices in `src/App.tsx`.
- Set your official WhatsApp number in the `checkout` function in `src/App.tsx`. Use international digits only, without `+`, spaces, or dashes, e.g. `961XXXXXXXX`.
- Replace the Instagram URL and add your real contact/social links.
- Product visuals are currently stylized emoji/illustration placeholders; replace them with real product photography before launch.
- Confirm delivery, payment, privacy, and food-label information before accepting real orders.

## Build for production
```bash
npm run build
npm run preview
```
