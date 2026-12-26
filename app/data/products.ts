import catalogRows from "./catalog-2026.json";
import { adapterProcurementCopy } from "./adapter-procurement";
import { brassFittingReviews } from "./brass-fitting-review";

const assetBase =
  process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL?.replace(/\/$/, "") ||
  "/images/products";

export type ProductCategory =
  | "Watering & Irrigation"
  | "Brass Fittings & Valves"
  | "Aluminum Fittings & Valves"
  | "Garden Hand Tools"
  | "Tool Kits & Accessories";

export type BrassProductCategory =
  | "Brass Quick Connectors"
  | "Brass Threaded Adapters"
  | "Brass Hose Couplings"
  | "Brass Swivel Fittings"
  | "Brass Elbow Fittings"
  | "Brass Hose Splitters"
  | "Brass Shut-Off Valves"
  | "Brass Nozzles"
  | "Hose Reel Brass Fittings"
  | "Custom Brass Components";

export type Product = {
  indexable?: boolean;
  material?: "Brass" | "Aluminum";
  family?: string;
  nominalSize?: string;
  threadSpecification?: string;
  catalogPage?: number;
  catalogDetail?: string;
  slug: string;
  name: string;
  code: string;
  category: ProductCategory;
  brassCategory?: BrassProductCategory;
  image: string;
  images?: { src: string; alt: string }[];
  productViews?: {
    label: string;
    src?: string;
    alt: string;
    objectPosition?: string;
    fit?: "cover" | "contain";
    zoom?: number;
    note?: string;
  }[];
  updatedAt?: string;
  seoTitle?: string;
  detailHeading?: string;
  seoDescription?: string;
  summary: string;
  procurementIntro?: string;
  connectionEnds?: { label: string; specification: string }[];
  selectionNote?: string;
  features: string[];
  applications: string[];
  faqs?: { question: string; answer: string }[];
  buyerGuide?: {
    heading: string;
    introduction: string;
    checklist: string[];
    guideHref: string;
    guideLabel: string;
    relatedLinks?: { href: string; label: string }[];
  };
};

export const categories: { name: BrassProductCategory; description: string; image: string }[] = [
  { name: "Brass Quick Connectors", description: "Quick-connect fittings for repeat hose and accessory changes.", image: `${assetBase}/brass-connectors.webp` },
  { name: "Brass Threaded Adapters", description: "Male, female and reducing adapters for specified thread combinations.", image: `${assetBase}/catalogue/lh-3617.jpg` },
  { name: "Brass Hose Couplings", description: "Couplings and connector sets for compatible garden hose assemblies.", image: `${assetBase}/catalogue/lh-3601.jpg` },
  { name: "Brass Swivel Fittings", description: "Rotating brass connections for applications requiring movement or alignment.", image: `${assetBase}/hose-reel-brass-swivel-360-rotation.png` },
  { name: "Brass Elbow Fittings", description: "Right-angle brass fittings for compact hose routing and connection changes.", image: `${assetBase}/catalogue/lh-3638.jpg` },
  { name: "Brass Hose Splitters", description: "Two-way and multi-way brass water distribution configurations.", image: `${assetBase}/hose-splitters.webp` },
  { name: "Brass Shut-Off Valves", description: "Hand-operated brass fittings for convenient hose-end flow control.", image: `${assetBase}/watering-nozzles.webp` },
  { name: "Hose Reel Brass Fittings", description: "Brass swivel elbows and inlet fittings for hose reel assemblies.", image: `${assetBase}/hose-reel-brass-swivel.png` },
  { name: "Custom Brass Components", description: "Non-standard brass components developed from drawings, samples and specifications.", image: `${assetBase}/brass-connectors.webp` },
];

const inferBrassCategory = (name: string): BrassProductCategory => {
  if (/quick connector|water-stop/i.test(name)) return "Brass Quick Connectors";
  if (/elbow/i.test(name)) return "Brass Elbow Fittings";
  if (/splitter/i.test(name)) return "Brass Hose Splitters";
  if (/shut-off valve/i.test(name)) return "Brass Shut-Off Valves";
  if (/nozzle/i.test(name)) return "Brass Nozzles";
  if (/adapter|double male|hose cap/i.test(name)) return "Brass Threaded Adapters";
  return "Brass Hose Couplings";
};

