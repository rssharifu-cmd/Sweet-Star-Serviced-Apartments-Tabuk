# Management Approval Checklist — Sweet Star Serviced Apartments

Before publishing this website concept to a live public domain, Sweet Star management should review and confirm the following items:

1. **Official English Brand Name**
   - Confirm preference among:
     - `Sweet Star Serviced Apartments` (online platforms)
     - `Suite Star For Serviced Apartments` (exterior building signage)
     - `Sweet Star Hotel Apartments` (alternative listing)
   - Update `activeDisplayNameKey` in `src/data/property.ts`.

2. **Official Logo File**
   - Currently using a minimal typographic wordmark (`src/components/BrandWordmark.tsx`).
   - Supply an authorized official vector/PNG logo if available and set `customLogoPath` in `src/data/property.ts`.

3. **Room Specifications & Marketing Titles**
   - Confirm exact square footage (`m²`) for the **Deluxe Apartment** (`src/data/apartments.ts`).
   - Confirm whether to display `Basic King Room` or the full platform name `Basic Double or Twin Room, 1 King Bed`.
   - Confirm which units include a washing machine and kitchenette.

4. **Rates, Policies & Corporate Terms**
   - Approve whether public starting rates, check-in/check-out policies, cancellation rules, or corporate/monthly discounts should be displayed.

5. **Contact & WhatsApp Integration**
   - Confirm `+966 55 345 7776` as the official WhatsApp booking inquiry number.
   - Provide an official property email address if email inquiries are desired.
   - Set `previewMode: false` in `src/data/property.ts` once approved.

6. **Live Guest Ratings Verification**
   - Verify current Booking.com and Google Maps review scores and counts before public display, or toggle `showNumericRatingsPublicly` in `src/data/property.ts`.

7. **Search Indexing & Domain Launch**
   - Remove `<meta name="robots" content="noindex, nofollow" />` from `index.html`.
   - Update `public/robots.txt` and `public/sitemap.xml` with the final production domain.
