import Link from "next/link";
import { products } from "../data/products";

const comparisons = [
  {
    material: "Brass",
    heading: "Brass hose barbs",
    codes: ["LH-3652A", "LH-3681", "LH-3682"],
    note: "Check the barb against the hose bore and the thread against the tap or tool. The size range is not a pair of thread sizes.",
  },
  {
    material: "Aluminum",
    heading: "Aluminum repair sets and single ends",
    codes: ["LH-3550", "LH-3551", "LH-3552", "LH-3673", "LH-3674"],
    note: "The first three models are sets. For just one damaged end, compare the individual male and female repair connectors.",
  },
];

export function CouplingSelection() {
  return (
    <section className="section coupling-selection" aria-labelledby="coupling-choice">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Hose-to-hose connections</span>
          <h2 id="coupling-choice">Do you need an adapter, a hose end or a mender?</h2>
        </div>
        <div className="solution-benefits">
          <article>
            <span>01 / EXTEND</span>
            <h3>Two intact threaded ends</h3>
            <p>Two female ends need a double male connector such as <Link prefetch={false} href="/products/brass-double-male-connector-3641">LH-3641</Link>. Two male ends need a double female connector such as <Link prefetch={false} href="/products/brass-double-female-connector-3642">LH-3642</Link>.</p>
            <p>Check <Link prefetch={false} href="/products/categories/brass-hose-adapters">both threads and seals</Link> before ordering. If the ends already match, you may not need an adapter.</p>
          </article>
          <article>
            <span>02 / REPLACE</span>
            <h3>One damaged hose end</h3>
            <p>If a joint drips, <Link prefetch={false} href="/resources/why-garden-hose-connectors-leak">check the washer and sealing face</Link> before replacing the fitting.</p>
            <p>For a damaged coupling, match the old end’s thread and measure the hose inside and outside diameters. Choose the retention method for that hose wall.</p>
          </article>
          <article>
            <span>03 / SPLICE</span>
            <h3>Two cut hose ends</h3>
            <p>For damage in the middle of a hose, look for an inline hose mender that grips both cut ends. A threaded adapter alone cannot grip bare hose.</p>
            <p>The hose ends below are for connecting a hose to a fitting, not for splicing two bare ends together.</p>
          </article>
        </div>
        <div className="section-heading" id="coupling-models">
          <span className="eyebrow">Replacement hose connectors</span>
          <h2>Compare hose ends by material and size.</h2>
          <p>These are catalogue sizes, not a cross-reference between materials. Select a model to see its photo or choose Quote to include it in your enquiry.</p>
        </div>
        <div className="coupling-tables">
          {comparisons.map(({ material, heading, codes, note }) => (
            <div key={material}>
              <h3>{heading}</h3>
              <p>{note}</p>
              <div className="engineering-spec-table-wrap">
                <table className="engineering-spec-table" aria-label={heading}>
                  <thead><tr><th scope="col">Model / type</th><th scope="col">Size</th><th scope="col">Enquiry</th></tr></thead>
                  <tbody>
                    {codes.map((code) => {
                      const item = products.find((p) => p.code === code && p.material === material);
                      if (!item) return null;
                      const reference = `${item.code} — ${material} ${item.catalogDetail} ${item.nominalSize}`;
                      return (
                        <tr key={item.code}>
                          <th scope="row"><a href={`/products/${item.slug}`}>{item.code}</a><small>{item.catalogDetail}</small></th>
                          <td>{item.nominalSize}</td>
                          <td><a rel="nofollow" href={`/contact?product=${encodeURIComponent(reference)}#quote-form`} aria-label={`Request a quote for ${item.code}`}>Quote</a></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
        <p>Building a range? Review <Link prefetch={false} href="/solutions/brass-hose-connectors-manufacturer">custom brass connector manufacturing</Link> or browse <Link prefetch={false} href="/products/materials/aluminum">aluminum hose fittings</Link>.</p>
      </div>
    </section>
  );
}
