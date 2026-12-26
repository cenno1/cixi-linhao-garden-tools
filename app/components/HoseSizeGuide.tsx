import Image from "next/image";
import Link from "next/link";
import styles from "./FittingGuide.module.css";

// A section through the hose wall, not a scale drawing of a catalogue part.
const hoseSection = (
  <svg viewBox="0 0 260 214" role="img" aria-labelledby="hose-diagram-title">
    <title id="hose-diagram-title">ID spans the open bore. OD spans the bore plus the wall on both sides.</title>
    <circle cx="130" cy="92" r="78" fill="#c7ddc2" stroke="#175c3a" strokeWidth="2" />
    <circle cx="130" cy="92" r="52" fill="white" stroke="#175c3a" strokeWidth="2" />
    <g stroke="#103d29" strokeWidth="1.5" fill="none">
      <path d="M78 92H182 M85 87l-7 5 7 5 M175 87l7 5-7 5" />
      <path d="M52 94V196 M208 94V196 M52 190H208 M59 185l-7 5 7 5 M201 185l7 5-7 5" />
    </g>
    <g fontSize="17" textAnchor="middle" fill="#103d29" fontWeight="700">
      <text x="130" y="81">ID</text>
      <text x="130" y="210">OD</text>
    </g>
  </svg>
);

export function HoseSizeGuide() {
  return (
    <>
      <section id="measure-hose" aria-labelledby="hose-measurement-title">
        <h2 id="hose-measurement-title">Does a 5/8″ hose need a 5/8″ thread?</h2>
        <p><strong>No. The hose size usually describes its inside diameter (ID).</strong> The thread size describes the connection at the end. For example, a US garden hose with a 5/8″ bore can have a 3/4″ garden hose thread (GHT). A 3/4″ hose can use that same thread but need a different hose tail.</p>
        <div className={styles.measurements}>
          <figure>
            {hoseSection}
            <figcaption>Hose cross-section · not to scale</figcaption>
          </figure>
          <dl>
            <dt>Inside diameter (ID)</dt>
            <dd>Measure across the center of an open hose end, inside wall to inside wall. This is the starting point for the insert or hose barb.</dd>
            <dt>Outside diameter (OD)</dt>
            <dd>Measure across the outside of the round hose without squeezing it. Check this against the nut, sleeve or clamp range.</dd>
            <dt>Thread and seal</dt>
            <dd>On the fitting, record male or female, pitch, straight or tapered form and where it seals. A caliper reading across the male thread crests is not the nominal thread name.</dd>
          </dl>
        </div>
        <table className={styles.chart}>
          <caption>Three hose sizes, one possible US fitting thread</caption>
          <thead><tr><th scope="col">Hose ID</th><th scope="col">ID in mm</th><th scope="col">Example male thread</th></tr></thead>
          <tbody>
            <tr><th scope="row">1/2″</th><td>12.70</td><td>3/4″ GHT · 11.5 TPI</td></tr>
            <tr><th scope="row">5/8″</th><td>15.88</td><td>3/4″ GHT · 11.5 TPI</td></tr>
            <tr><th scope="row">3/4″</th><td>19.05</td><td>3/4″ GHT · 11.5 TPI</td></tr>
          </tbody>
        </table>
        <p>These examples come from <a href="https://dixonvalve.com/en/products/standard-shank-ght-male/5900812clf">Dixon’s hose shank table</a>. TPI means threads per inch. The metric values are rounded conversions of the nominal IDs, not manufacturing tolerances or a guarantee of fit.</p>
      </section>

      <section id="hose-repair-end" aria-labelledby="hose-repair-title">
        <h2 id="hose-repair-title">Do I need a male or female hose repair end?</h2>
        <p><strong>Look at the part you’re keeping.</strong> If the old fitting is gone, the 5/8″ or 3/4″ mark on the cut hose cannot tell you which thread to order. For a direct connection, match the thread standard and size but choose the opposite gender.</p>
        <table className={styles.chart}>
          <caption>Example: 3/4″ hose ID, faucet and nozzle both confirmed as 3/4″ GHT</caption>
          <thead><tr><th scope="col">Keep</th><th scope="col">Its thread</th><th scope="col">New hose end</th></tr></thead>
          <tbody>
            <tr><th scope="row">Faucet</th><td>Male (outside)</td><td>Female 3/4″ GHT with a matching washer seat</td></tr>
            <tr><th scope="row">Nozzle</th><td>Female (inside)</td><td>Male 3/4″ GHT with a face that seals against the nozzle washer</td></tr>
          </tbody>
        </table>
        <p>Dixon lists both a <a href="https://dixonvalve.com/en/products/standard-shank-ght-female-swivel-nut/5911212c">female</a> and a <a href="https://dixonvalve.com/en/products/standard-shank-ght-male/5901212c">male</a> fitting for that bore. For the female end, ask LINHAO to check <Link prefetch={false} href="/products/brass-female-connector-3681">LH-3681</Link> or <Link prefetch={false} href="/products/brass-female-connector-3682">LH-3682</Link> against your drawing. Neither catalog entry confirms a GHT thread.</p>
        <p><strong>Example nozzle-end request:</strong> “Photo A shows the cut hose with its measured ID and OD. Drawing B shows the nozzle’s female 3/4″ GHT inlet and washer. Please quote the matching male brass end. Confirm the barb fits the 3/4″ bore and show the required clamp range for the hose OD over the barb.”</p>
      </section>

      <section id="choose-fitting" aria-labelledby="hose-choice-title">
        <span className="eyebrow">Which part are you replacing?</span>
        <h2 id="hose-choice-title">Start at the joint that needs to fit</h2>
        <p><Link href="/resources/brass-hose-barb-vs-threaded-adapter-vs-quick-connect" prefetch={false}>Compare hose barbs, threaded adapters and quick connects →</Link></p>
        <div className={styles.example}>
          <Image src="/images/products/lh-3604z-on-hose.png" width={459} height={328}
            alt="Blue hose entering the retaining nut on the left of a brass LH-3604Z, with the tool socket on the right" />
          <div>
            <h3>Hose to spray tool</h3>
            <p>On the <Link href="/products/brass-water-stop-connector-3604z" prefetch={false}>LH-3604Z</Link>, the nut on the left grips the hose. The socket on the right accepts the nozzle plug. Its 1/2″ catalogue label does not identify a pipe thread. Check both hose diameters and the plug profile.</p>
            <Link href="/resources/garden-hose-quick-connectors-flow-water-stop" prefetch={false}>Compare standard and water-stop sockets →</Link>
          </div>
        </div>
        <div className={styles.example}>
          <Image src="/images/products/custom-brass-1in-ght-1in-npt-body.jpg" width={1080} height={1920}
            alt="Two LINHAO custom brass adapters with hex bodies and different ridged collars" />
          <div>
            <h3>Threaded hose end to pipe port</h3>
            <p>Our custom brass sample has a 1″ GHT end and a 1″ NPT end. A 1″ hose bore alone does not call for that adapter. If your hose coupling is 3/4″ GHT and your port is 1″ NPT, specify those two sizes instead.</p>
            <Link href="/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide#thread-chart" prefetch={false}>Identify the threads and choose adapter ends →</Link>
          </div>
        </div>
        <p>For a two-way splitter such as <Link href="/products/brass-two-way-splitter-3672a" prefetch={false}>LH-3672A</Link>, list the tap inlet and each hose outlet separately. Its 1/2″ and 3/4″ GHT options describe threads, not the bore of the hoses attached to it.</p>
      </section>
    </>
  );
}
