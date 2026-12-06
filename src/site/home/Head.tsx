/* design-system/components/SectionHead: display h2 on columns 1 to 8, lead on 9 to 12, bottoms aligned.
   "mirror" swaps them (lead left, h2 right-aligned), "solo" is the h2 alone. */
export default function Head({ id, h2, lead, quiet, mirror, solo }: {
  id: string; h2: string; lead?: string; quiet?: string; mirror?: boolean; solo?: boolean;
}) {
  const p = lead ? <p className="g-lead">{lead}{quiet && <> <span>{quiet}</span></>}</p> : null;
  const h = <h2 className="g-display" id={id}>{h2}</h2>;
  if (solo || !p) return <div className="g-head g-grid hm-solo">{h}</div>;
  return mirror
    ? <div className="g-head g-grid hm-mirror">{p}{h}</div>
    : <div className="g-head g-grid">{h}{p}</div>;
}
