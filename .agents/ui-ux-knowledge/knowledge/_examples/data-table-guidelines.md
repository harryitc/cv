---
id: data-table-guidelines
title: Data Table Guidelines
type: component-guideline
category: 05-component-guidelines
disciplines:
  - UX
  - UI
  - Interaction
  - Accessibility
status: draft
version: 0.1.0
created: "2026-11-28"
updated: "2026-11-28"
summary: "Guidance for choosing, structuring, and implementing tables used to scan, compare, and manage structured records."
tags:
  - data-table
  - enterprise
  - data-density
  - sorting
  - selection
applies_to:
  - admin-systems
  - enterprise-applications
  - LMS
  - CRM
  - ERP
evidence_level: not_assessed
confidence: not_assessed
related:
  - listing-page-pattern
  - filtering-pattern
  - pagination-pattern
  - bulk-actions-pattern
sources: []
---

# Data Table Guidelines

> Illustrative draft. The exact interaction, density, and visual rules must align with the product's design system and validated user tasks.

## Purpose

Use a data table when users need to scan, sort, compare, or manage records that share a consistent set of attributes.

## When to use

- Users compare values across multiple records and columns.
- Records share a stable schema.
- Column headers and row alignment improve scanning.
- Sorting, selection, or row-level actions are important to the task.

## When not to use

- Each item is primarily visual or has a rich, irregular content structure.
- Users need to understand a sequence or narrative rather than compare attributes.
- The number of columns creates an unmanageable experience on the target viewport and the task does not support a meaningful responsive alternative.

## Anatomy

- Table container and optional caption/description.
- Header row with clear column labels.
- Body rows representing records.
- Optional selection column.
- Optional row actions.
- Optional summary/footer and pagination controls.

## Column design

- Put the most decision-relevant attributes earlier, considering scanning direction and user tasks.
- Use domain language in headings; avoid unexplained internal field names.
- Align values consistently by data type where it improves comparison.
- Keep dates, numbers, identifiers, and statuses formatted consistently.
- Avoid showing every available database field. Prioritize the fields users need to complete the task.
- Use truncation only when the full value can be discovered without losing critical meaning; provide an appropriate detail path.
- Do not encode the only meaning through color or icons.

## Sorting and filtering

- Make sortable columns discoverable and indicate current sort direction programmatically and visually.
- Only offer sorting where the ordering has meaningful semantics.
- Keep active filters visible and removable.
- Distinguish server-side sorting/filtering from client-side behavior when that affects result expectations.

## Selection and bulk actions

- Provide a clear selected-row state.
- Communicate the number of selected records.
- Define whether selection applies to the current page or all matching results.
- Confirm the scope before high-impact bulk operations.
- Respect per-record permissions and mixed-permission selections.

## Density and sizing

Choose row density based on the work context: frequent scanning of many records may benefit from compact density, while novice users or touch-oriented contexts may need more breathing room. Use project tokens and user testing to select actual dimensions; do not treat one pixel value as universal.

## States

- Loading: preserve enough structure to orient users without implying inaccurate data.
- Empty collection: explain how records are created/imported when relevant.
- No matching results: explain that filters/search produced no matches and offer clear recovery actions.
- Error: explain whether retry is possible and whether user input/filters are preserved.
- Partial/stale data: communicate the limitation where it affects decisions.
- Read-only: do not imply that disabled actions are available.

## Responsive behavior

- Identify essential columns for narrow screens.
- Consider a row-to-detail pattern, prioritized columns, or a purpose-built mobile presentation.
- Use horizontal scrolling only when users can discover it and still operate the table reliably.
- Avoid turning every row into an oversized card if cross-record comparison is central to the task.

## Accessibility

- Use a semantic HTML table for tabular relationships; do not use ARIA grid behavior unless the interaction model genuinely requires it and is implemented completely.
- Associate header cells with data cells appropriately.
- Give icon-only controls accessible names.
- Ensure sort, selection, and expanded-row state is available to assistive technology.
- Support keyboard access and visible focus for all interactive controls.
- Provide text labels or another non-color cue for status.

## Anti-patterns

- Too many columns without prioritization.
- Ambiguous abbreviations in headers.
- Sorting indicators that are only color changes.
- Selection that silently changes scope from current page to all results.
- Actions hidden behind hover only, making them inaccessible to touch and keyboard users.
- Using a table for content that is not meaningfully tabular.

## QA checklist

- [ ] Table is the right presentation for the task.
- [ ] Columns are prioritized by user value.
- [ ] Headers and value formats are understandable and consistent.
- [ ] Sorting/filtering behavior and current state are clear.
- [ ] Selection scope and bulk-action consequences are clear.
- [ ] Loading, empty, no-results, error, and read-only states are covered.
- [ ] Narrow-screen behavior is usable.
- [ ] Semantic table structure, keyboard access, focus, and non-color status cues are present.

## Sources and evidence notes

No external sources are attached to this illustrative draft. Validate semantic and accessibility implementation against the applicable HTML and WCAG/WAI guidance before promotion.