const brassConnector = (
  code: string,
  slug: string,
  name: string,
  summary: string,
  features: string[] = ["Solid brass construction", "Thread and size confirmed per specification", "OEM packaging", "Drawing or sample review available"],
): Product => ({
  slug,
  name,
  code,
  category: "Brass Fittings & Valves",
  brassCategory: inferBrassCategory(name),
  image: `${assetBase}/catalogue/${code.toLowerCase()}.jpg`,
  summary,
  features,
  applications: ["Garden hoses", "Sprinklers", "Nozzles", "Irrigation lines"],
});

const brassConnectorModels: Product[] = [
  brassConnector("LH-3601", "brass-connector-set-3601", "Brass Female & Male Connector Set", "3/4 in brass connector set for standard garden hose systems."),
  brassConnector("LH-3602A", "brass-connector-set-3602a", "Brass Female & Male Connector Set", "3/4 in brass connector set with a durable, serviceable fitting design."),
  brassConnector("LH-3617", "brass-female-nipple-adapter-3617", "Brass Female Nipple Adapter", "Female adapter for 1/2 in to 3/4 in hose connections."),
  brassConnector("LH-3619", "brass-female-nipple-adapter-3619", "Brass Female Nipple Adapter", "Female adapter for 3/4 in to 1 in hose connections."),
  brassConnector("LH-3603", "brass-quick-connector-3603", "Brass Hose Quick Connector", "3/4 in quick connector for garden hose and watering-tool changes."),
  brassConnector("LH-3604", "brass-quick-connector-3604", "Brass Hose Quick Connector", "1/2 in quick connector for compact hose configurations."),
  brassConnector("LH-3624A", "brass-male-nipple-adapter-3624a", "Brass Male Nipple Adapter", "3/4 in male nipple adapter for hose-end connections."),
  brassConnector("LH-3624AP", "nickel-plated-male-adapter-3624ap", "Nickel-Plated Brass Male Nipple Adapter", "3/4 in nickel-plated male nipple adapter for a refined finish option."),
  brassConnector("LH-3604Z", "brass-water-stop-connector-3604z", "Brass Water-Stop Quick Connector", "1/2 in water-stop quick connector to simplify accessory changes.", ["Solid brass construction", "Water-stop configuration", "1/2 in connection", "OEM packaging"]),
  brassConnector("LH-3608", "brass-connector-set-3608", "Brass Female & Male Connector Set", "3/4 in brass set for routine watering and irrigation connections."),
  brassConnector("LH-3636", "brass-connector-set-3636", "Brass Female & Male Connector Set", "3/4 in connector set for garden hose programs."),
  brassConnector("LH-3637", "brass-connector-set-3637", "Brass Female & Male Connector Set", "3/4 in connector set with catalogue-specified component pairing."),
  brassConnector("LH-3638", "brass-90-degree-elbow-3638", "Brass 90° Elbow Connector", "3/4 in right-angle elbow for tidy hose routing."),
  brassConnector("LH-3639", "brass-elbow-connector-3639", "Brass Elbow Connector", "3/4 in elbow connector for directional hose transitions."),
  brassConnector("LH-3639A", "brass-elbow-connector-3639a", "Brass Elbow Connector", "3/4 in elbow connector variation for hose and tap layouts."),
  brassConnector("LH-3610", "brass-connector-set-3610", "Brass Female & Male Connector Set", "1/2 in brass set for compact watering assemblies."),
  brassConnector("LH-3616", "brass-female-connector-set-3616", "Brass Female Connector Set", "3/4 in female connector set for common outdoor watering equipment."),
  brassConnector("LH-3641", "brass-double-male-connector-3641", "Brass Double Male Connector", "3/4 in double male connector for joining compatible hose fittings."),
  brassConnector("LH-3642", "brass-double-male-connector-3642", "Brass Double Male Connector", "3/4 in double male connector variation for hose repair and extension."),
  brassConnector("LH-3656", "brass-female-connector-3656", "Brass Female Connector", "3/4 in brass female connector for garden hose assemblies."),
  brassConnector("LH-3652A", "brass-male-connector-3652a", "Brass Male Connector", "1/2 in to 3/4 in brass male connector for hose adaptation."),
  brassConnector("LH-3681", "brass-female-connector-3681", "Brass Female Connector", "5/8 in to 3/4 in brass female connector."),
  brassConnector("LH-3682", "brass-female-connector-3682", "Brass Female Connector", "5/8 in to 3/4 in brass female connector variation."),
  brassConnector("LH-365Y", "brass-female-connector-365y", "Brass Female Connector", "1/2 in to 3/4 in brass female connector."),
  brassConnector("LH-9812", "brass-hose-cap-9812", "Brass Hose Cap", "3/4 in brass hose cap for closing unused hose ends."),
  brassConnector("LH-9812AP", "nickel-plated-hose-cap-9812ap", "Nickel-Plated Brass Hose Cap", "3/4 in nickel-plated brass hose cap."),
  brassConnector("LH-3672A", "brass-two-way-splitter-3672a", "Brass 2-Way Hose Splitter", "Brass splitter with 1/2 in and 3/4 in GHT thread options for running two watering lines from one tap."),
  brassConnector("LH-3630", "hose-protector-3630", "Hose Protector with PVC Hose", "3/4 in hose protector with PVC hose section for reducing sharp bends."),
  brassConnector("LH-3630A", "hose-protector-3630a", "Hose Protector with PVC Hose", "3/4 in hose protector variation with PVC hose section."),
];

