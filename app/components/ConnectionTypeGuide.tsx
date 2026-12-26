import Image from "next/image";
import Link from "next/link";
import { brassProducts } from "../data/products";
import styles from "./ConnectionTypeGuide.module.css";

function brassModel(code: string) {
  const model = brassProducts.find((product) => product.code === code);
  if (!model) throw new Error(`Missing brass fitting reference: ${code}`);
  return model;
}

const femaleBarbs = [brassModel("LH-3681"), brassModel("LH-3682")];
const connections = [
  {
    type: "Hose barb",
    model: brassModel("LH-3652A"),
    alt: "Brass hose tails with raised ribs and a male threaded end shown at upper right",
    width: 176,
    height: 120,
    job: "Attach a fitting to bare hose.",
    check: "The ribbed tail goes inside the hose. Match it to the bore, then confirm the hose material, outside diameter and how the hose will be secured.",
    href: "/resources/garden-hose-size-vs-thread-size#measure-hose",
    action: "Measure the hose ID and OD",
  },
  {
    type: "Threaded adapter",
    model: brassModel("LH-3641"),
    alt: "Two external threads separated by a central hex on a brass double male connector",
    width: 176,
    height: 105,
    job: "Join two threaded ends that do not mate directly.",
    check: "For two female ports, review a double male adapter like this one. Specify the standard, size, pitch and sealing surface for each port separately.",
    href: "/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide#thread-chart",
    action: "Compare GHT, NPT and BSP threads",
  },
  {
    type: "Quick connect",
    model: brassModel("LH-3604Z"),
    alt: "Brass LH-3604Z water-stop quick connector with a hose nut and release sleeve",
    width: 569,
    height: 555,
    job: "Swap tools without unscrewing the hose end.",
    check: "Match the tool plug to the socket by profile, locking groove and insertion depth. This socket has a valve designed to stop flow when you remove a compatible plug.",
    href: "/resources/garden-hose-quick-connectors-flow-water-stop",
    action: "Compare open-flow and water-stop sockets",
  },
];

export function ConnectionTypeGuide() {
  return (
    <>
      <section id="connection-types" aria-labelledby="connection-types-title">
        <h2 id="connection-types-title">What does the fitting need to connect?</h2>
        <p>A hose barb grips the hose from inside. A threaded adapter joins threaded parts. A quick connect lets you release a tool. One fitting can do two jobs: a brass hose end can have a barb on one side and a male thread on the other.</p>
        <table className={styles.comparison}>
          <caption>LINHAO brass fittings by connection type</caption>
          <thead>
            <tr><th scope="col">Type and model</th><th scope="col">When to use it and what to check</th></tr>
          </thead>
          <tbody>
            {connections.map(({ type, model, alt, width, height, job, check, href, action }) => (
              <tr key={model.code}>
                <th scope="row">
                  {type}
                  <Image src={model.image} width={width} height={height} alt={alt} />
                  <Link prefetch={false} href={`/products/${model.slug}`}>{model.code}</Link>
                </th>
                <td>
                  <strong>{job}</strong>
                  {check}
                  <Link prefetch={false} href={href}>{action} →</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p><strong>Can two barbs with the same size label be swapped?</strong> The LINHAO catalog lists both{" "}
          <Link prefetch={false} href={`/products/${femaleBarbs[0].slug}`}>{femaleBarbs[0].code}</Link> and{" "}
          <Link prefetch={false} href={`/products/${femaleBarbs[1].slug}`}>{femaleBarbs[1].code}</Link> as 5/8″–3/4″ female hose barbs. That label does not identify the thread standard or assign a size to each end. Ask for both drawings and compare the rib diameter, insertion length and female connection before substituting one for the other.</p>
      </section>

      <section id="assembly-example" aria-labelledby="assembly-example-title">
        <span className="eyebrow">Example quote request</span>
        <h2 id="assembly-example-title">One hose, two interchangeable tools</h2>
        <p>Suppose the faucet end already fits. The other end is bare hose, and the buyer wants to switch between a spray nozzle and a sprinkler. Here is a sample request, not a tested combination.</p>
        <blockquote className={styles.brief}>
          Quote one brass water-stop socket for the bare hose end and two matching plugs, one for each tool. Check the socket against the hose sample. Match each plug to its tool inlet using the attached photos and thread drawings. Please confirm whether any separate adapters are needed.
        </blockquote>
        <p><strong>Why two plugs?</strong> Each tool keeps its own plug. The socket stays on the hose. If the socket attaches directly to the hose, there is no need to order a separate barb for that joint.</p>
        <p>If a tool needs a custom threaded transition, see how LINHAO documented the two ends of a{" "}
          <Link prefetch={false} href="/resources/custom-brass-adapter-sample-review">custom 1″ GHT × 1″ NPT brass adapter</Link>. Those sizes belong to that sample, not to the tool kit above.</p>
      </section>
    </>
  );
}
