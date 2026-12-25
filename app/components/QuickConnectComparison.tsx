import Image from "next/image";
import Link from "next/link";
import socketPhoto from "./WaterStopOverview.module.css";
import styles from "./QuickConnectComparison.module.css";

const installation = "/videos/garden-hose-quick-connect-installation.mp4";

export function QuickConnectComparison() {
  return (
    <section className={styles.comparison} id="quick-connect-comparison" aria-labelledby="quick-connect-choice">
      <h2 id="quick-connect-choice">What should happen when you remove the nozzle?</h2>
      <p>
        A quick connector can reduce flow. With the nozzle attached, check the narrowest opening
        through the pair and whether the plug opens any internal valve fully. With the nozzle
        removed, the question is different: should the socket stop the water on its own?
      </p>

      <table className={styles.models}>
        <caption>Three brass fittings for three different jobs</caption>
        <thead>
          <tr><th scope="col">Model</th><th scope="col">Which one to specify</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><Link prefetch={false} href="/products/brass-quick-connector-3604">LH-3604</Link>1/2″ nominal</th>
            <td><strong>Standard quick connector.</strong> Choose it for tool changes when you control the water upstream. Do not rely on automatic closure.</td>
          </tr>
          <tr>
            <th scope="row"><Link prefetch={false} href="/products/brass-water-stop-connector-3604z">LH-3604Z</Link>1/2″ nominal</th>
            <td><strong>Water-stop quick connector.</strong> The valve is designed to close when you detach a compatible nozzle. Check that it reopens fully when you reconnect.</td>
          </tr>
          <tr>
            <th scope="row"><Link prefetch={false} href="/products/brass-hose-shut-off-valve-3001">LH-3001</Link>3/4″ nominal</th>
            <td><strong>Manual shut-off valve.</strong> Turn the handle to stop water while the nozzle stays attached. Allow room for your fingers beside the coupling.</td>
          </tr>
        </tbody>
      </table>
      <p>
        These catalogue sizes do not identify a thread or a flow rate.{" "}
        <Link prefetch={false} href="/resources/garden-hose-size-vs-thread-size">Check the hose and thread sizes separately.</Link>
      </p>

      <div className={styles.photos}>
        <figure className={socketPhoto.sockets}>
          <Image src="/images/products/quick-connect-open-vs-water-stop.png" width={519} height={480}
            alt="Looking into two brass sockets: a clear opening on the left and a central stop valve on the right" />
          <figcaption><span>Open passage</span><span>Water-stop valve</span></figcaption>
        </figure>
        <figure className={styles.hose}>
          <Image src="/images/products/lh-3604z-on-hose.png" width={459} height={328}
            alt="LH-3604Z on a blue hose with the release sleeve facing the nozzle on the right" />
          <figcaption>LH-3604Z on the hose</figcaption>
        </figure>
      </div>

      <figure id="tap-installation" className={styles.demo}>
        <video controls muted playsInline preload="none" width="1280" height="720"
          src={installation} poster="/images/products/garden-hose-quick-connect-installation.jpg"
          aria-label="Fitting a hose to a tap adapter" aria-describedby="tap-installation-caption">
          <a href={installation}>Open the silent installation video</a>
        </video>
        <figcaption id="tap-installation-caption">
          <strong>At the tap end · 0:25</strong>
          This silent clip shows the retaining nut being tightened, the adapter fitted to the
          tap and the hose clicked into place. It is not a shut-off test of LH-3604Z.
        </figcaption>
      </figure>
    </section>
  );
}
