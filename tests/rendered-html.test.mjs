import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { isLiveSiteHost } from "../app/live-site-hosts.mjs";
import { siteHostname, siteOrigin } from "../app/search-config.mjs";

const outputRoot = new URL("../dist/client/", import.meta.url);

test("exports the production home page and GitHub Pages control files", async () => {
  const [html, cname] = await Promise.all([
    readFile(new URL("index.html", outputRoot), "utf8"),
    readFile(new URL("CNAME", outputRoot), "utf8"),
    access(new URL(".nojekyll", outputRoot)),
    access(new URL("404.html", outputRoot)),
    access(new URL("assets/goldcrest-homepage.en.vtt", outputRoot)),
  ]);

  assert.match(html, /<title>Ursula Weinkauff \| Southwest Florida Real Estate/);
  assert.match(html, /id="sneak-idx-search-bar"/);
  assert.match(html, /data-site="ursulaweinkauff-com"/);
  assert.match(html, /data-widget="quick-search"/);
  assert.match(html, /data-heading="Find Your Southwest Florida Dream Home"/);
  assert.match(html, /data-redirect-url="\/quick-search"/);
  assert.match(html, /id="sneak-idx-grid"/);
  assert.match(html, /data-layout="grid"/);
  assert.match(html, /data-agent="633942, B3512909"/);
  assert.match(html, /data-pin-agents="633942, B3512909"/);
  assert.doesNotMatch(html, /data-featured="true"/);
  assert.match(html, /Browse by price/);
  assert.match(html, /aria-controls="community-prices-bonita-springs"/);
  assert.doesNotMatch(html, /&amp;nearr;/);
  assert.match(html, /More than a home/);
  assert.match(html, /Local knowledge/);
  assert.match(html, /class="nav-trigger"/);
  assert.match(html, /<track[^>]+kind="captions"[^>]+src="\/assets\/goldcrest-homepage\.en\.vtt"/);
  assert.doesNotMatch(html, /class="nav-group[^"]*"><summary>/);
  assert.doesNotMatch(html, /href="\/advanced-search"/);
  assert.equal(cname.trim(), siteHostname);
});

test("enables live services on both variants of the current and cutover domains", () => {
  for (const hostname of ["ursulaweinkauff.com", "www.ursulaweinkauff.com", "focus-realestate.com", "www.focus-realestate.com"]) {
    assert.equal(isLiveSiteHost(hostname), true, hostname);
  }
  for (const hostname of ["localhost", "kweinkauff29.github.io", "preview.focus-realestate.com", "example.com"]) {
    assert.equal(isLiveSiteHost(hostname), false, hostname);
  }
});

test("configures team-only and pinned-agent IDX feeds", async () => {
  const [teamListings, marketSearch] = await Promise.all([
    readFile(new URL("office-listings.html", outputRoot), "utf8"),
    readFile(new URL("quick-search.html", outputRoot), "utf8"),
  ]);

  assert.match(teamListings, /id="sneak-idx-team"/);
  assert.match(teamListings, /data-agent="633942,B3512909,B3233500,B3407388"/);
  assert.doesNotMatch(teamListings, /data-featured="true"/);
  assert.doesNotMatch(teamListings, /data-pin-agents=/);
  assert.match(teamListings, /Meet the team behind the listings/);
  assert.match(teamListings, /Ursula Weinkauff/);
  assert.match(teamListings, /Kristin Boyle/);
  assert.match(teamListings, /Gunnar Ketzler/);
  assert.match(teamListings, /Pat Dimitroff/);
  const teamGrid = teamListings.slice(teamListings.indexOf("team-grid"));
  assert.ok(teamGrid.indexOf("Ursula Weinkauff") < teamGrid.indexOf("Kristin Boyle"));
  assert.match(marketSearch, /id="sneak-idx-pinned"/);
  assert.match(marketSearch, /data-pin-agents="633942,B3233500,B3512909"/);
});

