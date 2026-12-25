import styles from "./ThreadMeasurement.module.css";

// Schematic only: exaggerate taper so the two measurement locations stay clear at phone widths.
function ThreadSketch({ tapered }: { tapered: boolean }) {
  const profile = Array.from({ length: 21 }, (_, i) => {
    const radius = 30 + (tapered ? i * 0.8 : 0) - (i % 2) * 8;
    return [54 + i * 8, radius] as const;
  });
  const upper = profile.map(([x, r]) => x + "," + (84 - r));
  const lower = profile.map(([x, r]) => x + "," + (84 + r)).reverse();
  return (
    <figure>
      <svg viewBox="0 0 280 157" role="img" aria-label={tapered
        ? "Tapered male thread: diameter increases towards the hex body."
        : "Straight male thread: first and last full crests have the same diameter."}>
        <g fill="#fae8bc" stroke="#876422" strokeWidth="1.6" strokeLinejoin="round">
          <polygon points={[...upper, ...lower].join(" ")} />
          <path d="M214 38H228V130H214Z" />
          <path d="M228 25H264V143H228Z M228 49H264 M228 119H264" />
        </g>
        <path d="M15 84H272" stroke="#826831" strokeDasharray="7 4" />
        {[profile[0], profile[20]].map(([x, radius], i) => (
          <g key={x} fill="#12583e">
            <text x={x} y="21" textAnchor="middle" fontSize="16" fontWeight="700">D{i + 1}</text>
            <path d={`M${x} 27V${84 - radius} M${x} ${84 + radius}V148`} stroke="currentColor" strokeWidth="2" />
            <path d="M-5 -8H5L0 0Z" transform={`translate(${x} ${84 - radius})`} />
            <path d="M-5 8H5L0 0Z" transform={`translate(${x} ${84 + radius})`} />
          </g>
        ))}
      </svg>
      <figcaption>{tapered ? "Tapered · D2 is larger than D1" : "Straight · D1 and D2 are alike"}</figcaption>
    </figure>
  );
}

export function ThreadMeasurement() {
  return (
    <section id="measure-thread" aria-labelledby="measure-thread-title">
      <span className="eyebrow">Unmarked fitting</span>
      <h2 id="measure-thread-title">How do I measure a male hose thread?</h2>
      <p>On a loose fitting, measure across the crests with a caliper. Record the outside diameter at the first full thread near the tip (D1) and the last full thread near the body (D2). Skip the chamfer and incomplete threads.</p>
      <div className={styles.sketches}>
        <ThreadSketch tapered={false} />
        <ThreadSketch tapered />
      </div>
      <p className={styles.note}>External threads only. Taper is exaggerated for clarity. These are identification sketches, not production drawings.</p>
      <p><strong>Next, check pitch.</strong> Match a pitch gauge over several crests. Without a gauge, measure the length along the axis from crest 1 to crest 6. That spans five gaps, not six. Divide the length by five for an approximate pitch.</p>
      <dl className={styles.pitch}>
        <div><dt>14 TPI</dt><dd>5 gaps ≈ 9.07 mm</dd></div>
        <div><dt>11.5 TPI</dt><dd>5 gaps ≈ 11.04 mm</dd></div>
        <div><dt>11 TPI</dt><dd>5 gaps ≈ 11.55 mm</dd></div>
      </dl>
      <p>Five-gap length = 5 × 25.4 mm ÷ TPI. The 11 and 11.5 TPI readings differ by only about half a millimeter over this span. A ruler can narrow the choices but cannot approve a thread. If only a female port is available, send the port marking and a drawing or the mating male part.</p>
      <p><strong>Example:</strong> A reading near 11.04 mm could point to either 3/4″ GHT or 1″ NPT. Check taper and diameter against the specified standard before using the table below. For a demonstration, see <a href="https://www.swagelok.com/en/videos/thread-pitch">Swagelok’s caliper and pitch gauge video</a>.</p>
    </section>
  );
}
