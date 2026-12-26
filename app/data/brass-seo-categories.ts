import type { BrassProductCategory } from "./products";

export type BrassSeoCategory = {
  slug: string;
  category: BrassProductCategory;
  label: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  introduction: string;
  updatedAt?: string;
  customBrief?: string;
  buyerQuestions: string[];
  selectionGuide?: {
    heading: string;
    introduction: string;
    options: { heading: string; description: string; href?: string; linkLabel?: string }[];
  };
  relatedResources?: { href: string; label: string; description: string }[];
  modelComparison?: {
    heading: string;
    note: string;
    models: { code: string; role: string; confirm: string }[];
    alternative: { question: string; href: string; label: string };
  };
  faqs?: { question: string; answer: string }[];
};

export const brassSeoCategories: BrassSeoCategory[] = [
  {
    slug: "brass-quick-connectors",
    updatedAt: "2026-12-13",
    customBrief: "For a custom brass quick connector, send the mating nipple or accessory and the hose-side connection. Identify the locking arrangement, water-stop requirement, seal location and space available for the grip. Approve the complete mating pair as part of sample review.",
    category: "Brass Quick Connectors",
    label: "Brass Quick Connectors",
    h1: "Brass Garden Hose Quick Connect Fittings",
    metaTitle: "Brass Garden Hose Quick Connect Fittings & Sets",
    metaDescription: "Compare brass garden hose quick connectors, water-stop fittings and sets. Match 1/2-inch and 3/4-inch LH models to your hose and accessory for an OEM quote.",
    introduction: "Changing a nozzle for a sprinkler? Choose the hose-side connector first, then match the plug on each tool. For a garden hose quick connect set, specify how many hoses and accessories need to connect.",
    buyerQuestions: ["What are the mating socket and nipple profiles, insertion depth and locking arrangement?", "Does the hose-side interface require hose ID/OD dimensions or a specified thread?", "Is water-stop operation required, and with which mating accessory?", "Where does the connection seal, and what seal material and operating conditions are required?", "What sample checks, quantity, finish, marking and packaging must be agreed?"],
    modelComparison: {
      heading: "Single fitting, water stop or connector set?",
      note: "For one hose and three tools, you might need one socket and three matching plugs. List those quantities separately. A set name alone does not specify the pack contents or guarantee a fit.",
      models: [
        { code: "LH-3603", role: "Quick connector", confirm: "For a replacement, send a side view of the mating plug and the dimensions of its locking groove." },
        { code: "LH-3604", role: "Quick connector", confirm: "Check the hose bore and outside diameter. For a threaded attachment, identify the thread separately." },
        { code: "LH-3604Z", role: "Water-stop connector", confirm: "Check that the tool opens the stop when connected. Agree how to check shut-off on release." },
        { code: "LH-3610", role: "Female / male connector set", confirm: "Identify which half stays on the hose. Mark the hose and tool connections on a sketch of the assembled pair." },
        { code: "LH-3616", role: "Female connector set", confirm: "List the components required per pack. Send the existing socket or plug profile to check the mating end." },
      ],
      alternative: { question: "Need to stop water without disconnecting the tool?", href: "/products/categories/brass-shut-off-valves", label: "Compare manual hose shut-off valves" },
    },
    selectionGuide: {
      heading: "Choose the connection job before choosing the connector.",
      introduction: "Separate the quick-release interface from the hose or threaded attachment behind it. Nominal size, a brass body or similar appearance cannot establish that two quick-connect systems mate correctly.",
      options: [
        { heading: "Routine hose and accessory changes", description: "Start with LH-3603 or LH-3604 as catalogue references. Send the mating nipple or watering accessory so the locking and sealing interfaces can be reviewed together. Define hose-side dimensions separately.", href: "/products/brass-quick-connector-3603", linkLabel: "Review LH-3603" },
        { heading: "Water-stop configuration", description: "LH-3604Z is identified as a water-stop connector. Agree how the intended accessory opens the mechanism, how disconnect behaviour is checked and the permitted operating conditions during sample approval. It is not a substitute for an independently specified shut-off valve.", href: "/products/brass-water-stop-connector-3604z", linkLabel: "Review LH-3604Z" },
        { heading: "Custom or replacement mating pair", description: "For an OEM assembly or replacement part, provide both mating components or dimensioned drawings. Specify locking geometry, seal arrangement, clearance and the attachment at the opposite end. A brand name alone is not a compatibility specification.", href: "/capabilities#custom-options", linkLabel: "Prepare a custom connector specification" },
      ],
    },
    relatedResources: [
      { href: "/resources/garden-hose-quick-connectors-flow-water-stop", label: "Quick Connector Flow: Open-Flow vs Water-Stop", description: "Separate nominal size, internal passage and mating compatibility; prepare a repeatable sample comparison before an OEM order." },
      { href: "/resources/why-garden-hose-connectors-leak", label: "Garden Hose Connector Leak Checks", description: "Separate thread fit, seal contact and hose-end issues when reviewing an assembly." },
      { href: "/products/categories/brass-hose-adapters", label: "Need a Threaded Adapter Instead?", description: "If the job is to change thread standard, size or gender, specify the two threaded ends rather than selecting by quick-release appearance." },
      { href: "/capabilities#project-process", label: "Drawing-to-Sample Approval Process", description: "Agree the technical file, sample checks and production acceptance criteria for your custom brass connector." },
    ],
    faqs: [
      { question: "Are all brass garden hose quick connectors interchangeable?", answer: "No universal compatibility is claimed. Match the socket and nipple profile, locking geometry, insertion depth and seal location. Submit the actual mating components or drawings for review, then approve the complete assembly rather than an isolated connector." },
      { question: "Does a 3/4-inch catalogue size mean 3/4-inch GHT?", answer: "Not by itself. The catalogue lists nominal sizes for these references but does not confirm a thread standard. State whether the number describes a hose or threaded interface; identify any thread by standard, size, pitch, gender and sealing method. Do not assume GHT, BSP or NPT from the nominal size." },
      { question: "How do LH-3604 and LH-3604Z differ?", answer: "Both have a 1/2-inch catalogue nominal size, while LH-3604Z is specifically identified as a water-stop connector. Detailed geometry, actuation, seals and operating limits require confirmation for the selected assembly. The shared nominal size is not proof that their mating interfaces are identical." },
      { question: "What should a buyer check during sample approval?", answer: "Agree dimensions, locking engagement, seal location, connection and disconnection checks, water-stop behaviour where applicable, and any required leak or retention checks. Define the test conditions and acceptance criteria for the intended application before testing; no universal pressure, flow or cycle-life rating is implied." },
      { question: "Can I request OEM brass quick connectors from a sample?", answer: "Cixi Linhao Metal Product Co., Ltd. reviews drawings, samples and specifications for custom projects. Include the mating pair, hose attachment, material, finish, expected quantity, target market and packaging requirements. Feasibility, sample terms, MOQ and delivery timing are confirmed for the specific quotation." },
    ],
  },
  {
    slug: "brass-hose-adapters",
    updatedAt: "2026-12-25",
    customBrief: "Specify a custom brass hose adapter as two separate interfaces: end A and end B. For each end, provide thread standard, size, pitch, male/female orientation and sealing surface. Include overall length, wrench access and bore requirements on the drawing.",
    category: "Brass Threaded Adapters",
    label: "Brass Hose Adapters",
    h1: "Custom Brass Garden Hose Adapters",
    metaTitle: "Brass Garden Hose Adapters | Custom GHT to NPT",
    metaDescription: "Compare brass hose adapters, see a sample with two female ends and prepare a separate drawing request for a 1-inch female GHT to 1-inch male NPT adapter.",
    introduction: "Matching a garden hose to a tap, reel or pipe port? Start with the two parts you need to join. Compare the brass LH references below, or send both mating ends for a custom adapter quote if the catalogue does not list your combination.",
    buyerQuestions: ["Which end mates with the hose, and which with the tap or pipe?", "What standard, nominal size and gender does each mating part have?", "Does the fitting need a fixed body or a swivel, and where must it seal?", "What brass grade, finish and order quantity should the quotation cover?"],
    relatedResources: [
      { href: "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide", label: "GHT to NPT: 3/4-inch and 1-inch selection guide", description: "Distinguish hose diameter from pipe thread size, identify male and female ends and check how each joint seals." },
      { href: "/resources/brass-aluminum-garden-hose-fittings-stuck", label: "Brass and aluminum fittings stuck together?", description: "Review mating materials, brass inserts and a sample-approval checklist before specifying a replacement adapter." },
    ],
    faqs: [
      { question: "Is LH-3619 a confirmed 3/4-inch GHT to 1-inch NPT brass adapter?", answer: "No. The catalogue identifies a brass female nipple adapter with a 3/4-inch to 1-inch nominal size entry. It does not assign those sizes or thread standards to individual ends. Send the mating-part specifications for review before selecting it." },
      { question: "Can I quote a brass version of an aluminum NH adapter?", answer: "Yes, as a custom project for review. Reference the aluminum LH code, specify brass and identify the required thread and gender on each end. The aluminum reference does not establish a brass stock model, seal design or working pressure." },
    ],
  },
  {
    slug: "brass-hose-couplings",
    updatedAt: "2026-12-13",
    customBrief: "Send a hose cross-section or a short length of hose with the mating fitting. Mark the bore, outside diameter, retention method and seal location. Include the pull-off and leak test requirements, order quantity and packaging for each size.",
    category: "Brass Hose Couplings",
    label: "Brass Hose Couplings",
    h1: "Brass Garden Hose Couplings & Repair Fittings",
    metaTitle: "Brass Garden Hose Couplings & Repair Fittings",
    metaDescription: "Joining two hoses or replacing a damaged end? Compare brass hose barbs and aluminum repair sets by size and fitting type. Request a quote by LH model.",
    introduction: "Matching male and female garden hose ends can connect directly. For a damaged end, choose a replacement coupling that fits both the hose bore and the thread on the part it connects to.",
    buyerQuestions: ["Which end needs replacing, and what does it connect to?", "What are the hose inside and outside diameters?", "How is the hose secured to the fitting?", "Which thread and sealing surface are on the mating part?"],
    faqs: [
      { question: "Can a 5/8-inch garden hose have a 3/4-inch fitting?", answer: "Yes. For example, 5/8 inch can describe the inside diameter of the hose while 3/4 inch GHT identifies the thread at the end. Record both separately. A catalogue size range alone does not establish either end’s thread." },
      { question: "How do I tell a male hose end from a female one?", answer: "A male end has threads on the outside. A female end has threads on the inside and may have a flat washer. Check the sealing face as well as the thread before choosing a replacement." },
      { question: "What is the difference between LH-3681 and LH-3682?", answer: "Both are listed as female brass hose barbs in the same size range. The catalogue does not specify the dimensional difference. Send the existing fitting or a drawing so we can compare the barb profile, thread and available space." },
      { question: "Can I replace a brass hose barb with an aluminum repair set?", answer: "Do not assume the parts are interchangeable. Compare the hose bore, wall thickness, retention hardware, mating threads and sealing surfaces. Check a sample on the intended hose before approving a material change." },
    ],
  },
  {
    slug: "brass-elbow-fittings",
    updatedAt: "2026-10-20",
    customBrief: "For a custom brass elbow, mark the required angle, centreline distances and clearance envelope. Define both thread interfaces and confirm whether the connection must remain fixed or rotate. These details help prevent a correctly threaded part from fouling the surrounding assembly.",
    category: "Brass Elbow Fittings",
    label: "Brass Elbow Fittings",
    h1: "Brass Elbow Fittings for Garden Hose Routing",
    metaTitle: "Custom Brass Elbow Fittings for Garden Hose Routing",
    metaDescription: "Review 90-degree brass elbow fittings for compact garden hose routing. Confirm thread standard, centreline dimensions, clearance, seal and mating parts.",
    introduction: "Elbow fittings solve direction and clearance constraints. A useful quotation needs the thread at each interface plus the centreline, overall envelope and installation clearance.",
    buyerQuestions: ["What angle and centreline dimensions are required?", "How much installation clearance is available?", "What thread and seal apply at each end?", "Must the body swivel or remain fixed?"],
  },
  {
    slug: "brass-hose-splitters",
    updatedAt: "2026-12-13",
    customBrief: "For an OEM brass hose splitter, specify outlet count, each inlet/outlet connection, branch spacing and any individual shut-off controls. Provide the tap installation space and intended hose layout. A plain Y fitting such as LH-3672A does not include independent outlet valves.",
    category: "Brass Hose Splitters",
    label: "Brass Hose Splitters",
    h1: "Brass Garden Hose Splitters: 2-Way & 4-Way",
    metaTitle: "Brass Garden Hose Splitters | 2-Way Y & 4-Way Manifolds",
    metaDescription: "Compare a plain brass Y splitter, a two-handle model and a 4-way garden hose manifold. Check tap fit, outlet spacing and control requirements for an OEM quote.",
    introduction: "Choose a garden hose splitter by how many lines share the tap and which ones need to stop separately. Compare a plain Y, a two-handle Y and a four-outlet manifold for import, distribution and private-label programs.",
    modelComparison: {
      heading: "Do both hoses need to run together?",
      note: "A plain Y divides the supply but cannot close one branch. For a timer on one side and a hand hose on the other, check that the timer clears the adjacent hose and leaves room to operate the handles.",
      models: [
        { code: "LH-3672A", role: "2-way Y, no outlet valves", confirm: "For two open branches or separate downstream valves. This model also has a 1/2 in GHT option alongside 3/4 in GHT. Specify each port." },
        { code: "LH-3101", role: "2-way Y, two handles", confirm: "For separate control, specify which branch must close while the other runs. Confirm that operation on the sample." },
        { code: "LH-3201", role: "4-way manifold, four handles", confirm: "The outer outlets angle outwards. Measure the available width and the widest timer or coupling on each branch." },
      ],
      alternative: { question: "Only one hose needs to stop?", href: "/products/categories/brass-shut-off-valves", label: "See in-line brass shut-off valves" },
    },
    buyerQuestions: ["How many outlets does the watering layout require?", "What size and thread apply to the inlet and every outlet?", "Which outlets require individual flow control?", "What sample, inspection and packaging requirements must be approved?"],
    selectionGuide: {
      heading: "Choose outlet count before requesting a sample.",
      introduction: "Outlet count is a layout decision, not a quality grade. Match the splitter to the number of simultaneous watering lines, available tap clearance and required controls, then confirm every mating connection.",
      options: [
        {
          heading: "2-way brass hose splitter",
          description: "Use when one compatible garden tap needs to feed two hose lines. LH-3672A is a plain Y fitting, not an independently valved splitter. It has confirmed 1/2 in and 3/4 in GHT options, MOQ 500 pcs and samples available. If each branch must shut off separately, request a valved configuration or separate valves.",
          href: "/products/brass-two-way-splitter-3672a",
          linkLabel: "Review LH-3672A specifications",
        },
        {
          heading: "Two hoses with separate control",
          description: "Start with the LH-3101 two-handle layout. If a timer stays connected to one branch, send its width and the clearance to the tap wall. Agree on a shut-off check for each branch with the other outlet open.",
          href: "/products/brass-2-way-hose-splitter-3101",
          linkLabel: "Inspect the LH-3101 Y layout",
        },
        {
          heading: "4-way garden hose splitter",
          description: "For a four-line layout, mark which outlets run at the same time and the flow required at each tool. A manifold adds connection points, not supply capacity. Check the hose paths at the two angled outlets before ordering.",
          href: "/products/brass-4-way-hose-splitter-3201",
          linkLabel: "Inspect the LH-3201 manifold",
        },
      ],
    },
    relatedResources: [
      {
        href: "/resources/choosing-a-garden-hose-splitter",
        label: "2-Way vs 4-Way Hose Splitter Buyer Guide",
        description: "Compare outlet count, source flow, valve spacing and installation requirements before selecting a sample.",
      },
      {
        href: "/resources/garden-hose-splitter-leaking-diagnostic-guide",
        label: "Garden Hose Splitter Leak Diagnostic Guide",
        description: "Separate inlet, body, branch, valve and outlet leak locations before defining inspection requirements.",
      },
    ],
    faqs: [
      {
        question: "Does a brass 2-way Y splitter control each hose independently?",
        answer: "A plain Y fitting such as LH-3672A divides the connection but has no individual outlet shut-off valves. Specify a valved splitter or separate shut-off valves when either hose needs independent control. Available flow also depends on the water supply and downstream hoses, not just the outlet count.",
      },
      {
        question: "Should a buyer choose a 2-way or multi-way brass hose splitter?",
        answer: "Choose the outlet count from the actual watering layout, available tap clearance and required controls. A 2-way splitter serves two planned hose lines; a multi-way configuration is considered when the layout requires more outlets.",
      },
      {
        question: "Which GHT sizes are confirmed for the LH-3672A 2-way splitter?",
        answer: "LH-3672A has confirmed 1/2 in and 3/4 in GHT options. The required size must be assigned to the tap-side inlet and each outlet so the mating parts can be reviewed before quotation.",
      },
      {
        question: "What should an OEM hose splitter enquiry include?",
        answer: "Send the outlet count, inlet and outlet connections, target market, mating parts, required controls, installation clearance, target quantity, packaging requirements and any sample-inspection criteria.",
      },
      {
        question: "How should a leaking splitter be evaluated?",
        answer: "First identify whether the leak is at the tap inlet, body or seam, branch or valve area, outlet, or downstream hose coupling. Each location requires a different compatibility and inspection check.",
      },
    ],
  },
  {
    slug: "brass-shut-off-valves",
    updatedAt: "2026-12-13",
    customBrief: "For a custom brass hose shut-off valve, provide both end connections, the handle operating envelope, sealing requirements and intended fluid and operating conditions. Agree the inspection method and acceptance criteria before approving production; pressure ratings are model-specific.",
    category: "Brass Shut-Off Valves",
    label: "Brass Shut-Off Valves",
    h1: "Brass Garden Hose Shut-Off Valves",
    metaTitle: "Brass Garden Hose Shut-Off Valves | Straight & Angled",
    metaDescription: "Compare three brass hose shut-off valve layouts for hose ends and tight tap spaces. Check handle clearance, both connections and bore before an OEM quote.",
    introduction: "A brass garden hose shut-off valve lets you stop one water line while the hose stays connected. Start with the direction the hose needs to leave the tap, then check whether you can reach the handle with both fittings installed.",
    modelComparison: {
      heading: "Where will the valve handle turn?",
      note: "These three valves all carry a 3/4-inch catalogue label. The photos show different body shapes and handle positions. The label gives neither the thread standard nor the internal opening.",
      models: [
        { code: "LH-3001", role: "Straight body, handle by the collar", confirm: "At a hose end, check that your fingers can turn the handle without catching the hose coupling." },
        { code: "LH-3010", role: "Straight body, handle near the exposed thread", confirm: "If the collar is hard to reach, compare the handle position with LH-3001. Measure the available length including the nozzle." },
        { code: "LH-3017", role: "Right-angle body", confirm: "For a change of direction near a wall, sketch the hose exit and show the space for turning the side lever." },
      ],
      alternative: { question: "Need to control two or four lines at one tap?", href: "/products/categories/brass-hose-splitters", label: "Compare hose splitter layouts" },
    },
    buyerQuestions: ["Where will the valve be installed?", "What are the inlet and outlet connections?", "What handle shape and operating direction are required?", "What seal and finish requirements apply?"],
    selectionGuide: {
      heading: "Choose the connection and control requirement before ordering.",
      introduction: "Shortlist a brass garden hose shut-off valve by its connection, installation space and control function. This category also includes pressure-regulator references; they are not interchangeable with shut-off valves.",
      options: [
        {
          heading: '3/4" is the catalogue nominal size, not a confirmed thread.',
          description: 'The listed brass shut-off valves and pressure regulators have a 3/4" catalogue nominal size. The catalogue does not specify their thread standard. Do not assume GHT, NPT or BSP compatibility from that size alone. For each end, supply the standard, size, male/female connection and sealing arrangement, or a drawing of the mating part.',
          href: "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide",
          linkLabel: "Check hose and pipe thread identification",
        },
        {
          heading: "Separate shut-off selection from pressure regulation.",
          description: "Use the shut-off valve references when specifying an on/off control requirement. LH-6601 is catalogued as a brass pressure regulator with a pressure gauge; LH-6601NP is catalogued as a nickel-plated brass pressure regulator. These labels do not establish a pressure range or regulation performance. Confirm the required function and acceptance criteria before selecting a model.",
        },
        {
          heading: "Approve operating conditions with the sample.",
          description: "For an OEM quotation, provide the fluid, required pressure and temperature range, handle clearance, flow requirement and intended installation. Agree seal material, inspection method and sample acceptance criteria before production. Pressure rating, full-flow performance, drinking-water suitability and cross-brand fit are not confirmed by the catalogue photographs.",
          href: "/capabilities#project-process",
          linkLabel: "Review the drawing-to-sample approval process",
        },
      ],
    },
    faqs: [
      {
        question: "Does a 3/4-inch brass hose shut-off valve have a 3/4-inch bore?",
        answer: "The nominal size does not tell you the bore. If flow matters, request a drawing that shows the smallest open passage and agree on a flow test with your hose and nozzle. Confirm the thread at each end separately.",
      },
      {
        question: "Is a hose shut-off valve the same as a water-stop quick connector?",
        answer: "A manual valve lets you stop the water while the tool stays connected. A water-stop quick connector is designed to stop water when the tool is removed. Choose according to when the water needs to stop.",
      },
      {
        question: "What should I send for a custom hose-end valve quote?",
        answer: "Send a photo or drawing of both mating parts, the space available for the handle, the required thread and sealing method at each end, working conditions, order quantity and packaging. For a ball valve, specify the ball design and bore you require rather than choosing from a handle photo.",
      },
    ],
  },
  {
    slug: "brass-hose-nozzles",
    category: "Brass Nozzles",
    label: "Brass Hose Nozzles",
    h1: "Brass Hose Nozzles & Spray Components",
    metaTitle: "Brass Hose Nozzles & Spray Components",
    metaDescription: "Brass twist hose nozzles and spray components for watering and cleaning. Confirm connection, spray adjustment, finish, branding and retail packaging.",
    introduction: "Nozzle selection depends on the hose connection, required spray adjustment and user interface. Retail projects should also define branding, artwork and packaging.",
    buyerQuestions: ["What hose connection is required?", "Which spray or flow adjustment is needed?", "What grip, finish or branding should be used?", "Is bulk, retail or private-label packaging required?"],
  },
  {
    slug: "hose-reel-brass-fittings",
    updatedAt: "2026-10-20",
    customBrief: "For a custom hose-reel brass fitting, send the reel-side assembly and hose-side connection drawing. Mark the rotation axis, installation envelope and required swivel movement. Confirm the seal arrangement and operating conditions with the mating components before sample approval.",
    category: "Hose Reel Brass Fittings",
    label: "Hose Reel Brass Fittings",
    h1: "Hose Reel Brass Fittings & Swivel Elbows",
    metaTitle: "Custom Hose Reel Brass Fittings & Swivel Elbows",
    metaDescription: "Hose reel brass fittings and 360-degree swivel elbows for water-inlet assemblies. Confirm interfaces, dimensions, rotation, seal and application.",
    introduction: "Hose reel inlet fittings must align with the reel, hose and rotating seal arrangement. Provide the mating components, envelope dimensions and operating conditions for engineering review.",
    buyerQuestions: ["What reel-side and hose-side interfaces are required?", "What rotation and installation clearance are needed?", "What dimensions control alignment?", "What seal material and operating conditions apply?"],
  },
];

export const getBrassSeoCategoryBySlug = (slug: string) =>
  brassSeoCategories.find((item) => item.slug === slug);

export const getBrassSeoCategoryByName = (category: BrassProductCategory) =>
  brassSeoCategories.find((item) => item.category === category);

