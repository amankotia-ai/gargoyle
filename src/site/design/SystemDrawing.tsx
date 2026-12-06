import { useEffect, useRef } from 'react';

/* The five system line drawings of SystemCards: front elevations on a 200 x 212 box, standing on a ground line
   at y 208, styled by .g-draw in bundle.css. Each acts out its system when the card is hovered or the svg has .on.
   One source for Home and Solutions; design-system/components/SystemCards/preview.html carries the same markup.
   The markup is static, so rendering it as HTML is safe. */
export const SYSTEM_DRAWINGS: Record<string, string> = {
  /* A dining pendant over a table between two chairs, a two-gang switch on the wall.
     On: the bulb and the switch LED light, a cone of light falls on the table. */
  lighting: `
<path class="lit" d="M71 97 L46 150 H154 L129 97 Z"/>
<path class="hl" d="M76 0 H124"/>
<rect x="93" y="0" width="14" height="3"/>
<path d="M100 3 V64"/>
<rect x="96" y="64" width="8" height="5"/>
<circle class="bulb" cx="100" cy="98" r="6.5"/>
<path class="gl" d="M68 95 C68 78 82 69 100 69 C118 69 132 78 132 95 Z"/>
<path class="hl" d="M75 89 C76 81 83 75 93 73"/>
<rect x="36" y="150" width="128" height="5"/>
<path class="hl" d="M46 155 V161 H154 V155"/>
<path d="M48 155 L52 208 M152 155 L148 208"/>
<path d="M14 140 L17 176 L13 208 M17 172 H42 V176 H17 M41 176 L43 208"/>
<path d="M186 140 L183 176 L187 208 M183 172 H158 V176 H183 M159 176 L157 208"/>
<rect x="184" y="96" width="14" height="20" rx="2"/>
<path class="hl" d="M191 99.5 V112.5"/>
<circle class="led" cx="187.5" cy="99.5" r="1.2"/>
<path class="th" d="M0 208 H200"/>`,

  /* Pinch-pleat curtains on a ceiling rail, a Curtain E1 motor at each leading edge, a window onto the hills.
     On: the panels gather to the sides with their motors, daylight fills the glass. */
  shades: `
<rect x="40" y="32" width="120" height="148"/>
<rect class="gl" x="46" y="38" width="108" height="136"/>
<rect class="lit" x="46" y="38" width="108" height="136"/>
<path class="hl" d="M46 140 C62 128 74 134 88 124 C102 114 116 128 132 120 C140 116 148 118 154 116"/>
<path class="hl" d="M46 156 C66 148 84 154 104 146 C122 139 138 148 154 142"/>
<path d="M100 38 V174 M46 70 H154"/>
<path d="M34 180 H166 V185 H34 Z"/>
<path d="M14 16 H186 M14 13 V19 M186 13 V19"/>
<path class="hl" d="M30 8 V16 M100 8 V16 M170 8 V16"/>
<g class="mv lo">
  <path class="fab" d="M18 18 H101 V203 Q95.5 207 90 203 T79 203 T68 203 T57 203 T46 203 T35 203 T24 203 Q21 205 18 203 Z"/>
  <path class="hl" d="M18 30 H101"/>
  <path d="M24 30 V203 M46 30 V203 M68 30 V203 M90 30 V203"/>
  <path class="hl" d="M35 30 V203 M57 30 V203 M79 30 V203"/>
</g>
<g class="mv ro">
  <path class="fab" d="M182 18 H99 V203 Q104.5 207 110 203 T121 203 T132 203 T143 203 T154 203 T165 203 T176 203 Q179 205 182 203 Z"/>
  <path class="hl" d="M99 30 H182"/>
  <path d="M110 30 V203 M132 30 V203 M154 30 V203 M176 30 V203"/>
  <path class="hl" d="M121 30 V203 M143 30 V203 M165 30 V203"/>
</g>
<g class="mv tl"><rect class="fab" x="88" y="11" width="11" height="9" rx="2"/><circle class="led" cx="92" cy="15.5" r="1.2"/></g>
<g class="mv tr"><rect class="fab" x="101" y="11" width="11" height="9" rx="2"/><circle class="led" cx="108" cy="15.5" r="1.2"/></g>
<path class="th" d="M0 208 H200"/>`,

  /* A split AC above a sofa, a temperature sensor on the wall.
     On: the sensor signals, the vane opens, air falls toward the sofa and the room reads 24 instead of 28. */
  climate: `
<rect x="24" y="22" width="152" height="48" rx="6"/>
<path class="hl" d="M44 28 H156 M44 32 H156"/>
<path class="hl" d="M24 56 H176"/>
<circle class="led" cx="160" cy="44" r="1.6"/>
<path class="mv vane co" d="M36 70 H164 L160 75 H40 Z"/>
<g class="mv fade drop">
  <path class="ds" d="M70 84 C64 100 76 116 66 136"/>
  <path class="ds" d="M100 84 C94 102 106 120 96 140"/>
  <path class="ds" d="M130 84 C124 104 136 124 126 144"/>
  <path class="sl" d="M65.5 130.2 L66 136 L70.9 132.8 M95.5 134.2 L96 140 L100.9 136.8 M125.5 138.2 L126 144 L130.9 140.8"/>
</g>
<rect x="152" y="104" width="32" height="32" rx="5"/>
<text class="sm mv out" x="168" y="124" text-anchor="middle">28°</text>
<text class="sm mv fade" x="168" y="124" text-anchor="middle">24°</text>
<path class="mv fade sl" d="M161 96 Q168 91 175 96 M157 91 Q168 83 179 91"/>
<rect x="30" y="160" width="96" height="22" rx="4"/>
<path class="hl" d="M78 160 V182"/>
<rect x="30" y="182" width="96" height="10" rx="2"/>
<rect x="16" y="170" width="14" height="28" rx="4"/>
<rect x="126" y="170" width="14" height="28" rx="4"/>
<path d="M30 192 V198 H126 V192"/>
<path d="M22 198 V208 M134 198 V208"/>
<path class="th" d="M0 208 H200"/>`,

  /* A grooved timber front door under a concrete canopy, a keypad lock with a lever, a video doorbell, a planter.
     On: the doorbell and lock light, the bolt draws back, then the door swings open onto a lit hall. */
  access: `
<rect x="36" y="12" width="128" height="6"/>
<path class="hl" d="M50 208 V24 H150 V208"/>
<path d="M56 208 V30 H144 V208"/>
<rect class="gl" x="62" y="34" width="76" height="174"/>
<rect class="lit" x="62" y="34" width="76" height="174"/>
<g class="mv hinge">
  <rect class="fab" x="62" y="34" width="76" height="173"/>
  <path class="hl" d="M62 52 H138 M62 70 H138 M62 88 H138 M62 106 H138 M62 124 H138 M62 142 H138 M62 160 H138 M62 178 H138 M62 196 H138"/>
  <rect class="fab" x="118" y="92" width="13" height="38" rx="3"/>
  <circle class="led" cx="124.5" cy="97.5" r="1.3"/>
  <circle class="ink" cx="122" cy="105" r="1"/><circle class="ink" cx="127" cy="105" r="1"/>
  <circle class="ink" cx="122" cy="110" r="1"/><circle class="ink" cx="127" cy="110" r="1"/>
  <circle class="ink" cx="122" cy="115" r="1"/><circle class="ink" cx="127" cy="115" r="1"/>
  <circle class="hl" cx="124.5" cy="123" r="3"/>
  <rect class="fab" x="100" y="136" width="26" height="4.5" rx="2.25"/>
  <circle class="fab" cx="124.5" cy="138.25" r="3.5"/>
  <rect class="mv bolt" x="137" y="111" width="9" height="4"/>
</g>
<rect x="156" y="96" width="11" height="28" rx="5.5"/>
<circle cx="161.5" cy="103.5" r="2.5"/>
<circle class="led" cx="161.5" cy="116" r="3"/>
<path d="M18 184 H42 L39 208 H21 Z"/>
<path class="hl" d="M30 184 C29 170 22 162 14 158 M30 184 C31 168 37 158 44 152 M30 184 C30 168 29 156 31 142 M30 184 C26 177 20 175 12 175 M30 184 C34 177 40 175 46 172"/>
<path class="th" d="M0 208 H200"/>`,

  /* A bullet camera under the eave of a hatched wall section, its field of view over a person walking a dog.
     On: the camera LED lights, the view glows, then detection boxes frame the person and the pet. */
  cameras: `
<path class="hl" d="M0 10 L10 0 M0 26 L10 16 M0 42 L10 32 M0 58 L10 48 M0 74 L10 64 M0 90 L10 80 M0 106 L10 96 M0 122 L10 112 M0 138 L10 128 M0 154 L10 144 M0 170 L10 160 M0 186 L10 176 M0 202 L10 192"/>
<path d="M10 0 V208"/>
<path d="M10 14 H52 V19 H10"/>
<path class="lit soft" d="M71 59 L200 140 V208 H104 Z"/>
<path class="ds" d="M71 59 L200 140 M71 59 L104 208"/>
<rect x="10" y="30" width="5" height="22" rx="1"/>
<path d="M15 41 H23"/>
<circle cx="25.5" cy="41" r="2.5"/>
<g transform="rotate(22 28 41)">
  <path d="M27 31 H75 V35"/>
  <rect class="fab" x="28" y="34" width="42" height="15" rx="4"/>
  <rect x="70" y="37" width="4" height="9" rx="1"/>
  <circle class="led" cx="35" cy="41.5" r="1.4"/>
</g>
<circle class="fab" cx="141" cy="138" r="6"/>
<path class="fab" d="M136 148 Q141 145 146 148 L146 176 L152 207 H148 L141 184 L135 207 H131 L136 176 Z"/>
<path d="M146 151 L151 171"/>
<path class="fab" d="M175 192 H191 V198 H175 Z"/>
<path class="fab" d="M178 193 L176 186 L172 184 L168 186 L164 188 V190 L170 191 L174 195 Z"/>
<path d="M173 185 L174 181 L176 186 M177 198 V207 M180 198 V207 M187 198 V207 M190 198 V207 M191 193 Q195 190 196 185"/>
<g class="mv pop">
  <path d="M125 132 V126 H131 M151 126 H157 V132 M157 200 V206 H151 M131 206 H125 V200 M161 185 V179 H167 M192 179 H198 V185 M198 200 V206 H192 M167 206 H161 V200"/>
  <rect class="chip" x="125" y="113" width="33" height="10" rx="1.5"/>
  <text class="xs" x="128.5" y="121">Person</text>
  <rect class="chip" x="161" y="166" width="19" height="10" rx="1.5"/>
  <text class="xs" x="164.5" y="174">Pet</text>
</g>
<path class="th" d="M0 208 H200"/>`,
};

/* Touch screens have no hover, so there the drawing acts itself out while it is well inside the viewport. */
export function SystemDrawing({ id }: { id: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || !window.matchMedia('(hover: none)').matches) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('on', e.intersectionRatio >= 0.6), { threshold: [0, 0.6] });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg
      ref={ref}
      className="g-draw"
      viewBox="0 0 200 212"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: SYSTEM_DRAWINGS[id] ?? '' }}
    />
  );
}