test("exports working luxury filters and the enhanced about page", async () => {
  const [luxury, about] = await Promise.all([
    readFile(new URL("luxury-homes-for-sale-in-naples-fl.html", outputRoot), "utf8"),
    readFile(new URL("about-us.html", outputRoot), "utf8"),
  ]);

  assert.match(luxury, /data-location="Naples"/);
  assert.match(luxury, /data-min-price="2500000"/);
  assert.doesNotMatch(luxury, /data-max-price=/);
  assert.match(about, /Local roots\. Global perspective\./);
  assert.match(about, /Since 1996/);
  assert.match(about, /One team\. Every property type\./);
});

test("exports every known route and its shared client assets", async () => {
  const files = await readdir(outputRoot, { recursive: true });
  const htmlFiles = new Set(files.filter((file) => file.endsWith(".html")).map((file) => file.replaceAll("\\", "/")));

  const legacyPaths = JSON.parse(await readFile(new URL("./fixtures/legacy-sitemap.json", import.meta.url), "utf8"));
  for (const legacyPath of legacyPaths) {
    const outputPath = legacyPath === "/" ? "index.html" : `${legacyPath.slice(1)}.html`;
    assert.ok(htmlFiles.has(outputPath), `Missing legacy sitemap route ${legacyPath}`);
  }
  await Promise.all([
    access(new URL("about-us.html", outputRoot)),
    access(new URL("contact-us.html", outputRoot)),
    access(new URL("idx/search/properties.html", outputRoot)),
    access(new URL("idx/search/homes-for-sale/any/any+_open.html", outputRoot)),
    access(
      new URL(
        "idx/listing/featured/303628758/347-Piper-Ave-Lehigh-Acres-FL-33974.html",
        outputRoot,
      ),
    ),
    access(new URL("_next/", outputRoot)),
    access(new URL("assets/focus-logo.png", outputRoot)),
    access(new URL("assets/swfl-coast-aerial-alex-perez.webp", outputRoot)),
    access(new URL("assets/naples-pier-sunset-rolando-yera.webp", outputRoot)),
  ]);
});

