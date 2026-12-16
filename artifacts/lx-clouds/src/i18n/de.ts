import type { Dict } from "./en";

export const de: Dict = {
  meta: {
    homeTitle: "Leonit Xhini — Unabhängiger Entwickler für digitale Produkte",
    homeDescription:
      "Ich gestalte und entwickle Websites, mobile Apps, KI-Produkte und individuelle Software für kleine Unternehmen und Firmen, die ihre Abläufe digitalisieren – vom ersten Konzept bis zum fertigen Produkt.",
    notFoundTitle: "Seite nicht gefunden — Leonit Xhini",
    notFoundDescription: "Diese Seite existiert nicht.",
  },

  common: {
    role: "Unabhängiger Entwickler für digitale Produkte",
    skip: "Zum Inhalt springen",
    close: "Schließen",
  },

  nav: {
    main: "Hauptnavigation",
    designs: "Designs",
    services: "Leistungen",
    about: "Über mich",
    contact: "Kontakt",
    email: "E-Mail",
    viewDesigns: "Designs ansehen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    menu: "Menü",
    emailMe: "E-Mail schreiben",
    language: "Sprache",
  },

  hero: {
    eyebrow: "Unabhängiger Entwickler für digitale Produkte",
    title1: "Digitale Produkte,",
    title2: "die herausstechen.",
    sub: "Websites, Anwendungen und skalierbare digitale Produkte – gestaltet und entwickelt vom ersten Konzept bis zum fertigen Erlebnis.",
    talk: "Projekt besprechen",
    viewDesigns: "Beispiel-Designs ansehen",
    cardsLabel: "Was ich mache",
    more: "Details anzeigen",
    less: "Details ausblenden",
    cards: [
      {
        title: "Von der Idee",
        body: "Aus Ideen werden echte Produkte.",
        more: ["Konzept und Produktumfang", "Klickbarer Prototyp", "Klarer Weg bis zum Launch"],
      },
      {
        title: "Entwicklung",
        body: "Modern, skalierbar und zuverlässig.",
        more: ["React, Next.js, TypeScript", "APIs, Datenbanken, Cloud", "iOS- und Android-Apps"],
      },
      {
        title: "Design",
        body: "Klar, modern und auf Conversion ausgelegt.",
        more: ["UI- und UX-Design", "Marke und Designsystem", "Von Anfang an responsiv"],
      },
      {
        title: "Echte Wirkung",
        body: "Produkte, die wirklich genutzt werden.",
        more: ["Gebaut für echte Kunden", "Gut auffindbar bei Google", "Betreuung nach dem Start"],
      },
    ],
    pillars: [
      { title: "Design", body: "Modern & klar" },
      { title: "Entwicklung", body: "Skalierbar & stabil" },
      { title: "Umsetzung", body: "Echte Produkte" },
      { title: "Wachstum", body: "Von der Idee zum Launch" },
    ],
    available: "Verfügbar für Freelance-Aufträge, Kundenprojekte und Produkt-Kooperationen",
    together: "Gemeinsam starten",
    scroll: "Zu den Beispiel-Designs scrollen",
  },

  designs: {
    eyebrow: "Das bauen wir",
    title: "Für jede Branche das passende Design.",
    text: "Acht Beispiel-Websites zeigen die Richtung – von der Autovermietung bis zur Zahnarztpraxis. Jede ist eine funktionierende Seite mit eigenem Auftritt, kein Bild. Texte, Fotos und Farben werden danach auf Ihr Unternehmen zugeschnitten.",
    open: "Live-Demo öffnen",
    request: "So ein Design anfragen",
    note: "Beispiel-Designs, keine Kundenprojekte.",
    pick: "Branche wählen",
    desktop: "Desktop-Ansicht",
    phone: "Handy-Ansicht",
    items: {
      rental: { name: "Autovermietung", style: "Dunkel und kantig, mit Buchungsleiste und Flotte." },
      restaurant: { name: "Restaurant", style: "Warm und editorial, mit Speisekarte und Reservierung." },
      craft: { name: "Handwerk", style: "Kräftig und klar, mit Vorher-Nachher und Angebotsformular." },
      beauty: { name: "Friseur & Beauty", style: "Weich und luxuriös, mit Preisliste und Terminbuchung." },
      clinic: { name: "Praxis", style: "Hell und ruhig, mit Online-Terminauswahl." },
      realestate: { name: "Immobilien", style: "Architektonisch, mit Objektsuche und Wertermittlung." },
      shop: { name: "Shop", style: "Farbig und verspielt, mit Produkten und Warenkorb." },
      service: { name: "Beratung & Dienstleistung", style: "Hell und gläsern, mit Paketen und Ablauf." },
    },
  },

  process: {
    title: "Von der Idee zum Launch – schnell.",
    sub: "Ich verbinde Design, Entwicklung und Produktdenken, damit aus Ideen echte, funktionierende Produkte werden.",
    stages: [
      {
        title: "Design",
        body: "Die Idee verstehen, Konzepte skizzieren und ein klares, modernes Erlebnis gestalten.",
        chips: ["Konzept", "Wireframes", "UI-Design"],
      },
      {
        title: "Entwicklung",
        body: "Umsetzung mit modernen Technologien – mit Fokus auf Performance und Skalierbarkeit.",
        chips: ["Frontend", "Backend", "Schnittstellen"],
      },
      {
        title: "Feinschliff",
        body: "Testen, verbessern und jedes Detail polieren, bis es sich richtig anfühlt.",
        chips: ["Responsiv", "Performance", "Barrierefreiheit"],
      },
      {
        title: "Launch",
        body: "Live gehen und mit echtem Feedback weiter verbessern.",
        chips: ["Deployment", "Monitoring", "Weiterentwicklung"],
      },
    ],
    checklist: ["Idee", "Design", "Entwicklung", "Launch"],
    note: ["Echte Produkte.", "Echte Ergebnisse."],
    statLabel: "Starttag",
    statBody: "Website, App und Verwaltung – sofort nutzbar.",
    statValue: "Online",
    statFoot: "Domain · SSL · Backups",
    launch: ["Domain verbunden", "SSL aktiv", "Bei Google eingetragen", "Backups laufen"],
    hint: "Weiterscrollen",
    step: (n: number, total: number) => `Schritt ${n} von ${total}`,
  },

  services: {
    title: "Wobei ich helfen kann.",
    sub: "Begleitung von der Idee bis zum Launch – und darüber hinaus.",
    includes: "Enthält",
    items: [
      {
        title: "Webdesign & Entwicklung",
        body: "Moderne, responsive Websites, die gut aussehen, schnell laden und Anfragen bringen.",
        points: ["Unternehmens- und Produktwebsites", "Landingpages", "SEO und Performance", "Inhalte selbst pflegbar"],
      },
      {
        title: "Mobile Apps",
        body: "Apps für iPhone und Android, gestaltet und entwickelt passend zum Webprodukt.",
        points: ["App-Design", "Native Entwicklung", "Veröffentlichung im App Store", "Ein Backend für Web und App"],
      },
      {
        title: "KI & Automatisierung",
        body: "KI-Funktionen und automatisierte Abläufe, die wiederkehrende Arbeit übernehmen.",
        points: ["KI-Assistenten und Chat", "Inhalte und Medien generieren", "Abläufe automatisieren", "LLM-Integrationen"],
      },
      {
        title: "Individuelle Software / SaaS",
        body: "Webanwendungen und SaaS-Plattformen – vom Datenmodell bis zur Abrechnung.",
        points: ["Dashboards und interne Tools", "Konten, Rollen und Teams", "Abos und Zahlungen", "APIs und Integrationen"],
      },
      {
        title: "Komplettservice",
        body: "Ein Ansprechpartner vom ersten Konzept bis zum Launch – und für alles danach.",
        points: ["Strategie und Konzept", "Design und Entwicklung", "Hosting und Deployment", "Wartung und Wachstum"],
      },
    ],
  },

  clients: {
    eyebrow: "Für wen ich arbeite",
    title: "Für Unternehmen, die vorankommen wollen.",
    items: [
      {
        title: "Kleine und neue Unternehmen",
        body: "Sie brauchen einen professionellen Auftritt und ein Produkt, das vom ersten Tag an funktioniert – ohne ein ganzes Team einzustellen.",
        points: ["Website oder erstes Produkt, bereit zum Start", "Ein Ansprechpartner, klarer Umfang", "Ausbaufähig nach dem Launch"],
      },
      {
        title: "Unternehmen, die ihre Systeme digitalisieren",
        body: "Sie arbeiten mit Tabellen, Papier oder Tools, die nicht mehr passen. Ich mache aus diesen Abläufen Software, die Ihr Team wirklich nutzt.",
        points: ["Analyse der bestehenden Abläufe", "Individuelle Software und Dashboards", "Automatisierung und KI, wo sie hilft"],
      },
    ],
    cta: "Projekt starten",
  },

  about: {
    statement:
      "Unabhängig aus Überzeugung. Von Anfang bis Ende aus einer Hand. Ich baue eigene Produkte und setze Kundenprojekte um – mit direkter Kommunikation, voller Verantwortung und einem Ansprechpartner vom Konzept bis zum Deployment.",
    title: ["Eigene Produkte", "und Kundenprojekte."],
    body: "Ich arbeite an eigenen Produkten und an Kundenprojekten und verbinde starkes UI, saubere technische Umsetzung und Produktdenken zu digitalen Erlebnissen, die etwas bewirken.",
    tiles: ["Beispiel-Designs", "Produktarbeit von A bis Z", "Design + Entwicklung"],
    languages: "Ich arbeite auf Deutsch, Englisch und Albanisch.",
  },

  cta: {
    title: "Bauen wir etwas, das heraussticht.",
    sub: "Sie haben ein Projekt im Kopf oder möchten einfach Hallo sagen? Ich bin immer offen für Neues.",
    email: "E-Mail schreiben",
    designs: "Beispiel-Designs ansehen",
    marquee: ["Webdesign", "Mobile Apps", "KI & Automatisierung", "Individuelle Software", "SaaS", "Komplettservice"],
  },

  footer: {
    explore: "Entdecken",
    contact: "Kontakt",
    start: "Gespräch beginnen",
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Sprechen wir über Ihr Projekt.",
    sub: "Schreiben Sie mir, was Sie vorhaben. Die Nachricht landet direkt in meinem Postfach.",
    name: "Name",
    namePlaceholder: "Ihr Name",
    email: "E-Mail",
    emailPlaceholder: "sie@firma.de",
    message: "Was möchten Sie umsetzen?",
    messagePlaceholder: "Ein paar Zeilen zum Projekt, zum Zeitrahmen und dazu, wobei Sie Unterstützung brauchen.",
    send: "Nachricht senden",
    sending: "Wird gesendet …",
    sentTitle: "Nachricht gesendet.",
    sentBody: "Vielen Dank – ich melde mich per E-Mail.",
    error: "Das hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an",
    subject: "Projektanfrage",
  },

  notFound: {
    title: "Diese Seite gibt es nicht.",
    body: "Der Link ist vielleicht veraltet oder die Adresse hat einen Tippfehler.",
    back: "Zurück zur Startseite",
  },
};
