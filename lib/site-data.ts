export type Service = {
  slug: string;
  shortTitle: string;
  title: string;
  code: string;
  color: "purple" | "teal" | "orange" | "coral" | "mint";
  summary: string;
  intro: string;
  bullets: string[];
  audience: string;
  costNote: string;
  related: string[];
};

export const services: Service[] = [
  {
    slug: "grundpflege-sgb-xi",
    shortTitle: "Grundpflege",
    title: "Grundpflege nach SGB XI",
    code: "SGB XI",
    color: "purple",
    summary: "Persönliche Unterstützung bei den Aufgaben des täglichen Lebens.",
    intro:
      "Wir unterstützen Sie bei grundlegenden Tätigkeiten des Alltags – respektvoll, verlässlich und so, dass vorhandene Fähigkeiten erhalten bleiben.",
    bullets: [
      "Unterstützung bei Körperpflege und Hygiene",
      "Hilfe beim An- und Auskleiden",
      "Unterstützung bei Mobilität und Bewegung",
      "Hilfe beim Essen und Trinken",
    ],
    audience:
      "Für Menschen, die im Alltag regelmäßig persönliche Unterstützung benötigen und weiterhin in ihrem vertrauten Zuhause leben möchten.",
    costNote:
      "Umfang und Finanzierung richten sich nach dem individuellen Bedarf und den Voraussetzungen der Pflegeversicherung.",
    related: ["behandlungspflege-sgb-v", "hauswirtschaftliche-unterstuetzung"],
  },
  {
    slug: "behandlungspflege-sgb-v",
    shortTitle: "Behandlungspflege",
    title: "Behandlungspflege nach SGB V",
    code: "SGB V",
    color: "teal",
    summary: "Ärztlich verordnete Maßnahmen sicher zu Hause erhalten.",
    intro:
      "Medizinisch notwendige Maßnahmen führen unsere Pflegefachkräfte nach ärztlicher Verordnung in Ihrem häuslichen Umfeld durch.",
    bullets: [
      "Medikamentengabe",
      "Verbandswechsel und Wundversorgung",
      "Blutdruck- und Blutzuckerkontrolle",
      "Injektionen und Kompressionsversorgung",
    ],
    audience:
      "Für Menschen, die eine ärztlich verordnete medizinische Versorgung zu Hause benötigen.",
    costNote:
      "Konkrete Leistungen setzen eine ärztliche Verordnung und gegebenenfalls die Genehmigung der Krankenkasse voraus.",
    related: ["grundpflege-sgb-xi", "pflegeberatung-37-3-sgb-xi"],
  },
  {
    slug: "hauswirtschaftliche-unterstuetzung",
    shortTitle: "Hauswirtschaft",
    title: "Hauswirtschaftliche Unterstützung",
    code: "ALLTAG",
    color: "orange",
    summary: "Entlastung im Haushalt für mehr Sicherheit und Lebensqualität.",
    intro:
      "Wir übernehmen vereinbarte Aufgaben im Haushalt und schaffen damit spürbare Entlastung im vertrauten Zuhause.",
    bullets: [
      "Unterstützung beim Einkaufen",
      "Zubereitung einfacher Mahlzeiten",
      "Reinigung regelmäßig genutzter Wohnbereiche",
      "Wäschepflege und Alltagsorganisation",
    ],
    audience:
      "Für Menschen, denen Haushaltsaufgaben schwerfallen, und für Angehörige, die verlässliche Entlastung suchen.",
    costNote:
      "Welche Tätigkeiten möglich sind und ob Kosten übernommen werden, klären wir gemeinsam in der persönlichen Beratung.",
    related: ["betreuung-alltagsbegleitung", "entlastungsleistungen-45b-sgb-xi"],
  },
  {
    slug: "betreuung-alltagsbegleitung",
    shortTitle: "Betreuung & Alltagsbegleitung",
    title: "Betreuung und Alltagsbegleitung",
    code: "ZEIT",
    color: "coral",
    summary: "Persönliche Begleitung, Gespräche und Struktur im Alltag.",
    intro:
      "Gemeinsame Zeit, Gespräche und vertraute Beschäftigungen bringen Nähe, Orientierung und Abwechslung in den Alltag.",
    bullets: [
      "Gespräche und gemeinsame Beschäftigung",
      "Begleitung bei Spaziergängen",
      "Unterstützung bei Terminen und Erledigungen",
      "Tagesstruktur nach persönlichen Interessen",
    ],
    audience:
      "Für ältere Menschen, die sich Gesellschaft, Orientierung oder Begleitung bei Aktivitäten wünschen.",
    costNote:
      "Wir beraten Sie dazu, welche Betreuung zu Ihrer Situation passt und welche Finanzierungsmöglichkeiten bestehen.",
    related: [
      "entlastungsleistungen-45b-sgb-xi",
      "hauswirtschaftliche-unterstuetzung",
    ],
  },
  {
    slug: "verhinderungspflege-39-sgb-xi",
    shortTitle: "Verhinderungspflege",
    title: "Verhinderungspflege nach § 39 SGB XI",
    code: "§ 39",
    color: "purple",
    summary: "Verlässliche Ersatzpflege, wenn Angehörige verhindert sind.",
    intro:
      "Wenn eine private Pflegeperson ausfällt oder eine Pause braucht, sichern wir die vereinbarte Versorgung stunden- oder tageweise.",
    bullets: [
      "Vertretung bei Urlaub oder Krankheit",
      "Entlastung bei wichtigen Terminen",
      "Stundenweise Auszeiten ermöglichen",
      "Versorgung nach vertrauten Abläufen",
    ],
    audience:
      "Für Pflegebedürftige und Angehörige, die eine zeitlich begrenzte und verlässliche Vertretung benötigen.",
    costNote:
      "Voraussetzungen, Dauer und Erstattungsumfang müssen individuell mit der Pflegekasse geklärt werden.",
    related: ["betreuung-alltagsbegleitung", "pflegeberatung-37-3-sgb-xi"],
  },
  {
    slug: "pflegeberatung-37-3-sgb-xi",
    shortTitle: "Pflegeberatung",
    title: "Pflegeberatung nach § 37 Abs. 3 SGB XI",
    code: "§ 37.3",
    color: "teal",
    summary: "Praktische Orientierung für eine sichere häusliche Versorgung.",
    intro:
      "Der Beratungseinsatz hilft Pflegebedürftigen und Angehörigen, die Versorgung zu Hause sicher zu gestalten und Fragen frühzeitig zu klären.",
    bullets: [
      "Einschätzung der häuslichen Pflegesituation",
      "Praktische Hinweise für den Pflegealltag",
      "Beratung zu Hilfen und Entlastung",
      "Erforderliche Dokumentation des Einsatzes",
    ],
    audience:
      "Für Pflegebedürftige und Angehörige, die Pflegegeld beziehen oder Orientierung zur häuslichen Pflege wünschen.",
    costNote:
      "Fristen und Voraussetzungen hängen von der individuellen Situation ab. Wir erklären Ihnen den passenden Ablauf.",
    related: ["grundpflege-sgb-xi", "entlastungsleistungen-45b-sgb-xi"],
  },
  {
    slug: "entlastungsleistungen-45b-sgb-xi",
    shortTitle: "Entlastungsleistungen",
    title: "Entlastungsleistungen nach § 45b SGB XI",
    code: "§ 45b",
    color: "mint",
    summary: "Anerkannte Hilfen für Pflegebedürftige und ihre Angehörigen.",
    intro:
      "Gezielte Unterstützungsangebote können den Alltag erleichtern, Selbstständigkeit fördern und pflegende Angehörige entlasten.",
    bullets: [
      "Alltagsbegleitung",
      "Unterstützung im Haushalt",
      "Betreuung und Aktivierung",
      "Entlastung pflegender Angehöriger",
    ],
    audience:
      "Für Menschen mit anerkanntem Pflegegrad, die qualitätsgesicherte Unterstützung im Alltag nutzen möchten.",
    costNote:
      "Anspruch und Erstattungsfähigkeit werden individuell geprüft. Wir unterstützen Sie bei der Orientierung.",
    related: ["betreuung-alltagsbegleitung", "hauswirtschaftliche-unterstuetzung"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
