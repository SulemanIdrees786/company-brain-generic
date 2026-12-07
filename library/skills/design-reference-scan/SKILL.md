---
name: design-reference-scan
description: Use when the owner shares reference screens, URLs or screenshots for a UI and wants the layout, spacing, typography and navigation patterns turned into a design brief, without copying branding or assets. Triggers on "use these screens as reference", "make it look like this", "design inspiration", "study these layouts".
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Design reference scan

Learn the patterns, not the brand. Output feeds `company-design`, and its Design gate still applies (ADR-0007).

## Steps

1. **List the references.** Use only the links and images the owner gave. Do not scrape sites that forbid it.
2. **Extract patterns** from each reference:
   - layout grid and columns;
   - spacing scale (observed, approximate, unless measured);
   - type scale and hierarchy;
   - navigation pattern;
   - component set (tables, cards, forms, filters);
   - states (empty, loading, error, no permission).
3. **Write a brief:**
   - patterns to adopt, in generic terms;
   - patterns to avoid;
   - open questions for the owner.
4. **Hand over** to `company-design`. Do not start building visuals here.

## Rules

- Never copy logos, brand colours, illustrations, icons or copy text.
- Label every measurement "observed, approximate" unless it was measured.
- Keep each reference's source link in the brief, so the owner can check it.
