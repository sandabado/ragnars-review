# Ghost production handoff

The local Vinext site is the approved editorial design and interaction reference.
Production remains intentionally disconnected from external accounts.

Before launch:

1. Provision Ghost Pro and enable administrator 2FA.
2. Install or port the approved visual system into a custom Ghost theme.
3. Import `ghost/routes.yaml`, then create the five primary column tags and named authors.
4. Connect Ghost membership to verified Stripe test products before live prices.
5. Test free signup, welcome mail, paid checkout, cancellation, webhook signatures, and account deletion.
6. Provision Plausible without advertising or cross-site identifiers.
7. Verify DNSSEC, SSL, SPF, DKIM, DMARC, publication mailboxes, and the privacy contact.

Do not replace the placeholder product identifiers in the specification with live
Stripe IDs until the Stripe account returns those exact values. Do not present
local preview submissions as stored Ghost members.
