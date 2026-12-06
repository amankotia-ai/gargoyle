# Layout

How pages are put together: the grid, the rhythm of sections and the order of the home page.

## Grid

- 12 equal columns, `--gutter` 24px, `--margin` 40px each side. Content runs edge to edge between the margins; there is no max-width container. Pictures may bleed off the right margin (RoomAccordion) but text never does.
- Below 980px: margin 20px, sections 96px apart, multi-column blocks stack in source order. There is one breakpoint, not a ladder of them.
- Column habits, reused everywhere:
  - **8 + 4**: section head (h2 in 1 to 8, lead in 9 to 12, bottoms aligned).
  - **4 + 8**: room list beside its picture; proof sentence beside a right-aligned h2 (mirrored head).
  - **5 + 7**: footer call to action beside the house elevation.
  - **Five equal columns**: the system cards, divided by `line` rules.
  - **Two by two**: the stat grid, in columns 5 to 12 beside its sentence.
  - **8 + 4**: estimator stage and sheet.

## Vertical rhythm

| Gap | Token | Where |
| --- | --- | --- |
| 168px | `space-168` (`--section`) | Between sections. |
| 144px | `space-144` | Hero h1 from the top of the viewport. |
| 96px | `space-96` | Section head to its content; footer grid row gap. |
| 72px | `space-72` | Between groups inside a section. |
| 36 to 48px | `space-36`, `space-48` | Drawing to caption block, button height. |
| 16 to 28px | `space-16` to `space-28` | Inside a component. |
| 44px | `row` | Every list and spec row. |

## Rules instead of boxes

- A section's content starts under a 1px `ink` rule when it is a list (rooms, specs, legend). Rows inside are divided by `line`.
- The first rule of a group, the selected row and the row after it are `ink`; all others `line`. This is how selection reads without fills.
- Never draw a rectangle around content to group it. Use space, then a rule.

## The home page, in order

The page answers a buyer's questions in order and says each thing once. Revised 6 December 2026: quiet hero, rooms before systems, no project cards, and the house shown once.

**One house per page.** The 3D house appears once on the home page, in the hero. Every later section is words, rules and line drawings, and the footer ends on its line elevation rather than the night house. A second scene on the same page reads as repetition, not proof.

1. **Header** (fixed over the hero, clear at the top, a blurred `veil` with a hairline once the page scrolls past 40px).
2. **Hero**: the h1, the line under it, and the button under the line, left-aligned, over the sky; the 3D Hill House stands in front of the h1, set lower in the frame than the kit's default (`data-sy="-0.3"`) so the words and button stay clear of the roof. Nothing else on the scene: no hotspots, device legend or orbit scrubber. The house settles from 58° to 24° and then holds still; it turns when dragged. Full viewport height, minimum 720px.
3. **Rooms** (what will my house do): four ruled rows under a 1px ink rule, words only. Number on column 1, room on 2 to 4, the moment on 5 to 9, its two devices as a SpecList on 10 to 12. Below 980px each row stacks in that order.
4. **Systems** (what do you install): section head, then five SystemCards (Lighting, Shades, Climate, Access, Cameras) with their line drawings.
5. **Estimate** on `cream` (what will it cost, how does it happen): what is included, a button to the estimator, then the Timeline.
6. **Proof** (why trust you): StatGrid, sourced numbers only, then the questions.
7. **Journal** on `cream`: two or three latest posts as text links.
8. **Night**: the footer's closing call to action beside the line elevation, `data-theme="dark"`.

## The decision flow pages

A separate, quieter layout for the three steps after the estimator (section 06): a 68px header bar with the brand, Steps centred and a back link; then a two-column body, 320px of context on the left (the house, the estimate so far) and the tray on the right, with 56px between. No footer, no navigation, nothing that leads away. Below 980px the context column moves above the tray.

Other pages (System, Pricing, Projects, Journal post, Contact) reuse these blocks. A page never has more than one display-size heading per section, and never two Night sections.

## Pictures

- Every picture of a home is the shared house kit (`scene/house-scene.js`), live or as a still captured from it. Never a photograph.
- Aspect ratios: 1:1, 3:4, 4:5 for project cards; 1536:1088 for the live room scene; 16:9 only for video.
- Pictures sit on their block's ground (`cream` in project cards) until the first frame is drawn, never on a grey skeleton shimmer.
- The kit draws each picture at the size of its box, so nothing is cropped: framing is the camera view, chosen per picture so the lit part of the house stays in frame.
