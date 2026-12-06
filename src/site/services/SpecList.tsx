import type { Spec } from './content';

/* SpecList (g-spec): label in slate on the left, value on the right, hairline rows. `strong` gives the
   first rule ink, for a list that starts a block. Facts only, up to eight rows. */
export default function SpecList({ rows, strong, className }: { rows: Spec[]; strong?: boolean; className?: string }) {
  const cls = ['g-spec', strong ? 'g-spec--first-strong' : '', className ?? ''].filter(Boolean).join(' ');
  return (
    <dl className={cls}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
