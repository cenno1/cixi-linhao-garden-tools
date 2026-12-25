import Image from "next/image";
import Link from "next/link";
import socketPhoto from "./WaterStopOverview.module.css";
import styles from "./QuickConnectComparison.module.css";

const installation = "/videos/garden-hose-quick-connect-installation.mp4";

function ConnectorChoice() {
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
    </section>
  );
}

function WaterStopOperation() {
  return (
    <section className={styles.comparison} id="water-stop-operation" aria-labelledby="water-stop-title">
      <h2 id="water-stop-title">How does a water-stop hose connector work?</h2>
      <p>
        The valve stays on the hose when you remove the nozzle. On the{" "}
        <Link prefetch={false} href="/products/brass-water-stop-connector-3604z">LH-3604Z</Link>{" "}
        shown on the blue hose, the nozzle plug enters the wide sleeve on the right.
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

      <ol>
        <li><strong>Connected:</strong> A matching plug pushes the central valve open. The seal around the plug keeps water from escaping at the joint.</li>
        <li><strong>Disconnected:</strong> The valve closes as the plug comes out. Water left in the detached nozzle can still drain.</li>
        <li><strong>Reconnected:</strong> The next plug must reach the valve too. A click tells you the plug latched, not how far the valve opened.</li>
      </ol>
      <h3>What should you check on a sample?</h3>
      <p>Turn off the supply and relieve pressure according to the equipment instructions before inspecting either part. Do not force the plug or probe the valve.</p>
      <ul>
        <li><strong>Weak flow with one nozzle?</strong> Compare its plug profile and insertion length with a known matching plug. Ask the supplier to verify valve travel with both samples.</li>
        <li><strong>Drips around the attached plug?</strong> Look for a missing, displaced or cut seal and scratches on the mating surface.</li>
        <li><strong>Water keeps flowing from the empty socket?</strong> Confirm it is a water-stop model, not an open socket. Ask the supplier to check valve closure separately from the plug seal.</li>
      </ul>
      <p>
        For another example of automatic shut-off at the tool end, see the{" "}
        <a href="https://www.gardena.com/int/products/watering/hose-fittings/waterstop-connector-19-mm-34/901020201.html">GARDENA Profi 2814-20</a>.
        It illustrates the principle, not plug compatibility with LH-3604Z.
      </p>
    </section>
  );
}

export function QuickConnectComparison() {
  return (
    <>
      <ConnectorChoice />
      <WaterStopOperation />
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
    </>
  );
}
