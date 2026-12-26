"use client";

import { useRef, useState } from "react";
import styles from "./CustomAdapterReview.module.css";

const fields = [
  ["Sample ID / drawing revision", "Photo number, part number or drawing revision"],
  ["Body and grip", "Alloy, finish, grip pattern and clearance"],
  ["End A", "Location, thread, size, pitch, male/female, mating part"],
  ["End B", "Location, thread, size, pitch, male/female, mating part"],
  ["Sealing details", "Seat and seal material for each end"],
  ["Acceptance criteria", "Gauges, medium, pressure, temperature, duration and leak limit"],
  ["Order details", "Quantity, market and packaging"],
];

export function SampleReviewSheet() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const brief = [
    "Custom brass adapter — request for sample review (not an approval)",
    ...fields.map(([label]) => label + ": " + (answers[label]?.trim() || "To confirm")),
  ].join("\n");

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setNotice("Copied. Paste the draft into your enquiry message.");
    } catch {
      preview.current?.focus();
      preview.current?.select();
      setNotice("Select Copy on your device or press Ctrl+C / ⌘C to copy the draft.");
    }
  }

  return (
    <section className={styles.sheet} id="review-sheet" aria-labelledby="sheet-title">
      <span className="eyebrow">Buyer worksheet</span>
      <h2 id="sheet-title">Prepare your own sample review</h2>
      <p>Describe your part, not the example above. Label A and B on your photo. Leave unknown details blank for us to confirm.</p>
      <div className={styles.fields}>
        {fields.map(([label, hint]) => (
          <label key={label}>
            {label}
            <textarea rows={2} maxLength={180} placeholder={hint} value={answers[label] ?? ""}
              onChange={(event) => {
                setAnswers({ ...answers, [label]: event.target.value });
                setNotice("");
              }} />
          </label>
        ))}
      </div>
      <label>Enquiry draft
        <textarea ref={preview} readOnly value={brief} rows={10} />
      </label>
      <p>Nothing is sent or saved here. Copy the draft before leaving this page and paste it into your message.</p>
      <button type="button" className="button" onClick={copyBrief}>Copy review draft</button>
      <p role="status">{notice}</p>
    </section>
  );
}
