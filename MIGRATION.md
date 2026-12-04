# Focus Group website cutover

Source website `https://www.focus-realestate.com/`. Replacement website `http://ursulaweinkauff.com/`, published by this repository to GitHub Pages. Live MLS search and inquiries use CCOR Sneak IDX on Cloudflare Workers.

## Public content

- `tests/fixtures/legacy-sitemap.json` records the 95 public sitemap paths captured on December 3, 2026. The build checks every path. Additional account, document, search and resource addresses discovered during the audit have local destinations.
- Six original blog posts, including the original Strada Nuova property photo, were restored with dates and bylines. All 17 public iHouse testimonials were migrated. Community guide text, team profiles, office contact details and original biography text are available on the replacement site.
- The 20 recovered image files are under `public/assets/legacy/`. This includes account-hosted artwork and the externally hosted team headshot. Images were optimized for web use. Live listing media is supplied by the CCOR IDX feed.
- Six current legacy listing URLs route to matched CCOR records. The older Lateen Lane URL explains the listing's absence from the current feed. The old Strada Nuova MLS URL links to the historical blog post.
- The buyer and seller index preserves 58 resource addresses, including the glossary, with links to independent consumer guidance. Republishing the stock article text requires confirmation of the license. Past sales and foreclosure pages direct visitors to Ursula for help.
- The audit found no public document download URLs. The legacy Documents route has a request form destination on the replacement. Export the file manager and document library to check for private or unlinked originals.
- Market charts still load directly from ShowingTime. The homepage has a local hero image and an external YouTube video. The old relocation video and promotional image were unavailable at their source URLs. An original copy and publishing permission are needed to restore them.
- Privacy and copyright addresses now use site-specific explanations and route inquiries to Focus Group.

## Before ending the old service

1. Export contacts, leads, inquiries, user accounts, saved searches, favorites, subscriptions and documents from iHouseweb. Keep personal data outside this public repository. Confirm each export opens and reconcile totals with the dashboard.
2. Confirm the legacy domain's registrar, DNS zone and mailbox relationship with iHouseweb. On December 3 its authoritative nameservers were on `cisdata.com` and `cisdata.net`. Mail exchanged through `ppe-hosted.com`. Preserve MX and all mail-related records, including SPF, DKIM and DMARC, as part of the DNS cutover. Confirm whether mailbox service continues after web hosting ends.
3. Verify HTTPS on the replacement and on both legacy domain variants before redirecting traffic. Preserve paths and query parameters when redirecting. Check inbound and outbound email and test the lead form and buyer sign-in after DNS propagation.
4. Confirm coverage for private exports, old downloads, historical MLS content and external video before the old service is removed.
