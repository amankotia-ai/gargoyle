import { night as copy } from './content';
import Chapter from './Chapter';

/* Chapter seven: Good night. The camera is back where the day began, the whole house in the frame, lit from
   inside, and as the chapter is read the house goes to bed: the lights go out room by room, the door locks, and
   what works through the night stays on. Notes pinned to the house say each thing as it happens (Story's MARKS).
   The scenes can be run by name as well (data-scene): the house on the page does what the scene does, and the
   line under them says what that was. Until the scene kit runs, the line is Good night's own. */
export default function Night() {
  const now = copy.scenes.find((s) => s.id === 'night') || copy.scenes[0];
  return (
    <Chapter shot="night" id="hm-night">
      <h2 className="hm-ch__h" id="hm-night">{copy.h2}</h2>
      <p className="g-lead">{copy.lead}</p>
      <div className="g-seg hm-scn" role="group" aria-label={copy.scenesLabel}>
        {copy.scenes.map((s) => (
          <button type="button" key={s.id} className={s.id === now.id ? 'on' : undefined} aria-pressed={s.id === now.id} data-scene={s.id} data-says={s.says}>
            {s.name}
          </button>
        ))}
      </div>
      <p className="hm-scn__says" data-scene-says aria-live="polite">{now.says}</p>
    </Chapter>
  );
}
