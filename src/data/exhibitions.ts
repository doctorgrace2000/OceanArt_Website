export interface Exhibition {
  /** Año; `null` cuando no se conoce */
  year: number | null;
  venue: string;
  place: string;
  /** Título de la muestra o del espacio */
  title?: string;
  /** Tipo de participación */
  kind: string;
  /** Detalles adicionales (curaduría, estudio, etc.) */
  detail?: string;
  awards?: string[];
}

/** Dentro de cada año, la primera es la más destacada (La materia del mundo, con Leila Tschopp). */
export const exhibitions: Exhibition[] = [
  {
    year: 2026,
    venue: "Fundación Cazadores",
    place: "Buenos Aires",
    title: "La materia del mundo",
    kind: "Muestra colectiva",
    detail: "Curada por Leila Tschopp",
  },
  {
    year: 2026,
    venue: "Museo Florencio Molina Campos",
    place: "La Plata, Buenos Aires",
    title: "Salón Principal de Artes Visuales",
    kind: "Muestra colectiva",
  },
  {
    year: 2026,
    venue: "Atelier Benito · La Tomada",
    place: "",
    title: "Imaginería",
    kind: "Muestra colectiva",
  },
  {
    year: 2026,
    venue: "Feria Puro Diseño · La Rural",
    place: "Buenos Aires",
    kind: "Feria de diseño",
    detail: "Presentación de la colección Jardín imaginario",
    awards: ["Premio al mejor stand de arte"],
  },
  {
    year: 2026,
    venue: "Casa FOA Córdoba · Edición Pocito Social Life",
    place: "Córdoba",
    title: "Departamento Flexible · Espacio 17",
    kind: "Obra en espacio de diseño",
    detail: "Estudio Moraschi",
    awards: ["Medalla de Oro"],
  },
  {
    year: 2026,
    venue: "Casa FOA Córdoba · Edición Pocito Social Life",
    place: "Córdoba",
    title: "Oasis Brutalista · Espacio 24",
    kind: "Obra en espacio de diseño",
    detail: "Estudio Zarzamora y Cler Studio",
    awards: [
      "Premio Atrim al mejor uso en tendencia del color",
      "Premio a la mejor incorporación de nuevos productos",
    ],
  },
  {
    year: 2026,
    venue: "Casa FOA Córdoba · Edición Pocito Social Life",
    place: "Córdoba",
    title: "Atelier Benito Fernández · Espacio 28",
    kind: "Obra en espacio de diseño",
    detail: "Estudio Ferrero",
    awards: ["Premio al mejor arte aplicado"],
  },
  {
    year: 2025,
    venue: "Museo de Bellas Artes",
    place: "Tandil",
    title: "Entramados",
    kind: "Muestra colectiva",
  },
  {
    year: 2025,
    venue: "Affordable Art Fair",
    place: "Viena, Austria",
    kind: "Muestra colectiva",
  },
  {
    year: 2025,
    venue: "Amar Arte Gallery",
    place: "Buenos Aires",
    title: "Relevancia",
    kind: "Muestra colectiva",
  },
  {
    year: 2025,
    venue: "Natural Bio Art Gallery",
    place: "Buenos Aires",
    title: "Memorias del Bosque",
    kind: "Muestra colectiva",
  },
  {
    year: 2024,
    venue: "Salón Nacional de Arte Textil · Bolsa de Comercio",
    place: "Buenos Aires",
    kind: "Muestra colectiva",
  },
  {
    year: 2024,
    venue: "Langhe",
    place: "Piamonte, Italia",
    title: "Della Patagonia alle Langhe",
    kind: "Muestra colectiva",
  },
  {
    year: 2024,
    venue: "Festival Amanita",
    place: "Buenos Aires",
    kind: "Intervención artística",
  },
  {
    year: 2024,
    venue: "Palacio Barolo",
    place: "Buenos Aires",
    kind: "Muestra colectiva",
  },
  {
    year: 2024,
    venue: "Natural Bio Art Gallery",
    place: "Buenos Aires",
    title: "Sol de mayo",
    kind: "Muestra colectiva",
  },
  {
    year: 2023,
    venue: "Asociación Estímulo de Bellas Artes",
    place: "Buenos Aires",
    title: "Bio inspiración",
    kind: "Muestra colectiva",
  },
  {
    year: 2025,
    venue: "Casa Sierra",
    place: "Córdoba",
    title: "Latidos de la tierra",
    kind: "Muestra colectiva",
  },
];

/** Agrupa por año, de más reciente a más antiguo; las sin año van al final. */
export function exhibitionsByYear(): { year: number | null; items: Exhibition[] }[] {
  const map = new Map<number | null, Exhibition[]>();
  for (const e of exhibitions) {
    map.set(e.year, [...(map.get(e.year) ?? []), e]);
  }
  return [...map.entries()]
    .sort(([a], [b]) => {
      if (a === null) return 1;
      if (b === null) return -1;
      return b - a;
    })
    .map(([year, items]) => ({ year, items }));
}

export const awardCount = exhibitions.reduce((n, e) => n + (e.awards?.length ?? 0), 0);

// --- Inglés -------------------------------------------------------------------
// Traducciones de los textos que se repiten. Los nombres propios (lugares, títulos
// de muestras) quedan igual. Si falta una traducción, se muestra en español.

const EN: Record<string, string> = {
  // Tipo de participación
  "Muestra colectiva": "Group exhibition",
  "Feria de diseño": "Design fair",
  "Obra en espacio de diseño": "Work in a design space",
  "Intervención artística": "Art intervention",
  // Lugares
  "Viena, Austria": "Vienna, Austria",
  "Piamonte, Italia": "Piedmont, Italy",
  // Detalles
  "Curada por Leila Tschopp": "Curated by Leila Tschopp",
  "Presentación de la colección Jardín imaginario": "Launch of the Imaginary Garden collection",
  "Estudio Zarzamora y Cler Studio": "Estudio Zarzamora and Cler Studio",
  // Premios
  "Premio al mejor stand de arte": "Best art stand award",
  "Medalla de Oro": "Gold Medal",
  "Premio Atrim al mejor uso en tendencia del color": "Atrim award for best use of color trends",
  "Premio a la mejor incorporación de nuevos productos": "Award for best introduction of new products",
  "Premio al mejor arte aplicado": "Best applied art award",
};

/** La muestra con sus textos en el idioma pedido. */
export function localizeExhibition(e: Exhibition, locale: "es" | "en"): Exhibition {
  if (locale !== "en") return e;
  const tr = (s: string) => EN[s] ?? s;
  return {
    ...e,
    kind: tr(e.kind),
    place: tr(e.place),
    detail: e.detail && tr(e.detail),
    awards: e.awards?.map(tr),
  };
}