test("serves restored blog content, testimonials and listing destinations", async () => {
  const [blog, reviews, openHouses, openHouseAlias, listing] = await Promise.all([
    readFile(new URL("21530-strada-nuova-cir-215-estero-fl-33928-700000.html", outputRoot), "utf8"),
    readFile(new URL("testimonials-page.html", outputRoot), "utf8"),
    readFile(new URL("open-houses-page.html", outputRoot), "utf8"),
    readFile(new URL("idx/search/homes-for-sale/any/any+_open.html", outputRoot), "utf8"),
    readFile(new URL("idx/listing/featured/303740109/24970-Goldcrest-Dr-Bonita-Springs-FL-34134.html", outputRoot), "utf8"),
  ]);
  assert.match(blog, /second-floor courtyard residence/);
  assert.match(blog, /src="\/assets\/legacy\/21530-listing-photo.webp"/);
  assert.equal([...reviews.matchAll(/<blockquote>/g)].length, 17);
  assert.match(openHouses, /data-open-houses="true"/);
  assert.match(openHouseAlias, /data-search-destination="\/open-houses-page"/);
  assert.match(openHouseAlias, /content="0;url=\/open-houses-page"/);
  assert.match(listing, /ccor_listing=0e631fbda844eca0d0f6a7c24f449a0a/);
  assert.doesNotMatch([blog, reviews, openHouses, listing].join(""), /https?:[^" ]+ihouseprd/);
});

test("serves published iHOUSEweb paths with and without trailing slashes", async () => {
  const paths = [
    ["-/WebUser/register", /content="0;url=\/account\?mode=signup"/],
    ["-/Home/privacy", /Website Privacy/],
    ["-/Home/dmca", /Copyright Concerns/],
    ["idx/listing/FL-BSBOR/226043000/24970-Goldcrest-Dr-Bonita-Springs-FL-34134", /ccor_listing=0e631fbda844eca0d0f6a7c24f449a0a/],
    ["idx/listing/FL-BSBOR/226041935/724-Manhattan-St-E-Lehigh-Acres-FL-33974", /ccor_listing=387f58ffa2fb9e0261d9245207f805e1/],
    ["idx/listing/FL-BSBOR/226037759/4280-Lemongrass-Dr-Fort-Myers-FL-33916", /ccor_listing=e3fed2011ddfe2564a57029a41f6d065/],
  ];
  for (const [path, destination] of paths) {
    const [file, directoryIndex] = await Promise.all([
      readFile(new URL(`${path}.html`, outputRoot), "utf8"),
      readFile(new URL(`${path}/index.html`, outputRoot), "utf8"),
    ]);
    assert.match(file, destination);
    assert.equal(directoryIndex, file);
  }
});

test("legacy IDX searches retain supported filters in the rendered redirect", async () => {
  const html = await readFile(new URL("idx/search/homes-for-sale/any/index.html", outputRoot), "utf8");
  const script = html.match(/<script data-search-destination="([^"]+)">([\s\S]*?)<\/script>/);
  assert.ok(script, "Missing the legacy search redirect script");
  assert.match(html, /<noscript><meta http-equiv="refresh" content="0;url=\/quick-search"/i);

  let destination;
  runInNewContext(script[2], {
    document: { currentScript: { dataset: { searchDestination: script[1] } } },
    window: {
      location: {
        origin: siteOrigin,
        search: "?q=Bonita+Springs&beds=3&beds=5&min_price=500000&auth_code=legacy",
        replace: value => { destination = value; },
      },
    },
    URL,
    URLSearchParams,
  });
  assert.equal(destination, `${siteOrigin}/quick-search?q=Bonita+Springs&beds=3&min_price=500000`);
});

test("publishes matching bilingual URLs, profile data, and a crawlable sitemap", async () => {
  const [en, de, about, sitemap, robots] = await Promise.all(
    ["international-buyers.html", "de/immobilien-in-florida.html", "about-us.html", "sitemap.xml", "robots.txt"]
      .map((path) => readFile(new URL(path, outputRoot), "utf8")),
  );
  for (const html of [en, de]) {
    assert.ok(html.includes(`hrefLang="en" href="${siteOrigin}/international-buyers"`));
    assert.ok(html.includes(`hrefLang="de" href="${siteOrigin}/de/immobilien-in-florida"`));
  }
  assert.match(de, /<main[^>]+lang="de"/);
  assert.match(de, /Welche Kosten kommen zum Kaufpreis hinzu/);
  assert.match(about, /"@type":"ProfilePage"/);
  assert.match(about, /"knowsLanguage":\["en","de"\]/);
  assert.ok(sitemap.includes(`<loc>${siteOrigin}/de/immobilien-in-florida</loc>`));
  assert.doesNotMatch(sitemap, /<loc>[^<]+\/(?:account|idx\/|homes-for-sale-in-bonita-springs-fl-under-350000)/);
  assert.ok(robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`));
});

test("links seller inquiries, community comparisons, monthly data and German consultation requests", async () => {
  const [seller, german, comparison, market, sitemap] = await Promise.all([
    "sell-with-ursula.html",
    "de/immobilien-in-florida.html",
    "compare-southwest-florida-communities.html",
    "bonita-springs-estero-market-update.html",
    "sitemap.xml",
  ].map((file) => readFile(new URL(file, outputRoot), "utf8")));

  assert.match(seller, /href="#pricing-plan"/);
  assert.match(seller, /name="kind" value="valuation"/);
  assert.match(seller, /property\/ursula-weinkauff\/24970-goldcrest-drive/);
  assert.match(german, /mailto:Ursula@Focus-RealEstate\.com\?subject=Beratung/);
  assert.match(german, /Checkliste vor Ihrer Reise nach Florida/);
  assert.match(comparison, /Shadow Wood at The Brooks/);
  assert.match(comparison, /thecommonsclub\.com\/membership/);
  assert.match(market, /October 2026/);
  assert.match(market, /\$525,500/);
  assert.match(sitemap, /\/bonita-springs-estero-market-update<\/loc>/);
});
