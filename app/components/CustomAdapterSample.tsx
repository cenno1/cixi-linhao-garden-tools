import Image from "next/image";
import Link from "next/link";

export const samplePhotos = [
  { src: "/images/products/custom-brass-1in-ght-1in-npt-body.jpg", width: 1080, height: 1920, alt: "Two LINHAO custom brass adapter samples showing hexagonal bodies and different grip patterns", caption: "Body views: hexagonal wrench flats and two exterior grip patterns." },
  { src: "/images/products/custom-brass-1in-ght-1in-npt-washer-end.jpg", width: 1080, height: 1920, alt: "Internal threaded ends of the custom brass adapter samples with black washers visible", caption: "Washer-side view: internal threads and black washers are visible." },
  { src: "/images/products/custom-brass-1in-ght-1in-npt-opposite-end.jpg", width: 810, height: 1440, alt: "Opposite ends of the LINHAO custom brass adapter samples showing internal threads", caption: "Opposite-end view: internal threads and the bore are visible." },
];

export function CustomAdapterSample() {
  const quote = "/contact?product=" + encodeURIComponent("Custom brass sample: 1-inch GHT x 1-inch NPT — drawing review") + "#quote-form";
  return (
    <section id="custom-1-inch-ght-npt-sample" className="custom-adapter-sample" aria-labelledby="custom-adapter-sample-title">
      <div className="section-heading">
        <span className="eyebrow">LINHAO custom project</span>
        <h2 id="custom-adapter-sample-title">Custom sample: 1-inch GHT × 1-inch NPT brass adapter</h2>
        <p>Cixi Linhao Metal Product Co., Ltd. supplied these photographs of its custom-made brass adapters and confirmed the two connection designations as 1-inch GHT and 1-inch NPT. This is a project example, not a catalogue stock-model listing.</p>
      </div>
      <div className="custom-adapter-sample-gallery">
        {samplePhotos.map((photo) => (
          <figure key={photo.src}>
            <a href={photo.src} aria-label={`View original photo: ${photo.caption}`}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 760px) 100vw, 33vw" />
            </a>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users must be able to scroll the wide table horizontally */}
      <div className="engineering-spec-table-wrap" role="region" aria-label="Custom brass adapter sample facts" tabIndex={0}>
        <table className="engineering-spec-table">
          <thead><tr><th scope="col">Project detail</th><th scope="col">Confirmed information / approval requirement</th></tr></thead>
          <tbody>
            <tr><th scope="row">Material</th><td>Brass. The alloy grade is to be specified for the order.</td></tr>
            <tr><th scope="row">Two connections</th><td>1-inch GHT × 1-inch NPT, as confirmed for this custom project. Obtain the approved thread drawing, pitch, tolerances and mating-part details before ordering.</td></tr>
            <tr><th scope="row">Visible construction</th><td>The photographs show internal threads at both ends and a black washer at one end. Washer material and the exact sealing design require confirmation.</td></tr>
            <tr><th scope="row">Application and supply</th><td>Provide the intended fluid, operating conditions, quantity and packaging for review. Pressure rating, drinking-water certification, MOQ and lead time are not specified for this sample.</td></tr>
          </tbody>
        </table>
      </div>
      <p>This 1-inch GHT project is different from the 3/4-inch GHT × 1-inch NPT enquiry example below. Do not assume it fits a standard 3/4-inch GHT connection. Photographs are not a dimensioned thread specification or proof of continuous swivel operation.</p>
      <div className="custom-adapter-sample-actions">
        <a className="button" rel="nofollow" href={quote}>Request a Quote for This Custom Configuration</a>
        <Link href="/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide" prefetch={false}>Read the GHT-to-NPT selection guide</Link>
        <Link href="/resources/custom-brass-adapter-sample-review#review-sheet" prefetch={false}>Prepare a sample review sheet →</Link>
      </div>
    </section>
  );
}
