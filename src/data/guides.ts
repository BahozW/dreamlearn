import type { CategoryNode, Guide } from "../types";

export const categoriesTree: CategoryNode[] = [
  {
    id: "nav",
    name: "NAV",
    description: "Vejledninger til Microsoft Dynamics NAV systemet",
    children: [
      { id: "nav-kunder", name: "Kunder" },
      { id: "nav-salgstilbud", name: "Salgstilbud" },
      { id: "nav-salgsordre", name: "Salgsordre" },
      { id: "nav-koebsordre", name: "Købsordre" },
      { id: "nav-overflytninger", name: "Overflytninger" },
      { id: "nav-returordre", name: "Salgsreturordre" },
    ],
  },
];

export function findNode(
  id: string,
  nodes: CategoryNode[] = categoriesTree
): CategoryNode | undefined {
  for (const n of nodes) {
    if (n.id === id) return n;
    const f = n.children && findNode(id, n.children);
    if (f) return f;
  }
}

export function collectDescendantIds(id: string): string[] {
  const node = findNode(id);
  if (!node) return [];
  const out: string[] = [node.id];
  const walk = (n: CategoryNode) => {
    if (n.children) {
      for (const c of n.children) {
        out.push(c.id);
        walk(c);
      }
    }
  };
  walk(node);
  return out;
}

export function flattenCategories(
  nodes: CategoryNode[] = categoriesTree
): CategoryNode[] {
  const acc: CategoryNode[] = [];
  const walk = (arr: CategoryNode[]) => {
    for (const n of arr) {
      acc.push({ id: n.id, name: n.name, description: n.description });
      if (n.children) walk(n.children);
    }
  };
  walk(nodes);
  return acc;
}
export const categoriesFlat = flattenCategories();

export const guides: Guide[] = [
  {
    id: "find-kunde",
    title: "Find Kunde",
    category: "nav-kunder",
    summary: "Sådan finder du en kunde i NAV via søgning eller filtre.",
    steps: [
      "Gå til 'Kunder' enten via Rollecenter eller sidemenuen",
      "Vælg hvilket filter der skal søges i",
      "Søg og find kunde",
    ],
    videoUrl: "./videos/intro.mp4",
    updatedAt: "2025-09-23",
  },
  {
    id: "opret-kunde",
    title: "Opret Kunde",
    category: "nav-kunder",
    summary: "Sådan oprettes en kunde i NAV.",
    steps: [
      "Åbn kunder",
      "Klik 'Ny' oppe i headeren",
      "Udfyld felterne",
      "Gem",
    ],
    updatedAt: "2025-09-23",
  },

  {
    id: "opret_salgstilbud",
    title: "Opret Salgstilbud",
    category: "nav-salgstilbud",
    summary: "Sådan oprettes et salgstilbud til en kunde i NAV.",
    steps: [
      "Vælg kunden i NAV",
      "Oppe i headeren trykkes på 'Salgstilbud'",
      "Udfyld kundens oplysninger",
    ],
    videoUrl: "./videos/intro.mp4",
    updatedAt: "2025-09-23",
  },

  {
    id: "opret_salgsordre",
    title: "Opret Salgsordre",
    category: "nav-salgsordre",
    summary: "Sådan oprettes en salgsordre i NAV.",
    steps: [
      "Åbn kunde salgstilbud",
      "Oppe i headeren trykkes på 'Opret Salgsordre'",
      "Udfyld Alder og Marketing",
      "Kontroller at alle varelinjer er korrekt",
    ],
    updatedAt: "2025-09-23",
  },
  {
    id: "delfakturering",
    title: "Delfakturering",
    category: "nav-salgsordre",
    summary: "Sådan håndteres delfakturering af en ordre.",
    steps: [
      "Åbn salgsordren",
      "Scroll ned til varerlinjerne og scroll helt til højre",
      "De linjer der ikke skal faktureres ændres i rækken 'Lever' til 0",
      "Dobbelttjek at kun de varer som skal faktureres har noget stående i 'Lever'",
      "Oppe i headeren trykkes på 'Bogfør' og der trykkes på 'Lever og fakturer'",
    ],
    updatedAt: "2025-09-23",
  },
  {
    id: "opsaetning_af_levering",
    title: "Opsætning af levering",
    category: "nav-salgsordre",
    summary: "Opsæt levering på en salgsordre.",
    steps: [
      "Åbn salgsordren",
      "Udfyld leveringsdato og tidspunktet '8-16' vælges",
      "Tryk på 'opdater' i headeren",
    ],
    updatedAt: "2025-09-23",
  },

  {
    id: "opret_salgsreturordre",
    title: "Opret Salgsreturordre",
    category: "nav-returordre",
    summary: "Sådan oprettes en returordre for en kunde.",
    steps: [
      "Find kunde",
      "I headeren trykkes på 'Salgsreturordre'",
      "I headeren trykkes nu på 'Find bogførte linjer'",
      "De valgte varer vælges",
      "Tryk på 'Bogfør' i headeren",
    ],
    updatedAt: "2025-09-23",
  },

  {
    id: "opret_overflytningsordre",
    title: "Opret Overflytningsordre",
    category: "nav-overflytninger",
    summary: "Opret overflytningsordre til flytning af varer.",
    steps: ["Gå til 'Overflytningsordre'", "Angiv fra/til-lager", "Bogfør"],
    updatedAt: "2025-09-23",
  },
];

export function getGuidesForCategory(catId: string): Guide[] {
  const ids = collectDescendantIds(catId);
  return guides.filter((g) => ids.includes(g.category));
}