const legacyProducts: Product[] = [
  {
    slug: "hose-reel-brass-swivel",
    name: "Hose Reel Brass Swivel",
    code: "LH-HRS Series",
    category: "Brass Fittings & Valves",
    brassCategory: "Hose Reel Brass Fittings",
    image: `${assetBase}/hose-reel-brass-swivel.png`,
    updatedAt: "2026-08-22",
    images: [
      {
        src: `${assetBase}/hose-reel-brass-swivel.png`,
        alt: "Hose reel brass swivel elbow installed on a reel and shown from two angles",
      },
      {
        src: `${assetBase}/hose-reel-brass-swivel-360-rotation.png`,
        alt: "Brass hose reel swivel showing the 360 degree rotating joint and installation position",
      },
    ],
    productViews: [
      {
        label: "Front view",
        src: `${assetBase}/hose-reel-brass-swivel.png`,
        alt: "Front view of the brass hose reel swivel body and threaded connection",
        objectPosition: "24% 82%",
        fit: "cover",
        zoom: 2,
      },
      {
        label: "Side view",
        src: `${assetBase}/hose-reel-brass-swivel.png`,
        alt: "Side view of the 90 degree brass hose reel swivel",
        objectPosition: "78% 82%",
        fit: "cover",
        zoom: 2,
      },
      {
        label: "Thread detail",
        src: `${assetBase}/hose-reel-brass-swivel-360-rotation.png`,
        alt: "Close view of the male thread and swivel connection",
        objectPosition: "82% 76%",
        fit: "cover",
        zoom: 2,
      },
      {
        label: "Internal structure",
        alt: "Internal structure documentation pending",
        note: "An exploded view or section drawing has not yet been supplied. Add only after the sealing and rotating structure is verified.",
      },
      {
        label: "Installation effect",
        src: `${assetBase}/hose-reel-brass-swivel-360-rotation.png`,
        alt: "Brass swivel installed at the water inlet of a hose reel",
        objectPosition: "24% 18%",
        fit: "cover",
        zoom: 2,
      },
    ],
    summary: "360° rotating brass swivel elbow for hose reel water-inlet connections and OEM replacement assemblies.",
    features: [
      "Brass body",
      "360° rotating swivel joint",
      "Compact 90° elbow layout",
      "Thread, seal and size confirmed before quotation",
    ],
    applications: ["Hose reels", "Retractable hose reels", "Garden hose storage systems", "Replacement and OEM assemblies"],
  },
  {
    slug: "brass-quick-connectors",
    name: "Brass Quick Connectors",
    code: "LH-BHC Series",
    category: "Brass Fittings & Valves",
    brassCategory: "Brass Quick Connectors",
    image: `${assetBase}/brass-connectors.webp`,
    summary: "Quick-connect and water-stop configurations for common garden hose systems.",
    features: ["Brass body", "EU / US thread options", "Water-stop option", "OEM packaging"],
    applications: ["Garden hoses", "Nozzles", "Sprinklers", "Hose repair"],
  },
  {
    slug: "multi-way-hose-splitters",
    name: "Multi-Way Hose Splitters",
    code: "LH-BSP Series",
    category: "Brass Fittings & Valves",
    brassCategory: "Brass Hose Splitters",
    image: `${assetBase}/hose-splitters.webp`,
    summary: "Two-way and four-way brass manifolds with independent flow control.",
    features: ["2-way / 4-way options", "Independent shut-off", "Heavy-duty brass", "Custom handle colors"],
    applications: ["Multi-zone watering", "Garden taps", "Greenhouses", "Irrigation lines"],
  },
  {
    slug: "metal-garden-sprinklers",
    name: "Metal Garden Sprinklers",
    code: "LH-SPR Series",
    category: "Watering & Irrigation",
    image: `${assetBase}/sprinklers.webp`,
    summary: "Rotary, impact and tripod sprinkler options for lawns and garden areas.",
    features: ["Multiple spray patterns", "Metal construction", "Adjustable coverage", "Retail-ready sets"],
    applications: ["Lawns", "Nurseries", "Vegetable gardens", "Landscape watering"],
  },
  {
    slug: "watering-nozzles-valves",
    name: "Watering Nozzles & Shut-Off Valves",
    code: "LH-NOZ Series",
    category: "Watering & Irrigation",
    brassCategory: "Brass Nozzles",
    image: `${assetBase}/watering-nozzles.webp`,
    summary: "Brass twist nozzles, spray nozzles and in-line flow-control solutions.",
    features: ["Adjustable flow", "Brass options", "Ergonomic control", "Standard hose compatibility"],
    applications: ["Hand watering", "Cleaning", "Greenhouses", "Garden maintenance"],
  },
  {
    slug: "stainless-garden-hand-tools",
    name: "Stainless Garden Hand Tools",
    code: "LH-GHT Series",
    category: "Garden Hand Tools",
    image: `${assetBase}/garden-hand-tools.webp`,
    summary: "Trowels, cultivators, weeders and forks with wood or non-slip handles.",
    features: ["Stainless steel heads", "Wood / TPR handles", "Hanging loops", "Logo customization"],
    applications: ["Planting", "Weeding", "Transplanting", "Soil cultivation"],
  },
  {
    slug: "garden-tool-kits",
    name: "Garden Tool Kits",
    code: "LH-GTK Series",
    category: "Tool Kits & Accessories",
    image: `${assetBase}/garden-tool-kits.webp`,
    summary: "Configurable 3-piece to multi-piece garden sets for retail and promotional programs.",
    features: ["Flexible assortments", "Gloves and sprayer options", "Color customization", "Gift / mailer packaging"],
    applications: ["Retail programs", "E-commerce", "Seasonal gifts", "Private labels"],
  },
  {
    slug: "pruning-shears",
    name: "Pruning Shears",
    code: "LH-PRS Series",
    category: "Garden Hand Tools",
    image: `${assetBase}/pruning-tools.webp`,
    summary: "Bypass and straight-blade shears for flowers, shrubs and general garden care.",
    features: ["Multiple blade styles", "Comfort-grip handles", "Safety locks", "Custom colorways"],
    applications: ["Flowers", "Shrubs", "Bonsai", "Harvesting"],
  },
  {
    slug: "garden-tool-bags",
    name: "Garden Tool Bags",
    code: "LH-BAG Series",
    category: "Tool Kits & Accessories",
    image: `${assetBase}/tool-bags.webp`,
    summary: "Canvas and Oxford-fabric organizers for complete garden tool programs.",
    features: ["Multiple outer pockets", "Reinforced handles", "Custom fabrics", "Logo and label options"],
    applications: ["Tool storage", "Garden kits", "Gift sets", "Retail bundles"],
  },
  {
    slug: "bonsai-kids-garden-kits",
    name: "Bonsai & Kids Garden Kits",
    code: "LH-SPE Series",
    category: "Tool Kits & Accessories",
    image: `${assetBase}/bonsai-kits.webp`,
    summary: "Purpose-built assortments for bonsai beginners, family gardening and educational programs.",
    features: ["Age-appropriate options", "Custom assortment", "Storage cases", "Private-label packaging"],
    applications: ["Bonsai care", "Family gardening", "Education", "Seasonal gifting"],
  },
  {
    slug: "brass-four-way-hose-splitters",
    name: "Brass 4-Way Hose Splitters",
    code: "LH-4WS Series",
    category: "Brass Fittings & Valves",
    brassCategory: "Brass Hose Splitters",
    image: `${assetBase}/hose-splitters.webp`,
    summary: "Four-outlet brass manifolds for garden taps, greenhouse zones and irrigation layouts.",
    features: ["Four outlet configurations", "Independent flow control", "Brass body options", "OEM packaging"],
    applications: ["Multi-zone watering", "Garden taps", "Greenhouses", "Irrigation lines"],
  },
  {
    slug: "brass-shut-off-valves",
    name: "Brass Shut-Off Valves",
    code: "LH-SOV Series",
    category: "Brass Fittings & Valves",
    brassCategory: "Brass Shut-Off Valves",
    image: `${assetBase}/watering-nozzles.webp`,
    summary: "In-line brass valves for convenient water-flow control at the hose end.",
    features: ["Brass construction", "Hand-operated control", "Standard hose compatibility", "OEM packaging"],
    applications: ["Hose ends", "Sprinklers", "Nozzles", "Irrigation maintenance"],
  },
  {
    slug: "brass-twist-hose-nozzles",
    name: "Brass Twist Hose Nozzles",
    code: "LH-TWN Series",
    category: "Watering & Irrigation",
    brassCategory: "Brass Nozzles",
    image: `${assetBase}/watering-nozzles.webp`,
    summary: "Adjustable twist-pattern hose nozzles for watering, rinsing and garden care.",
    features: ["Adjustable spray pattern", "Brass nozzle options", "Hose-end use", "OEM packaging"],
    applications: ["Hand watering", "Cleaning", "Greenhouses", "Garden maintenance"],
  },
  ...brassConnectorModels.map((product) =>
    product.code === "LH-3672A"
      ? {
          ...product,
          updatedAt: "2026-09-01",
          seoTitle: "Brass 2-Way Hose Splitter Manufacturer | LH-3672A",
          seoDescription:
            "Source LH-3672A solid brass 2-way hose splitters with 1/2 in and 3/4 in GHT options. MOQ 500 pcs; samples available for B2B and OEM review.",
          procurementIntro:
            "LH-3672A is for importers, distributors and private-label buyers sourcing a solid brass 2-way hose splitter. It divides one compatible garden-tap connection into two watering lines. Specify the required 1/2 in or 3/4 in GHT configuration, mating components, order quantity and packaging requirements for quotation review.",
          features: ["Solid brass construction", "2-way splitter configuration", "1/2 in and 3/4 in GHT thread options", "MOQ: 500 pcs", "Samples available"],
          applications: ["Connect two watering lines to one compatible garden tap", "Run sprinkler and nozzle lines from a single inlet", "Two-zone garden watering and irrigation layouts", "Retail and private-label assortments"],
          faqs: [
            {
              question: "Which GHT sizes are available for LH-3672A?",
              answer:
                "The confirmed options are 1/2 in and 3/4 in GHT. State which size applies to the tap-side inlet and each outlet so the exact configuration and mating parts can be checked before quotation.",
            },
            {
              question: "Can LH-3672A supply two watering lines from one tap?",
              answer:
                "Yes. It is a 2-way splitter intended to divide one compatible garden-tap connection into two hose lines. Confirm available installation clearance and the connection required at each outlet before sampling.",
            },
            {
              question: "What are the MOQ and sample terms for LH-3672A?",
              answer:
                "The minimum order quantity is 500 pcs, and samples are available. Share the required GHT configuration and packaging requirements so sample and quotation details can be reviewed.",
            },
            {
              question: "What should buyers check if a hose splitter connection leaks?",
              answer:
                "Identify whether the leak is at the tap inlet, splitter body or seam, branch or valve area, or an outlet connection. Then verify the mating GHT connection, sealing requirements, installation and inspection criteria before approving a sample.",
            },
          ],
          buyerGuide: {
            heading: "Confirm the splitter configuration before sampling.",
            introduction:
              "LH-3672A is a catalogue-listed brass 2-way splitter available with 1/2 in and 3/4 in GHT thread options for running two watering lines from one tap. The minimum order quantity is 500 pcs, and samples are available. Confirm the required inlet and outlet configuration before ordering.",
            checklist: [
              "Confirm which GHT size applies to the tap-side inlet and each outlet for the required configuration.",
              "Confirm the required connection for each outlet and mating hose fitting.",
              "Check available installation clearance around the tap and both hose lines.",
              "Confirm sample requirements, lead time, seal, leak-test and packaging details before quotation.",
            ],
            guideHref: "/resources/choosing-a-garden-hose-splitter",
            guideLabel: "Read the 2-way vs 4-way hose splitter buyer guide",
            relatedLinks: [
              { href: "/products/categories/brass-hose-splitters", label: "Browse Brass Hose Splitters" },
              { href: "/resources/garden-hose-splitter-leaking-diagnostic-guide", label: "Diagnose a leaking garden hose splitter" },
            ],
          },
        }
      : product,
  ),
];

