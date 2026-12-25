import type { Product } from "./products";

type Review = Pick<Product, "detailHeading" | "seoTitle" | "seoDescription" | "procurementIntro" | "buyerGuide" | "summary">;

// The catalogue gives size ranges, not a thread specification for either end.
export const brassFittingReviews: Partial<Record<string, Review>> = {
  "LH-3619": {
    detailHeading: "LH-3619 Brass Female Nipple Adapter",
    seoTitle: "Brass Female Nipple Adapter 3/4″–1″ | LH-3619",
    seoDescription: "Review the LH-3619 brass female nipple adapter. Check thread gender, pitch and sealing faces before specifying a custom GHT to NPT conversion.",
    summary: "Brass female nipple adapter, listed at 3/4″–1″. The range does not assign a thread or size to either end.",
    procurementIntro: "Use LH-3619 as a starting point when you need a female connection. If you are replacing a nipple that threads into a pump or tap, photograph both the old part and the port it fits. We need to know what stays on the equipment.",
    buyerGuide: {
      heading: "Is LH-3619 a 3/4″ GHT to 1″ NPT adapter?",
      introduction: "Not confirmed. The catalogue entry on page 17 gives a size range, not a GHT-to-NPT specification. For a conversion, start with the parts you need to join.",
      checklist: [
        "Label the two existing connections A and B. Identify internal or external threads on each.",
        "Record thread markings, pitch and taper. Include a face view showing any washer or seat.",
        "Check that there is space to turn the adapter. If both parts are fixed, flag that in the quote request.",
      ],
      guideHref: "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide#measure-thread",
      guideLabel: "Identify a mating thread with a caliper",
      relatedLinks: [{ href: "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide#choose-ends", label: "Choose the ends of a custom 3/4″ GHT adapter" }],
    },
  },
  "LH-3681": {
    detailHeading: "LH-3681 Brass Female Hose Barb",
    seoTitle: "Brass Female Hose Barb 5/8″–3/4″ | LH-3681",
    seoDescription: "Replacing a garden hose end? Compare the LH-3681 brass female hose barb with your hose bore, wall and faucet connection before requesting a sample.",
    summary: "Female brass hose barb for hose-end repair enquiries. The 5/8″–3/4″ listing is not a confirmed thread size.",
    procurementIntro: "If you are keeping a faucet with an external thread, the new hose end needs a matching female thread. Check the cut hose and the faucet separately before choosing LH-3681.",
    buyerGuide: {
      heading: "What does the 5/8″ mark on my hose tell me?",
      introduction: "It may identify the hose bore. It does not specify the faucet thread or how the barb will grip your hose.",
      checklist: [
        "Measure the relaxed hose inside and outside diameters at a clean, undamaged end.",
        "Send the hose material and retention method, including any existing clamp or nut.",
        "Show the faucet outlet from the side and end. Include the thread marking and the face where the seal sits.",
      ],
      guideHref: "/resources/garden-hose-size-vs-thread-size#hose-repair-end",
      guideLabel: "Match the repair end to your faucet or nozzle",
      relatedLinks: [{ href: "/products/brass-female-connector-3682", label: "Compare another female barb: LH-3682" }],
    },
  },
  "LH-3682": {
    detailHeading: "LH-3682 Brass Female Hose Barb",
    seoTitle: "Brass Female Hose Barb | LH-3682 Replacement Fit",
    seoDescription: "Compare LH-3682 with LH-3681 for a replacement brass hose barb. Check insertion length, barb profile and female thread before substituting parts.",
    summary: "Brass female hose barb, listed at 5/8″–3/4″. Compare with your current hose end or a mating sample.",
    procurementIntro: "Replacing an existing barb? A sample of the old fitting and a short piece of the hose help us compare the grip and engagement even if the original drawing is unavailable.",
    buyerGuide: {
      heading: "Can LH-3682 replace LH-3681?",
      introduction: "Both appear on catalogue page 18 with the same size range, but the catalogue does not state the difference between them. A shared label alone cannot establish fit.",
      checklist: [
        "Compare the largest rib diameter and the usable insertion length on the part drawings.",
        "Check the space for the retaining hardware against the hose wall and available straight length.",
        "Match the female thread and seat to the existing male connection. Review a fitted sample before substitution.",
      ],
      guideHref: "/resources/garden-hose-size-vs-thread-size#hose-repair-end",
      guideLabel: "Check which end needs replacement",
      relatedLinks: [{ href: "/products/brass-female-connector-3681", label: "Review the LH-3681 repair checklist" }],
    },
  },
};
