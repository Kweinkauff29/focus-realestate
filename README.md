# Focus Group by Local Real Estate

Rebuilt multi-page website for Focus Group by Local Real Estate. The project preserves the public routes from `focus-realestate.com` and uses the CCOR Sneak IDX search widget for live property search.

## IDX search

The CCOR Full Search widget is loaded from the supplied Sneak IDX embed URL with the site key `ursula-weinkauff`. Search, community-listing and legacy IDX routes all use the shared `app/idx-search.tsx` component.

## Lead forms

The contact, buyer, and seller forms submit inquiries to the CCOR IDX Worker. The Worker stores the inquiry and handles team notifications. The GitHub Pages build serves the frontend.

## Local development

Use the included project scripts to start the preview and create a production build.

## GitHub Pages deployment

The application uses vinext static export and publishes `dist/client` through `.github/workflows/deploy-pages.yml`. The workflow reads GitHub Pages' current base path during each build, prepares the generated asset folder, and verifies local links before upload. This lets the site work at the repository Pages URL before the custom domain is connected and at `/` after `ursulaweinkauff.com` is configured in GitHub Pages settings.

`SITE_ORIGIN` controls the generated `CNAME`, canonical links, sitemap, and robots file. The default is `https://ursulaweinkauff.com`. To verify a Focus cutover build locally, set `SITE_ORIGIN=https://www.focus-realestate.com` in the environment and run `npm test`. Set the same origin in the Pages workflow and repository domain settings when the cutover is approved.
