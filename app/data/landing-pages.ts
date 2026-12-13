export type LandingPage = {
  updatedAt?: string;
  slug: string;
  eyebrow: string;
  title: string;
  /** Shorter search-result title when the on-page headline exceeds ~50 characters. */
  seoTitle?: string;
  description: string;
  lead: string;
  image: string;
  productSlugs: string[];
  benefits: { title: string; text: string }[];
  specificationPoints: string[];
  selectionGroups?: {
    need: string;
    bestFor: string;
    productSlugs: string[];
    confirm: string;
    categoryLink: { href: string; label: string };
  }[];
  resourceLink?: { href: string; title: string; text: string };
  faqs: { question: string; answer: string }[];
};

export const landingPages: LandingPage[] = [
  {
    slug: "brass-hose-connectors-manufacturer",
    updatedAt: "2026-12-13",
    eyebrow: "OEM brass hose connectors",
    title: "Brass Garden Hose Connector Manufacturer",
    seoTitle: "Brass Garden Hose Connector Manufacturer | OEM",
    description: "Source custom brass garden hose connectors from Cixi Linhao. Compare male and female hose ends, adapters and quick connectors, then request a quote by drawing.",
    lead: "Cixi Linhao Metal Product Co., Ltd. manufactures custom brass garden hose connectors from drawings or samples. Choose a hose end, threaded adapter or quick connector below, then send the parts it needs to fit and your order quantity.",
    image: "/images/products/brass-connectors.webp",
    productSlugs: ["brass-male-connector-3652a", "brass-female-connector-3681", "brass-double-male-connector-3641", "brass-double-female-connector-3642", "brass-quick-connector-3603", "brass-water-stop-connector-3604z"],
    benefits: [
      { title: "Identify both mating parts", text: "Photograph each end beside a scale or send a dimensioned drawing. Mark what attaches to the hose and what connects to the tap, reel or tool." },
      { title: "Agree on a sample", text: "Specify the exact thread form, brass grade, seal material and packaging. Define the fit and leak checks to run with your mating parts before sample approval." },
      { title: "Compare production quotes", text: "Ask for tooling and sample costs separately from the unit price. Confirm the minimum order, inspection plan and lead time for each model and quantity." },
    ],
    specificationPoints: ["Drawing revision or sample reference and target market", "End A and B: thread standard, size, male or female and sealing face", "Hose inside and outside diameters, wall construction and retention method", "Brass grade, finish, seal and required test conditions", "Quantity per model, marking, packaging and delivery date"],
    selectionGroups: [
      {
        need: "Fit a new hose end",
        bestFor: "For a cut hose, choose a barb that fits the hose bore and an end that matches the tap or accessory.",
        productSlugs: ["brass-male-connector-3652a", "brass-female-connector-3681", "brass-female-connector-3682"],
        confirm: "LH-3652A is a male hose barb. LH-3681 and LH-3682 are female hose barbs. Check the hose dimensions and retention method separately from the thread.",
        categoryLink: { href: "/products/categories/brass-hose-couplings", label: "Compare hose couplings and repair ends" },
      },
      {
        need: "Join threaded fittings",
        bestFor: "For two female ends, consider a double male adapter. For two male ends, consider a double female adapter.",
        productSlugs: ["brass-double-male-connector-3641", "brass-double-female-connector-3642", "brass-female-connector-3656"],
        confirm: "LH-3641 is double male. LH-3642 and LH-3656 are double female. Check the standard, pitch and seal at both ends, even when the sizes match.",
        categoryLink: { href: "/products/categories/brass-hose-adapters", label: "Compare threaded hose adapters" },
      },
      {
        need: "Change tools frequently",
        bestFor: "For switching between a nozzle and a sprinkler, specify the plug and socket as a pair.",
        productSlugs: ["brass-quick-connector-3603", "brass-quick-connector-3604", "brass-water-stop-connector-3604z"],
        confirm: "LH-3603 is listed as 3/4 in. LH-3604 and the water-stop LH-3604Z are listed as 1/2 in. Verify the mating profile with the actual tool.",
        categoryLink: { href: "/products/categories/brass-quick-connectors", label: "Compare quick connectors" },
      },
    ],
    resourceLink: {
      href: "/resources/why-garden-hose-connectors-leak",
      title: "Why Garden Hose Connectors Leak: A Buyer Checklist",
      text: "Use the checklist to review thread matching, washers, assembly and leak-test expectations before approving a connector range.",
    },
    faqs: [
      { question: "What should I send a male threaded hose connector supplier?", answer: "Identify the female part it must fit and provide its thread designation, size and sealing face. For a hose barb on the other end, add the hose bore, outside diameter and clamp or ferrule details. Include a drawing or sample and the quantity per size." },
      { question: "Does a 3/4-inch catalogue size guarantee a fit?", answer: "No. A nominal size is not a universal compatibility claim. Check whether it refers to the hose or a threaded end. A quick connector also needs a matching plug profile and locking mechanism." },
      { question: "Should I specify an elbow or a swivel for a hose reel?", answer: "Consider the LH-3638 elbow for a change in direction. If the inlet must rotate, review the LH-HRS Series hose reel brass swivel. Send the installation envelope and mating parts so the seal and clearance can be checked." },
      { question: "Can I quote several connector models together?", answer: "Yes. List the model or drawing number, quantity and packaging for each item. Mark which plugs, sockets and accessories must work together so the sample review covers the complete assembly." },
    ],
  },
  {
    slug: "brass-quick-connector-supplier",
    eyebrow: "Garden hose quick connectors",
    title: "Brass quick connectors built for repeat hose changes.",
    seoTitle: "Brass Quick Connector Supplier for OEM Programs",
    description: "B2B sourcing page for brass garden hose quick connectors, water-stop fittings and compatible adapters with OEM packaging support.",
    lead: "For distributors and private-label buyers, a quick-connector range needs clear compatibility, durable materials and a simple selection story. Start with the connections your customers use most.",
    image: "/images/products/brass-connectors.webp",
    productSlugs: ["brass-connector-set-3601", "brass-quick-connector-3603", "brass-quick-connector-3604"],
    benefits: [
      { title: "Fast-connect assortment", text: "Combine standard quick connectors with water-stop versions, tap adapters and hose-end fittings for an easy-to-understand range." },
      { title: "Buyer-focused specification", text: "Confirm connection size and intended watering equipment before selecting the product mix for your target market." },
      { title: "Private-label presentation", text: "Coordinate labels, inserts and pack format with the rest of your watering assortment." },
    ],
    specificationPoints: ["Hose size and target connector system", "Standard connector or water-stop requirement", "Compatible nozzle, sprinkler or tap adapter", "Packaging artwork and barcode needs", "Forecast quantity"],
    faqs: [
      { question: "What is a water-stop quick connector?", answer: "A water-stop connector is designed to help stop or reduce water flow when a compatible accessory is disconnected. Confirm the intended connector system before ordering." },
      { question: "Can quick connectors be packed in sets?", answer: "Yes. Let us know the desired combination, for example connector plus adapter, and the required retail or bulk-pack format." },
      { question: "How do I request specifications?", answer: "Use the enquiry form and include product references, target market, connection size and expected quantity. Our team will review the appropriate options." },
    ],
  },
  {
    slug: "hose-splitter-supplier",
    eyebrow: "2-way & 4-way hose splitters",
    title: "Brass hose splitters for multi-zone watering programs.",
    seoTitle: "Brass Hose Splitter Supplier | 2-Way and 4-Way",
    description: "Source two-way and four-way brass hose splitters for garden taps, irrigation zones and greenhouse watering programs with B2B enquiry support.",
    lead: "Hose splitters make it easier to run multiple watering lines from one tap. For an effective product program, confirm the outlet count, flow-control layout and connection standard first.",
    image: "/images/products/hose-splitters.webp",
    productSlugs: ["brass-4-way-hose-splitter-3201", "brass-4-way-hose-splitter-3211", "brass-two-way-splitter-3672a"],
    benefits: [
      { title: "Choice by use case", text: "Select two-way or four-way configurations based on lawn zones, greenhouse lines, outdoor taps or other watering layouts." },
      { title: "Clear assortment planning", text: "Pair splitters with compatible connectors, shut-off valves and watering accessories to make cross-selling easier." },
      { title: "Practical OEM enquiry", text: "Share your handle, finish, packaging and volume requirements so we can assess the appropriate product configuration." },
    ],
    specificationPoints: ["Required outlet count", "Tap inlet and hose connection standard", "Independent flow-control requirement", "Target user and market", "Packaging, quantity and timing"],
    faqs: [
      { question: "Should I choose a 2-way or 4-way hose splitter?", answer: "Choose the outlet count according to the number of watering lines the user needs to control. Confirm the tap and hose connections as part of the product review." },
      { question: "Can hose splitters be supplied with matching fittings?", answer: "A coordinated product enquiry can include compatible connectors, adapters and shut-off components. Provide the required combination or a reference image." },
      { question: "Are these products available for OEM packaging?", answer: "Yes. Ask about packaging format, label requirements and expected quantity when you submit your enquiry." },
    ],
  },
  {
    slug: "oem-garden-tools-supplier",
    eyebrow: "OEM garden tools supplier",
    title: "Garden tools and watering products for private-label programs.",
    description: "CIXI LINHAO supports B2B buyers sourcing garden tools, watering products and brass fittings with practical OEM and private-label packaging coordination.",
    lead: "Bring together garden hand tools, watering accessories and brass fittings in a coherent program for your retail, distribution or promotional channel. Start with the user, market and product mix.",
    image: "/images/products/garden-tool-kits.webp",
    productSlugs: ["garden-tool-kits", "stainless-garden-hand-tools", "brass-quick-connectors"],
    benefits: [
      { title: "Coordinated product categories", text: "Build a range that combines hand tools, tool kits, sprinklers, nozzles, splitters and brass hose components." },
      { title: "Clear brief, faster response", text: "A useful enquiry includes the target market, reference products, expected quantity, packaging direction and delivery window." },
      { title: "Private-label support", text: "Discuss logo placement, color direction, labels, barcodes and package format before sampling or final quotation." },
    ],
    specificationPoints: ["Target country and sales channel", "Product categories and reference items", "Brand, color and packaging requirements", "Expected volume and launch timing", "Relevant testing or documentation needs"],
    faqs: [
      { question: "Can I combine garden tools and watering products in one enquiry?", answer: "Yes. A mixed-category brief helps us understand the full assortment and identify which product specifications or packaging requirements should be reviewed together." },
      { question: "What should I provide for an OEM garden tools enquiry?", answer: "Include product references, target market, expected quantity, packaging preference, brand information and desired delivery timing." },
      { question: "Can I request samples before placing an order?", answer: "Tell us which products you need to evaluate and the intended market. We can discuss suitable sample and specification-review steps." },
    ],
  },
];
