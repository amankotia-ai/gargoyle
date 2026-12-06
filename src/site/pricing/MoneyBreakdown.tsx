import { computeBreakdown, inr, inrRange, mapConsultancyByPincode, type Breakdown, type EstimatorState } from './estimate';
import { context, money } from './copy';

/* Breakdown (design-system/components/Breakdown): where an installed price goes, a hundred slats split by share,
   then this estimate's own figures under a hairline, then the consultancy tiers. The shares follow from the
   pricing rules alone (GST 18% and installation 20% of hardware), so they hold for every estimate. */
/* The shares, read off the pricing rules themselves: price ₹1,00,000 of hardware and see what is added. */
const ref = computeBreakdown([{ item: { id: '', name: '', purchaseRate: 0, sellingRate: 100000, unit: 'pcs' }, quantity: 1, totalPrice: 100000 }], '');
const HW = ref.itemsLow, INS = ref.installationLow, GST = ref.gstLow;

export default function MoneyBreakdown({ state, b }: { state: EstimatorState; b: Breakdown }) {
  const sum = HW + INS + GST;
  const a = Math.round((HW / sum) * 100);
  const bb = Math.round(((HW + INS) / sum) * 100);
  const shares = [a, bb - a, 100 - bb];
  return (
    <section className="pr-money" aria-labelledby="pr-money-h">
      <h2 className="pr-sr" id="pr-money-h">{money.title}</h2>
      <div className="g-grid pr-mhead">
        <p className="g-amount">{a}%</p>
        <p className="g-lead">{money.lead} <span>{money.leadMute}</span></p>
      </div>
      <figure className="g-share" style={{ ['--a' as string]: `${a}%`, ['--b' as string]: `${bb}%` }}>
        <div
          className="g-slats" role="img"
          aria-label={`One hundred slats: ${shares[0]} ${money.hardware.toLowerCase()}, ${shares[1]} ${money.installation.toLowerCase()}, ${shares[2]} ${money.gst}.`}
        />
        <figcaption className="g-slats__legend">
          <span>{money.hardware} · {shares[0]}%</span>
          <span>{money.installation} · {shares[1]}%</span>
          <span>{money.gst} · {shares[2]}%</span>
        </figcaption>
      </figure>
      <dl className="g-metrics">
        <div><dt>{money.metricHardware(context.rooms(state.rooms, state.denRoom))}</dt><dd>{inr(b.itemsLow)}</dd></div>
        <div><dt>{money.metricInstallation}</dt><dd>{inrRange(b.installationLow, b.installationHigh)}</dd></div>
        <div><dt>{money.metricGst}</dt><dd>{inrRange(b.gstLow, b.gstHigh)}</dd></div>
      </dl>

      <div className="g-grid pr-tiers">
        <div>
          <h3 className="heading">{money.tiersTitle}</h3>
          <p>{money.tiersLine}</p>
        </div>
        <dl className="g-spec g-spec--first-strong">
          {money.tiers.map((t) => (
            <div key={t.where}><dt>{t.where}</dt><dd>{inr(mapConsultancyByPincode(t.sample))}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
