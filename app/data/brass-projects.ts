export type BrassProject = {
  name: string;
  family: "water" | "component";
  interfacePrompt: string;
};

const projects = {
  "lead-free": {
    name: "Lead-free brass water fitting",
    family: "water",
    interfacePrompt: "Both connections, sizes and seals",
  },
  "filter-adapter": {
    name: "Threaded filter housing adapter",
    family: "water",
    interfacePrompt: "Housing port, mating thread and seal",
  },
  "plumbing-elbow": {
    name: "90° plumbing elbow",
    family: "water",
    interfacePrompt: "Inlet, outlet and center-to-end dimensions",
  },
  "pump-barb": {
    name: "Pump outlet hose barb",
    family: "water",
    interfacePrompt: "Pump port thread, hose ID and retention method",
  },
  "threaded-insert": {
    name: "Brass threaded insert",
    family: "component",
    interfacePrompt: "Internal thread, host material and installation method",
  },
  "machined-bushing": {
    name: "Machined brass bushing",
    family: "component",
    interfacePrompt: "Bore, outside diameter, length and fit tolerances",
  },
  "valve-nut": {
    name: "Brass valve nut",
    family: "component",
    interfacePrompt: "Mating thread, width across flats and seat geometry",
  },
} satisfies Record<string, BrassProject>;

export type BrassProjectKey = keyof typeof projects;

export function brassQuoteHref(key: BrassProjectKey) {
  return `/contact?project=${key}#quote-form`;
}

export function getBrassProject(key: string | string[] | undefined): BrassProject | undefined {
  if (typeof key !== "string" || !Object.hasOwn(projects, key)) return undefined;
  return projects[key as BrassProjectKey];
}
