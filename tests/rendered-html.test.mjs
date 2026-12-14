import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../dist/client/", import.meta.url);

test("exports the production home page and GitHub Pages control files", async () => {
  const [html, cname] = await Promise.all([
    readFile(new URL("index.html", outputRoot), "utf8"),
    readFile(new URL("CNAME", outputRoot), "utf8"),
    access(new URL(".nojekyll", outputRoot)),
    access(new URL("404.html", outputRoot)),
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
  assert.doesNotMatch(html, /class="nav-group[^"]*"><summary>/);
  assert.doesNotMatch(html, /href="\/advanced-search"/);
  assert.equal(cname.trim(), "ursulaweinkauff.com");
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
  assert.match(openHouseAlias, /content="0;url=\/open-houses-page"/);
  assert.match(listing, /ccor_listing=0e631fbda844eca0d0f6a7c24f449a0a/);
  assert.doesNotMatch([blog, reviews, openHouses, listing].join(""), /https?:[^" ]+ihouseprd/);
});

test("publishes matching bilingual URLs, profile data, and a crawlable sitemap", async () => {
  const [en, de, about, sitemap, robots] = await Promise.all(
    ["international-buyers.html", "de/immobilien-in-florida.html", "about-us.html", "sitemap.xml", "robots.txt"]
      .map((path) => readFile(new URL(path, outputRoot), "utf8")),
  );
  for (const html of [en, de]) {
    assert.match(html, /hrefLang="en" href="https?:\/\/ursulaweinkauff\.com\/international-buyers"/);
    assert.match(html, /hrefLang="de" href="https?:\/\/ursulaweinkauff\.com\/de\/immobilien-in-florida"/);
  }
  assert.match(de, /<main[^>]+lang="de"/);
  assert.match(de, /Welche Kosten kommen zum Kaufpreis hinzu/);
  assert.match(about, /"@type":"ProfilePage"/);
  assert.match(about, /"knowsLanguage":\["en","de"\]/);
  assert.match(sitemap, /<loc>https?:\/\/ursulaweinkauff\.com\/de\/immobilien-in-florida<\/loc>/);
  assert.doesNotMatch(sitemap, /<loc>[^<]+\/(?:account|idx\/|homes-for-sale-in-bonita-springs-fl-under-350000)/);
  assert.match(robots, /Sitemap: https?:\/\/ursulaweinkauff\.com\/sitemap\.xml/);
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