const familyCategories: Record<string, BrassProductCategory> = {
  "Two-Way Splitters": "Brass Hose Splitters",
  "Four-Way Splitters": "Brass Hose Splitters",
  "Shut-Off Valves": "Brass Shut-Off Valves",
  "Pressure Regulators": "Brass Shut-Off Valves",
  "Quick Connectors": "Brass Quick Connectors",
  "Threaded Adapters": "Brass Threaded Adapters",
  "Elbow Fittings": "Brass Elbow Fittings",
  "Hose Couplings & Repair": "Brass Hose Couplings",
};
const singularFamily: Record<string, string> = {
  "Two-Way Splitters": "2-Way Hose Splitter",
  "Four-Way Splitters": "4-Way Hose Splitter",
  "Shut-Off Valves": "Hose Shut-Off Valve",
  "Pressure Regulators": "Hose Pressure Regulator",
  "Quick Connectors": "Hose Quick Connector",
  "Threaded Adapters": "Hose Threaded Adapter",
  "Elbow Fittings": "Hose Elbow Fitting",
  "Hose Couplings & Repair": "Hose Coupling",
};

export const products: Product[] = [
  ...catalogRows.map((row): Product => {
    const previous = legacyProducts.find((product) => product.code === row.code);
    const fittingReview = brassFittingReviews[row.code];
    const label = /^Nickel-plated/i.test(row.detail)
      ? `Nickel-Plated ${singularFamily[row.family]}`
      : /^With /i.test(row.detail)
        ? `${singularFamily[row.family]} ${row.detail.toLowerCase()}`
        : row.detail || singularFamily[row.family];
    const name = row.code === "LH-3672A" ? "Brass 2-Way Y Hose Splitter" : `${row.material} ${label}`;
    const slug = row.code === "LH-3642"
      ? "brass-double-female-connector-3642"
      : previous?.slug || `${row.material.toLowerCase()}-${singularFamily[row.family].toLowerCase().replaceAll(" ", "-")}-${row.code.slice(3).toLowerCase()}`;
    return {
      slug, name, code: row.code,
      category: row.material === "Aluminum" ? "Aluminum Fittings & Valves" : "Brass Fittings & Valves",
      brassCategory: row.material === "Brass" ? familyCategories[row.family] : undefined,
      material: row.material as "Brass" | "Aluminum",
      family: row.family, nominalSize: row.size, threadSpecification: row.thread,
      catalogPage: row.page, catalogDetail: row.detail,
      image: previous?.image || `/images/products/catalog-2026/${row.code.toLowerCase()}.webp`,
      indexable: Boolean(previous),
      updatedAt: "2026-09-28",
      summary: `${row.code}: ${row.size} ${row.material.toLowerCase()} ${singularFamily[row.family].toLowerCase()}.${row.detail ? ` ${row.detail}.` : ""} ${row.thread ? `Listed connection: ${row.thread}.` : "Confirm the thread standard and mating components before ordering."}`,
      features: [`Material: ${row.material}`, `Catalogue nominal size: ${row.size}`, ...(row.detail ? [row.detail] : [])],
      applications: [row.family.includes("Splitter") ? "Garden hose water distribution" : "Garden hose connection and assembly", "B2B sourcing and specification-led projects"],
      ...(row.code === "LH-3604Z" ? {
        name: "Brass Garden Hose Quick Connect with Water Stop",
        image: "/images/products/lh-3604z-brass-quick-connector.png",
        updatedAt: "2026-12-25",
        buyerGuide: {
          heading: "Will my nozzle plug open the water stop?",
          introduction: "A plug can latch without opening the valve fully. Review the actual nozzle and socket together, not just the nominal hose size.",
          checklist: [
            "Send a side view of each tool plug showing the tip, groove and shoulder beside a scale.",
            "Agree on the connected flow check with each intended nozzle, then check closure separately.",
            "Record whether a leak occurs around the attached plug or at the empty socket. Water draining from a detached tool is a separate observation.",
          ],
          guideHref: "/resources/garden-hose-quick-connectors-flow-water-stop#water-stop-operation",
          guideLabel: "See how a water stop works and where to check for leaks",
        },
        seoTitle: "1/2″ Brass Water-Stop Hose Quick Connect | LH-3604Z",
        seoDescription: "See the LH-3604Z brass quick connector on a hose, compare open and water-stop sockets, and check the 1/2-inch nominal size against your nozzle before ordering.",
        summary: "A 1/2-inch nominal brass connector for the nozzle end of a garden hose. The internal valve is designed to stop flow when you remove a compatible nozzle.",
        selectionNote: "Choose LH-3604Z if you change spray tools at the hose end. For a sample review, send the hose inside and outside diameters, a side view of the nozzle plug and its insertion length. Check that the plug opens the valve fully, then check shut-off after release at the agreed supply pressure.",
        faqs: [
          { question: "Is LH-3604Z interchangeable with LH-3604?", answer: "Both have a 1/2-inch nominal size. Only LH-3604Z is listed as a water-stop connector. Check the plug profile, locking groove and insertion depth against the socket before substituting either model." },
          { question: "Does 1/2 inch mean a 1/2-inch pipe thread?", answer: "No thread standard is specified for LH-3604Z. The 1/2-inch designation alone does not identify GHT, BSP or NPT. Specify any threaded tap adapter separately from the hose-end connector." },
          { question: "How should we compare water flow with and without a stop valve?", answer: "Use the same hose, compatible nozzle and supply pressure for both samples. Compare the volume collected over the same interval, then record any water released after disconnection separately. No flow or leakage rating is stated for this model." },
        ],
      } : {}),
      ...(row.code === "LH-3672A" && previous ? {
        updatedAt: "2026-10-04",
        summary: "A plain brass Y fitting for splitting one compatible water inlet into two hose lines. 1/2 in and 3/4 in GHT options; MOQ 500 pcs; samples available. No individual outlet shut-off valves.",
        selectionNote: "Choose LH-3672A when the assembly needs a plain two-branch connection. If either hose must be stopped independently, specify separate shut-off valves or request a valved splitter configuration. Two outlets do not guarantee equal flow: review the source supply, hose lengths and downstream equipment.",
        procurementIntro: previous.procurementIntro,
        faqs: previous.faqs, buyerGuide: previous.buyerGuide,
        seoTitle: previous.seoTitle, seoDescription: previous.seoDescription,
        threadSpecification: "Owner-confirmed 1/2 in and 3/4 in GHT options; confirm each port.",
      } : {}),
      ...(adapterProcurementCopy[row.code] || {}),
      ...(fittingReview && { ...fittingReview, updatedAt: "2026-12-25" }),
    };
  }),
  ...legacyProducts.filter((product) => product.slug === "hose-reel-brass-swivel").map((product): Product => ({
    ...product, material: "Brass", family: "Hose Reel Fittings", indexable: true,
    productViews: product.productViews?.filter((view) => Boolean(view.src)),
  })),
];

export const productFamilies = [...new Set(products.map((product) => product.family).filter((family): family is string => Boolean(family)))];
export const brassProducts = products.filter(
  (product): product is Product & { brassCategory: BrassProductCategory } => Boolean(product.brassCategory),
);

