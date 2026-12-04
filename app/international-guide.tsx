import { PageShell } from "./components";
import { pageMetadata } from "./search-metadata";
import { internationalBuyerPaths } from "./search-config.mjs";
import { sitePath } from "./site-path";

const germanGuide = "https://www.floridarealtors.org/sites/default/files/2019-06/BuyingFloridaFlyer_German.pdf";

const copy = {
  en: {
    title: "German-speaking real estate guidance in Southwest Florida",
    description: "Ursula Weinkauff helps international buyers explore homes and condos in Bonita Springs, Estero and Naples, with guidance in English and German.",
    intro: "Ursula Weinkauff has worked in Southwest Florida real estate since 1996. A German-American broker associate with Focus Group by Local Real Estate, she helps buyers and sellers through the process in German and English.",
    heading: "Buying a home in Florida from abroad",
    alternate: "Auf Deutsch lesen",
    contact: "Talk with Ursula",
    questions: [
      ["Can I start a home search from abroad?", "Yes. Start with a call to discuss your budget, travel dates and how you plan to use the property. Ursula can help narrow the search and arrange tours. If you plan to finance, speak with a lender familiar with international buyers before making an offer."],
      ["What should I check before buying a condo or a home in an association?", "Ask about association fees, reserves, recent or planned assessments, insurance coverage and rental rules. Request the documents for the specific property, since rules can differ within the same community."],
      ["What should I budget for beyond the purchase price?", "Build a budget for closing, property insurance, association fees, taxes and ongoing maintenance. If you will move money internationally, ask your lender and closing agent about timing and how to verify wire instructions."],
      ["How do I prepare for closing if I live overseas?", "Ask the closing agent early about identification, signatures and whether you’ll need to be present. Ursula can coordinate with the local professionals involved. Consult a qualified attorney or tax adviser for questions specific to your situation."],
    ],
    communities: "Explore homes by area",
    source: "Read the Florida Realtors® buyer guide in German (PDF)",
  },
  de: {
    title: "Deutschsprachige Immobilienmaklerin in Südwestflorida",
    description: "Ursula Weinkauff begleitet Sie auf Deutsch beim Immobilienkauf und -verkauf in Bonita Springs, Estero und Naples.",
    intro: "Ursula Weinkauff ist deutsch-amerikanische Immobilienmaklerin und seit 1996 in Südwestflorida tätig. Mit der Focus Group by Local Real Estate begleitet sie Käufer und Verkäufer auf Deutsch und Englisch.",
    heading: "Ein Haus oder eine Wohnung in Florida vom Ausland aus kaufen",
    alternate: "Read in English",
    contact: "Mit Ursula sprechen",
    questions: [
      ["Kann ich die Immobiliensuche vom Ausland aus beginnen?", "Ja. Im ersten Gespräch klären wir Ihr Budget, Ihre Reisepläne und wie Sie die Immobilie nutzen möchten. Ursula hilft bei der Vorauswahl und organisiert Besichtigungen. Wenn Sie eine Finanzierung planen, sprechen Sie vor dem ersten Kaufangebot mit einem Kreditgeber, der Erfahrung mit internationalen Käufern hat."],
      ["Was sollte ich bei einer Eigentumswohnung oder in einer Wohnanlage prüfen?", "Fragen Sie nach laufenden Beiträgen, Rücklagen, geplanten Sonderumlagen, dem Versicherungsschutz und den Vermietungsregeln. Lassen Sie sich die Unterlagen für das konkrete Objekt geben. Die Regeln können sich selbst innerhalb einer Anlage unterscheiden."],
      ["Welche Kosten kommen zum Kaufpreis hinzu?", "Planen Sie Kosten für den Kaufabschluss, die Versicherung, Beiträge der Eigentümergemeinschaft, Steuern und die laufende Instandhaltung ein. Wenn Geld aus dem Ausland überwiesen wird, klären Sie frühzeitig den Zeitplan und wie Sie die Zahlungsanweisungen sicher überprüfen können."],
      ["Wie bereite ich den Kaufabschluss vor, wenn ich im Ausland lebe?", "Klären Sie frühzeitig mit der Abwicklungsstelle, welche Ausweise und Unterschriften nötig sind und ob Sie persönlich anwesend sein müssen. Ursula kann die Beteiligten vor Ort koordinieren. Für individuelle Rechts- und Steuerfragen wenden Sie sich bitte an entsprechend qualifizierte Berater."],
    ],
    communities: "Immobilien nach Ort suchen",
    source: "Deutschsprachiger Kaufratgeber von Florida Realtors® (PDF)",
  },
};

export function internationalMetadata(language: "en" | "de") {
  const guide = copy[language];
  return pageMetadata(internationalBuyerPaths[language], `${guide.title} | Ursula Weinkauff`, guide.description, language);
}

export function InternationalGuide({ language }: { language: "en" | "de" }) {
  const guide = copy[language];
  const alternate = language === "en" ? "de" : "en";
  return <PageShell title={guide.title} language={language}>
    <a className="text-link" lang={alternate} hrefLang={alternate} href={sitePath(internationalBuyerPaths[alternate])}>{guide.alternate}</a>
    <p className="lead">{guide.intro}</p>
    <a className="button dark" href="tel:+12392972777">{guide.contact} · 239-297-2777</a>
    <section className="guide-answers">
      <h2>{guide.heading}</h2>
      {guide.questions.map(([question, answer]) => <section key={question}><h3>{question}</h3><p>{answer}</p></section>)}
      <p><a className="text-link" href={germanGuide}>{guide.source}</a></p>
    </section>
    <section className="guide-answers">
      <h2>{guide.communities}</h2>
      <ul className="guide-links">
        <li><a href={sitePath("/homes-for-sale-in-bonita-springs-fl")}>Bonita Springs</a></li>
        <li><a href={sitePath("/homes-for-sale-in-estero-fl")}>Estero</a></li>
        <li><a href={sitePath("/homes-for-sale-in-naples-fl")}>Naples</a></li>
        <li><a href={sitePath("/pelican-landing-area-info")}>Pelican Landing</a></li>
      </ul>
    </section>
  </PageShell>;
}
