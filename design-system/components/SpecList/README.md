# SpecList

A definition list of facts: label in slate on the left, value on the right, 10px rows divided by 1px hairlines.

## Anatomy
- `dl.g-spec > div > dt + dd`. Each row: flex, space-between, gap `space-16`, padding 10px 0, 1px `line` top border.
- `dt`: `slate`, never wraps. `dd`: ink, right-aligned.
- `g-spec--first-strong`: first rule in `ink`, for a list that starts a block.

## Rules
- Facts only. Units after a space ("Under 4 hours", "320 sq ft"). Indian number grouping.
- Up to eight rows. More than that is a table.
- Used in system cards (three rows), accordion items, the estimator sheet, and project details.
