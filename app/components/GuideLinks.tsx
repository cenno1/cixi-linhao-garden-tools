import styles from "./GuideLinks.module.css";

export const featuredGuides = [
  {
    slug: "garden-hose-size-vs-thread-size",
    title: "Hose size vs. thread size",
    detail: "Measure the hose bore, outside diameter and fitting threads separately.",
  },
  {
    slug: "ght-to-npt-brass-adapter-3-4-1-inch-guide",
    title: "GHT, NPT or BSP?",
    detail: "Identify both ends and compare eight 3/4″ GHT to NPT adapter combinations.",
  },
  {
    slug: "garden-hose-quick-connectors-flow-water-stop",
    title: "Open flow or water stop?",
    detail: "Compare the LH-3604 and LH-3604Z sockets with a manual shut-off valve.",
  },
] as const;

export function GuideLinks() {
  return (
    <nav className={styles.links} aria-label="Hose fitting selection guides">
      {featuredGuides.map(({ slug, title, detail }) => (
        <a key={slug} href={`/resources/${slug}`}>
          <strong>{title} <span aria-hidden="true">→</span></strong>
          <span>{detail}</span>
        </a>
      ))}
    </nav>
  );
}
