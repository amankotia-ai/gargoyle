import { Link } from 'react-router-dom';
import markInk from './logos/gargoyle-mark-ink.svg';
import wordInk from './logos/gargoyle-wordmark-ink.svg';
import markLight from './logos/gargoyle-mark-light.svg';
import wordLight from './logos/gargoyle-wordmark-light.svg';

/* The header lockup (g-brand): ink pair on Day grounds, light pair on Night ones.
   tone="auto" renders both and lets the theme choose (shell.css), so it follows data-theme without a re-render. */
export default function Brand({ tone = 'auto', onClick }: { tone?: 'auto' | 'light'; onClick?: () => void }) {
  return (
    <Link className={`g-brand g-brand--${tone}`} to="/" aria-label="Gargoyle home" onClick={onClick}>
      {tone === 'auto' && (
        <span className="g-brand__day">
          <img className="mark" src={markInk} alt="" width={36} height={26} />
          <img className="word" src={wordInk} alt="" width={102} height={14} />
        </span>
      )}
      <span className="g-brand__night">
        <img className="mark" src={markLight} alt="" width={36} height={26} />
        <img className="word" src={wordLight} alt="" width={102} height={14} />
      </span>
    </Link>
  );
}
