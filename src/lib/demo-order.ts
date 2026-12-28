// Ordre d'affichage des démonstrateurs sur /use-cases (sommaire et fiches), source unique.
// L'ordre des clés dans les dictionnaires n'a plus d'effet sur l'affichage.
export const demoOrder = [
  "assurconseil",
  "fraud",
  "mask",
  "namu",
  "lexguard",
  "dvf",
  "agap",
  "verifid",
  "sirene",
  "comex",
] as const;

// Trie des entrées [slug, valeur] selon demoOrder ; un slug absent de la liste passe en fin.
export function sortByDemoOrder<T>(entries: [string, T][]): [string, T][] {
  const rank = (slug: string) => {
    const i = (demoOrder as readonly string[]).indexOf(slug);
    return i === -1 ? demoOrder.length : i;
  };
  return [...entries].sort(([a], [b]) => rank(a) - rank(b));
}
