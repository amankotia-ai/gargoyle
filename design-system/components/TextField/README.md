# TextField

An underline input: slate label above, a 44px field with a single 1px ink rule beneath, and the error written out in words below.

## Anatomy
- Label: `body`, `slate`, 6px above the field.
- Field: height `row` (44px), no box, no radius, 1px `ink` bottom rule. Placeholder `slate`.
- Focus: the rule doubles to 2px (an extra 1px box-shadow). No glow.
- Invalid: rule and message in `error`; message is `small` (13px), linked with `aria-describedby`, plus `aria-invalid="true"` on the input.
- Inline variant (`g-inline`): input and a text button share one rule. Used for the newsletter in the night footer.

## Rules
- Ask for as little as possible. The consultation form needs name, WhatsApp number and pincode; the pincode sets the consultancy tier, so explain that next to the field.
- Error text says how to fix it ("Enter all six digits of your pincode."), never "Invalid input".
- Use the right input modes: `inputmode="numeric"` for pincode, `type="tel"` for phone, `autocomplete` everywhere.
- Every field has a visible label. Placeholders are examples, not labels.
- The form must actually submit somewhere and confirm in words. (The current site's contact form does not submit: fix that in the rebuild.)
