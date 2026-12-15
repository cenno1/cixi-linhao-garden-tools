import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";
import { ProductWhatsAppLink } from "./WhatsAppFloat";
import styles from "./WaterStopOverview.module.css";

const film = "/videos/garden-hose-quick-connect-installation.mp4";

export function WaterStopOverview({ product }: { product: Product }) {
  const reference = `${product.code} — ${product.name} (${product.nominalSize} nominal)`;
  return (
    <div className={`container ${styles.overview}`}>
      <section className={styles.comparison} aria-labelledby="water-stop-heading">
        <div className="product-detail-gallery" aria-label="LH-3604Z product photo">
          <Image className={styles.body} src={product.image} width={569} height={555} priority
            alt="LH-3604Z brass quick connector with hose retaining nut on the left and ribbed release sleeve on the right" />
        </div>
        <div>
          <span className="eyebrow">Socket comparison</span>
          <h2 id="water-stop-heading">How to spot a water-stop connector</h2>
          <p>Look into the socket where the spray nozzle plugs in. An open connector has a clear passage. On a water-stop model, the plug pushes the central valve open as it seats.</p>
          <figure className={styles.sockets}>
            <Image src="/images/products/quick-connect-open-vs-water-stop.png" width={519} height={480}
              alt="Two brass sockets viewed head-on: open passage on the left and a central stop valve on the right" />
            <figcaption><span>Open passage</span><span>Water-stop valve</span></figcaption>
          </figure>
          <div className={styles.quote}>
            <a className="button" rel="nofollow" href={`/contact?product=${encodeURIComponent(reference)}#quote-form`}>Quote LH-3604Z</a>
            <ProductWhatsAppLink reference={reference} />
          </div>
          <a className="text-link" href="#hose-installation">Watch installation (0:25) ↓</a>
        </div>
      </section>

      <section className={styles.installation} aria-labelledby="installation-heading">
        <span className="eyebrow">Installation guide</span>
        <h2 id="installation-heading">Hose end or tap end?</h2>
        <div className={styles.examples}>
          <figure>
            <Image src="/images/products/lh-3604z-on-hose.png" width={459} height={328}
              alt="LH-3604Z fitted to a blue garden hose with the quick-release socket facing right" />
            <figcaption>
              <h3>LH-3604Z on the hose</h3>
              <p>The smaller knurled nut grips the hose on the left. The wider sleeve on the right faces the removable spray tool. This is where you want the water stop when changing nozzles.</p>
            </figcaption>
          </figure>
          <figure id="hose-installation" className={styles.film}>
            <video controls playsInline muted preload="none" width="1280" height="720"
              poster="/images/products/garden-hose-quick-connect-installation.jpg" src={film}
              aria-label="Fitting a garden hose quick connector and tap adapter" aria-describedby="installation-description">
              <a href={film}>Open the silent installation video</a>
            </video>
            <figcaption id="installation-description">
              <h3>Connecting a hose to a tap</h3>
              <p>This silent clip shows the tap end of a hose, not a shut-off test of LH-3604Z.</p>
              <dl>
                <dt>00:00</dt><dd>Fit the yellow hose and tighten the retaining nut.</dd>
                <dt>00:10</dt><dd>Separate the adapter parts and fit the adapter to the tap.</dd>
                <dt>00:21</dt><dd>Push the hose socket onto the tap adapter.</dd>
              </dl>
            </figcaption>
          </figure>
        </div>
        <nav className={styles.actions} aria-label="Compare quick connectors">
          <Link className="text-link" prefetch={false} href="/products/brass-quick-connector-3604">Compare the LH-3604 connector →</Link>
          <Link className="text-link" prefetch={false} href="/resources/garden-hose-quick-connectors-flow-water-stop">How a water stop affects flow →</Link>
        </nav>
      </section>
    </div>
  );
}
