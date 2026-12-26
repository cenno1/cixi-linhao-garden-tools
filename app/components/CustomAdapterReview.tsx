import Image from "next/image";
import Link from "next/link";
import { samplePhotos } from "./CustomAdapterSample";
import { SampleReviewSheet } from "./SampleReviewSheet";
import styles from "./CustomAdapterReview.module.css";

const views = [
  { photo: samplePhotos[0], title: "Body and grip", check: "Circle the fine ribs or the two ribbed bands on the photo. Dimension the width across flats and the clearance around the grip." },
  { photo: samplePhotos[1], title: "Washer side", check: "Call out the seat depth, washer ID, OD, thickness and material. Mark the face that compresses it on the mating part." },
  { photo: samplePhotos[2], title: "Opposite side", check: "Mark the thread on a section view. Provide the mating part drawing, required engagement and minimum clear bore." },
];

export function CustomAdapterReview() {
  return (
    <>
      <section id="sample-photos" aria-labelledby="sample-heading">
        <span className="eyebrow">LINHAO factory sample · Documented 9 December 2026</span>
        <h2 id="sample-heading">What can we confirm from this sample?</h2>
        <p>We made this custom brass adapter with one end designated <strong>1″ GHT</strong> and the other <strong>1″ NPT</strong>. Those are the connection names recorded for this project. They do not tell us which thread is on the washer side. Mark both ends on the drawing before ordering a repeat part.</p>
        <p>Need a standard 3/4″ garden hose connection to a 1″ pipe instead? Use the <Link href="/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide#choose-ends" prefetch={false}>3/4″ GHT × 1″ NPT selector</Link>. The sample below is a different configuration, not a stock model.</p>
        <div className={styles.views}>
          {views.map(({ photo, title, check }) => (
            <figure key={photo.src}>
              <a href={photo.src} aria-label={"Open original photo: " + title}>
                <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="(max-width: 680px) 34vw, 270px" />
              </a>
              <figcaption>
                <h3>{title}</h3>
                <p>{photo.caption}</p>
                <p><strong>On your drawing:</strong> {check}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p><Link href="/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide#custom-adapter-video" prefetch={false}>Watch the original sample clip</Link>: the grip turns by hand (0–4 s), then the washer and opposite threads come into view (5–7 s). It is not a pressure test or evidence of continuous swivel operation.</p>
      </section>
      <section id="approval-checks" aria-labelledby="approval-heading">
        <h2 id="approval-heading">What would hold up sample approval?</h2>
        <p>Consider a repeat order that just says “same as the photo.” There are two grip patterns in that photo, and the black washer does not identify its material. Use these checks before releasing a production order.</p>
        <ol>
          <li><strong>Which version?</strong> Tie one marked photo and one physical sample ID to a dated drawing revision. Note the selected grip, brass alloy and finish.</li>
          <li><strong>Do both ends fit?</strong> Specify the thread form, pitch, tolerance and inspection method for each end. Check against the agreed gauges and actual mating parts. Being able to start a thread by hand is not a fit check.</li>
          <li><strong>Where must it seal?</strong> Identify the two sealing interfaces separately. Agree on the medium, temperature, test pressure, duration and allowable leakage. Record results for each interface against the sample ID.</li>
        </ol>
        <p><strong>Decision:</strong> Keep the order on hold if the drawing, mating fit or test record is missing or disagrees with the sample. The checks above are a suggested review procedure. No test results or pressure rating are published for this project.</p>
      </section>
      <section id="drawing-review" aria-labelledby="drawing-review-title">
        <h2 id="drawing-review-title">Is a 3D CAD model enough for a quote?</h2>
        <p>A model helps us check how the part fits in the available space. It may not specify thread tolerances, seals or which features must be inspected. For example, <a href="https://products.swagelok.com/en/c/connectors-plastic-tubing/p/B-5-HC-1-4">Swagelok’s brass hose connector</a> offers 2D and 3D views and lists the hose ID separately from the pipe thread. Its dimensions belong to that connector, not this adapter.</p>
        <p><strong>No CAD file?</strong> Send a side photo showing overall length, a view into each opening labeled A and B, and a photo of each mating part. Include units and any markings. If you have CAD, export a dimensioned PDF for the enquiry form and keep the revision number on the sheet.</p>
        <p><Link href="/resources/ght-to-npt-brass-adapter-3-4-1-inch-guide#measure-thread" prefetch={false}>See where to measure a male mating thread →</Link></p>
      </section>
      <SampleReviewSheet />
      <section aria-label="Related fitting references">
        <p>Compare the <Link href="/products/categories/brass-hose-adapters#custom-1-inch-ght-npt-sample" prefetch={false}>adapter project record</Link> or <Link href="/resources/brass-hose-barb-vs-threaded-adapter-vs-quick-connect" prefetch={false}>choose a different connection type</Link> for a bare hose or removable tool.</p>
      </section>
    </>
  );
}
