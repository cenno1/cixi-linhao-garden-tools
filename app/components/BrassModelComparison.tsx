import Image from "next/image";
import type { BrassSeoCategory } from "../data/brass-seo-categories";
import type { Product } from "../data/products";

type Props = {
  comparison: NonNullable<BrassSeoCategory["modelComparison"]>;
  items: Product[];
};

export function BrassModelComparison({ comparison, items }: Props) {
  const { heading, note, models, alternative } = comparison;

  return (
    <section className="section brass-compare" id="connector-model-comparison" aria-labelledby="compare-heading">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Compare LH models</span>
          <h2 id="compare-heading">{heading}</h2>
          <p>{note}</p>
        </div>
        <table aria-labelledby="compare-heading">
          <thead>
            <tr>
              <th scope="col">Model &amp; layout</th>
              <th scope="col">Catalogue nominal size</th>
              <th scope="col">Enquiry</th>
              <th scope="col">Check before ordering</th>
            </tr>
          </thead>
          <tbody>
            {models.map(({ code, role, confirm }) => {
              const item = items.find((p) => p.code === code);
              if (!item?.nominalSize || item.material !== "Brass") {
                throw new Error(`Missing brass catalogue reference: ${code}`);
              }
              const reference = `${code} — ${item.name} (${item.nominalSize} nominal)`;
              return (
                <tr key={code}>
                  <th scope="row">
                    <a href={`/products/${item.slug}`} aria-label={`${code}: ${role} specifications`}>
                      <Image src={item.image} width={112} height={76} alt={item.name} />
                      <span><strong>{code}</strong>{role}</span>
                    </a>
                  </th>
                  <td><span>Nominal size: </span>{item.nominalSize}</td>
                  <td className="compare-quote">
                    <a className="button" rel="nofollow" href={`/contact?product=${encodeURIComponent(reference)}#quote-form`}
                      aria-label={`Request a quote for ${code}`}>Quote {code}</a>
                  </td>
                  <td>{confirm}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="compare-alternative">{alternative.question} <a href={alternative.href}>{alternative.label} →</a></p>
      </div>
    </section>
  );
}
