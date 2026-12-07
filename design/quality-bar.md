# Design quality bar

Used by every design role and by the Design Critic. A design is not done because it renders; it must pass every line below.

## Visual
- One clear focal point per screen; hierarchy visible at a glance (squint test).
- Spacing from the token scale only; consistent rhythm; alignment to a grid.
- Type: a defined scale, at most two families, strong weight contrast between heading, body and label.
- Depth: layered surfaces (background, surface, raised) with soft layered shadows or borders, used consistently.
- Colour: neutral base, one brand colour, semantic colours for state; no colour-only meaning.
- Real content and real imagery or SVG. No lorem ipsum, grey placeholder boxes or stock gradients.
- Not generic: avoid default card grids, uniform rounded boxes, purple-to-blue gradients, filler icons.

## Product
- Every screen has empty, loading, error, no-permission and success states.
- Dense data views (tables, boards, dashboards) stay readable: sticky headers, aligned numbers, clear row states.
- Consistent components across screens; no one-off variants.

## Interaction
- Hover, focus, active and disabled states on every control.
- Motion has a purpose, uses the motion tokens, and has a reduced-motion alternative.

## Accessibility (WCAG 2.2 AA)
- Text contrast 4.5:1 (3:1 large text and UI parts), computed from the tokens.
- Full keyboard path, visible focus, labelled controls, 24px minimum targets.

## Responsive
- Defined for mobile, tablet and desktop; no horizontal scroll; touch targets sized for touch.
