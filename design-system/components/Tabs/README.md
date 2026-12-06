# Tabs

Three tab forms share one rule (the chosen item turns ink, the rest stay slate): big numbered category tabs, underline tabs for a sheet, and a quiet view switch.

## Category tabs (`g-ptabs`)
- Five equal columns under a 1px `ink` rule. Each: the number in `body` slate, then the name in `heading` (24px, 500).
- Chosen: ink, plus an 8px `lamp` dot after the name with `shadow-ring`.
- Padding 14px top, 28px bottom. Use for the estimator's rooms and any five-way choice. Two columns below 980px.

## Underline tabs (`g-stabs`)
- Labels in `body`, 28px apart, over a 1px `ink` rule. Chosen: ink plus a 2px ink bar on the rule.
- Use inside a sheet: "Devices / Breakdown".

## View switch (`g-views`)
- Text buttons 28px apart; the chosen one gets a 1px ink underline. For camera views of a 3D stage or plan: "Plan / Wiring / Scene".

## Rules
- Real tabs (`role="tab"`, `aria-selected`) only when they swap a panel. The view switch is a pressed-button group.
- Numbers are two digits ("01"), slate, and match the numbered markers in drawings and the 3D hero.
- Lamp appears only on category tabs, because the chosen room is the one being "lit" in the estimator.
