import Link from "next/link";
import { ThreadMeasurement } from "./ThreadMeasurement";
import styles from "./FittingGuide.module.css";

export const adapterGuideSlug = "ght-to-npt-brass-adapter-3-4-1-inch-guide";
export const adapterClip = {
  title: "A closer look at LINHAO’s custom 1-inch GHT × 1-inch NPT brass adapter",
  src: "/videos/custom-brass-1in-ght-1in-npt.mp4",
  poster: "/images/products/custom-brass-1in-ght-1in-npt-body.jpg",
  description: "A hand turns the ridged collar on the hexagonal brass body, then shows the black washer and the internal threads at the opposite end.",
};

const quote = (reference: string) => `/contact?product=${encodeURIComponent(reference)}#quote-form`;
const ends = ["female", "male"] as const;
const mate = { female: "male", male: "female" } as const;

export function AdapterSelectionGuide() {
  return (
    <>
      <section id="thread-chart" aria-labelledby="thread-chart-title">
        <span className="eyebrow">Identify the port</span>
        <h2 id="thread-chart-title">Is it GHT, NPT or BSP?</h2>
        <p><strong>3/4″ GHT does not fit 3/4″ NPT.</strong> The hose thread is straight and has 11.5 threads per inch (TPI). The pipe thread tapers and has 14 TPI. If you only know the size printed on the hose, <Link href="/resources/garden-hose-size-vs-thread-size" prefetch={false}>check what that size measures</Link> first.</p>
        <table className={styles.chart}>
          <caption>Thread identification for hose and pipe adapters</caption>
          <thead><tr><th scope="col">Thread</th><th scope="col">TPI</th><th scope="col">What to check</th></tr></thead>
          <tbody>
            <tr><th scope="row">3/4″ GHT</th><td>11.5</td><td>Straight garden hose thread. Check the washer and flat mating face.</td></tr>
            <tr><th scope="row">3/4″ NPT</th><td>14</td><td>Tapered pipe thread, 60° profile. Confirm the port calls for NPT.</td></tr>
            <tr><th scope="row">1″ NPT</th><td>11.5</td><td>Same pitch as 3/4″ GHT, different diameter and taper.</td></tr>
            <tr><th scope="row">3/4″ BSPP</th><td>14</td><td>Parallel, 55° profile (ISO 228-1). Identify the separate seal and its seat.</td></tr>
            <tr><th scope="row">3/4″ BSPT</th><td>14</td><td>Tapered, 55° profile (ISO 7-1). Confirm the specified mating thread.</td></tr>
          </tbody>
        </table>
        <p><strong>What if the gauge reads 14 TPI?</strong> At 3/4″, both NPT and BSPT are tapered and share that pitch. Their thread angles differ. At 1″, BSPP and BSPT use 11 TPI, not the 11.5 of 1″ NPT. Verify the full designation on the drawing before ordering.</p>
        <p><strong>Does NPTF mean female NPT?</strong> No. NPTF identifies a Dryseal pipe thread, not the gender. For example, the <a href="https://cdn.midlandindustries.com/public/pdf/MAF_USAGARDEN.pdf#page=3">Mid-America Fittings catalogue, p. 41</a> lists both male and female NPTF ends. Keep the final F on the drawing and specify male or female separately.</p>
        <p>If the port is marked NPTF or BSP, or the standard is unknown, skip the NPT selector. <a href={quote("Custom brass adapter: verify NPTF, BSP or an unidentified port — review both ends")} rel="nofollow">Send the port marking, measurements and seal detail</a> for review.</p>
      </section>

      <ThreadMeasurement />

      <section id="choose-ends" aria-labelledby="adapter-choice-title">
        <span className="eyebrow">01 / Standard garden hose</span>
        <h2 id="adapter-choice-title">Which GHT to NPT adapter do I need?</h2>
        <p>Start with the two parts you already have. Outside threads are male; inside threads are female. The adapter needs the opposite gender at each end. For example, a female 3/4″ GHT hose and a female 1″ NPT port need a <strong>3/4″ male GHT × 1″ male NPT</strong> adapter.</p>
        <p>Use the table only for a confirmed <strong>3/4″ GHT</strong> hose connection. Choose the row for your existing parts and the column for your NPT size. Select a configuration to put both adapter ends into your quote request.</p>
        <table id="adapter-matrix">
          <caption>Brass adapter configurations for quotation, not stock listings</caption>
          <thead>
            <tr>
              <th scope="col">Your existing ends</th>
              <th scope="col">For 3/4″ NPT</th>
              <th scope="col">For 1″ NPT</th>
            </tr>
          </thead>
          <tbody>
            {ends.flatMap((hose) => ends.map((pipe) => (
              <tr key={hose + pipe} data-hose={hose} data-pipe={pipe}>
                <th scope="row">
                  <span>Hose: {hose}</span>
                  <span>Pipe: {pipe}</span>
                </th>
                {["3/4", "1"].map((size) => {
                  const spec = `3/4-inch GHT ${mate[hose]} x ${size}-inch NPT ${mate[pipe]}`;
                  return (
                    <td key={size}>
                      <a href={quote(`Custom brass adapter: ${spec} — drawing review`)} rel="nofollow" aria-label={`Quote brass adapter: ${spec}`}>
                        <span>3/4″ GHT {mate[hose]}</span>
                        <span>{size}″ NPT {mate[pipe]}</span>
                        <strong>Quote →</strong>
                      </a>
                    </td>
                  );
                })}
              </tr>
            )))}
          </tbody>
        </table>
        <p><strong>Not sure what “1 inch” refers to?</strong> It may be the hose bore, not a thread size. <a href={quote("Brass hose adapter — identify both ends from photos or a drawing")} rel="nofollow">Send both end views for identification</a> with the equipment model and any markings. If neither fitting can turn, flag that before approving the design.</p>
      </section>

      <section id="custom-adapter-video" aria-labelledby="adapter-video-title">
        <span className="eyebrow">02 / Custom project</span>
        <h2 id="adapter-video-title">1-inch GHT to 1-inch NPT: our brass sample</h2>
        <div className="sample-film">
          <figure>
            <video controls playsInline muted preload="none" width="720" height="1280" src={adapterClip.src}
              poster={adapterClip.poster} aria-label={adapterClip.title} aria-describedby="adapter-film-description">
              <a href={adapterClip.src}>Open the silent MP4</a>
            </video>
            <figcaption id="adapter-film-description">{adapterClip.description}</figcaption>
          </figure>
          <div>
            <p>We made this brass adapter for a project specified as <strong>1-inch GHT × 1-inch NPT</strong>. It is not the 3/4-inch GHT × 1-inch NPT configuration in the table.</p>
            <dl>
              <dt>00:00–00:04 · Body and grip</dt>
              <dd>The collar turns by hand. This demonstration does not establish swivel performance under pressure.</dd>
              <dt>00:05 · Washer side</dt>
              <dd>Check the seat and mating face. The black washer’s material cannot be identified by color.</dd>
              <dt>00:07 · Opposite end</dt>
              <dd>Internal threads are visible. Confirm both ends against the mating parts and approved drawing, not the video alone.</dd>
            </dl>
            <Link href="/products/categories/brass-hose-adapters#custom-1-inch-ght-npt-sample" prefetch={false}>View three original photos and sample details →</Link>
            <p><Link href="/resources/custom-brass-adapter-sample-review" prefetch={false}>See what to check before approving this sample →</Link></p>
          </div>
        </div>
        <p><strong>Need an external pipe thread instead?</strong> The samples show internal threads at both ends. For a female pipe port, see the separate <Link href="/products/categories/brass-hose-adapters#custom-female-ght-male-npt" prefetch={false}>1″ female GHT × 1″ male NPT drawing enquiry</Link>.</p>
        <p>The standard-thread pitch figures in this guide are not a production specification for the custom 1-inch GHT end. Confirm the thread drawing and mating parts before ordering.</p>
        <a className="button" rel="nofollow" href={quote("Custom brass sample: 1-inch GHT x 1-inch NPT — drawing review")}>Request a quote for the 1″ × 1″ sample</a>
      </section>
    </>
  );
}
