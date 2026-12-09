const pageModules = import.meta.glob("../pages/**/*.tsx");

export const INNER_PAGES = [
  { path: "/about", file: "AboutPage.tsx" },
  { path: "/industries", file: "IndustriesPage.tsx" },
  { path: "/businesses", file: "BusinessesPage.tsx" },
  { path: "/contact", file: "ContactPage.tsx" },
  { path: "/businesses/apex-road-lines", file: "businesses/ApexRoadLines.tsx" },
  { path: "/businesses/apex-bio-fuel", file: "businesses/ApexBioFuel.tsx" },
  { path: "/businesses/pranar-oils", file: "businesses/PranarOils.tsx" },
  { path: "/businesses/apex-natural-lubes", file: "businesses/ApexNaturalLubes.tsx" },
  { path: "/businesses/js-fuels", file: "businesses/JSFuels.tsx" },
].map((page) => ({ ...page, load: pageModules[`../pages/${page.file}`] }));

export function hasPage(path: string) {
  return INNER_PAGES.some((page) => page.path === path && typeof page.load === "function");
}

export function sectionPage(id: string) {
  return ["about", "industries", "businesses", "contact"].includes(id) && hasPage(`/${id}`)
    ? `/${id}` : undefined;
}

export function sectionUrl(id: string) {
  return sectionPage(id) ?? (id === "top" ? "/" : `/?section=${encodeURIComponent(id)}`);
}

export function businessPage(id: string) {
  const path = `/businesses/${id}`;
  return hasPage(path) ? path : undefined;
}

export function sceneUrl(index: number) {
  return index === 0 ? "/" : `/?scene=${index}`;
}
