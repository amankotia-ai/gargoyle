import { useEffect, useRef, useState } from 'react';
import { tick } from '../design';

/* A live money figure: when the text changes, only the changed digits settle in (Gargoyle.tick).
   React writes the first value once (server and client agree); after that tick() owns the node's text, so React
   never reconciles children that tick() has replaced. */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default function Tick({ text, className, dir }: { text: string; className?: string; dir?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [first] = useState(text);
  useEffect(() => {
    if (ref.current) tick(ref.current, text, dir);
  }, [text, dir]);
  return <span ref={ref} className={className} dangerouslySetInnerHTML={{ __html: esc(first) }} />;
}
