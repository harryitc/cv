---
id: listing-page-pattern
title: Listing Page Pattern
type: page-pattern
category: 06-page-patterns
disciplines:
  - UX
  - UI
  - InformationArchitecture
  - Interaction
  - Responsive
status: draft
version: 0.1.0
created: "2026-11-28"
updated: "2026-11-28"
summary: "A reusable page structure for finding, scanning, filtering, and acting on a collection of records."
tags:
  - admin
  - data-management
  - search
  - filtering
  - table
applies_to:
  - admin-systems
  - enterprise-applications
  - record-management
  - LMS
  - CRM
  - ERP
evidence_level: not_assessed
confidence: not_assessed
related:
  - data-table-guidelines
  - search-pattern
  - filtering-pattern
  - pagination-pattern
  - empty-state-pattern
sources: []
---

# Listing Page Pattern

> Illustrative starting pattern for data-management interfaces. It is not a mandatory layout; adapt it to the user task, data shape, permissions, and project design system.

## Page purpose

Help users locate, understand, compare, and act on records in a collection.

## Primary user tasks

- Find a specific record.
- Understand the current collection and its status.
- Narrow results by relevant attributes.
- Sort or compare records.
- Open, edit, export, archive, or delete records when permitted.
- Perform bulk actions when the task and risk level justify them.

## Recommended page anatomy

1. **Page header:** title, short context when needed, and one clearly prioritized primary action.
2. **Collection summary (optional):** total count or meaningful status summary, only when it helps users interpret the collection.
3. **Toolbar:** search, commonly used filters, view controls, and secondary actions.
4. **Advanced filters (conditional):** less common filter dimensions, preferably with a clear applied-filter summary.
5. **Main collection:** table, list, or cards chosen according to the information and task.
6. **Selection/action area:** bulk actions appear when selection is active and only for authorized operations.
7. **Pagination or incremental loading:** provide context about the current result set and navigation.

## Choosing the main content pattern

| Data/task characteristics | Consider | Reason / trade-off |
|---|---|---|
| Many records with several attributes to compare | Data table | Supports scanning across consistent fields; can become dense on small screens |
| Records are primarily visual or have rich previews | Card/grid | Supports visual recognition; comparison across many fields may be weaker |
| Small, ordered collection with a clear sequence | List | Lightweight and easy to scan |
| User needs to explore relationships or locations | Specialized visualization | Use only when the visual encoding helps the task and has an accessible alternative |

## Filter and search guidance

- Put the most frequently used search/filter controls near the collection they affect.
- Use labels that match the user's domain language.
- Distinguish applied filters from available filters.
- Provide a clear way to remove one filter and reset all filters.
- Preserve filters and sort state when navigating to a record and returning, when feasible.
- Avoid presenting every possible filter by default; prioritize by frequency and task importance.
- Do not rely on color alone to communicate filter state or record status.

## Action hierarchy

- Use one primary page-level action for the most important create/import task when applicable.
- Put common record-level actions where users can associate them with the correct row/card.
- Put destructive actions behind deliberate confirmation when the impact warrants it; explain consequences and offer undo when safe and feasible.
- Do not show actions the current user cannot perform unless there is a clear read-only explanation.
- Show bulk actions only after selection, and communicate how many records are affected.

## Required states to consider

- Initial/loading.
- Populated result set.
- No records exist yet (first-use empty state).
- No results match the current search/filter.
- Error loading records.
- Partial data or stale data, if applicable.
- Permission denied or read-only access.
- Selection active and bulk action in progress.

Do not use the same empty-state message for “there is no data yet” and “the current filters returned no results”; the next useful action differs.

## Responsive behavior

- Decide which fields are essential on narrow screens and which can move to a detail view.
- Do not simply shrink a wide data table until text becomes unreadable.
- Consider horizontal scrolling only when it remains discoverable and usable; provide an alternative where the task requires frequent comparison.
- Keep primary actions and filter access reachable without consuming the entire viewport.
- Re-evaluate bulk actions and row actions for touch input.

## Accessibility

- Use semantic table markup for tabular data, with appropriate headers and associations.
- Ensure search, filters, pagination, row actions, and selection controls have accessible names.
- Preserve visible keyboard focus and logical tab order.
- Communicate sorting and selection state programmatically.
- Do not communicate status through color alone.
- Announce result-count changes and asynchronous updates appropriately without creating excessive screen-reader noise.

## Common anti-patterns

- Too many primary actions competing in the page header.
- A toolbar containing every available filter, regardless of usage.
- Icons without accessible names or clear meaning.
- Row-level actions that are difficult to discover or accidentally triggered.
- No distinction between first-use empty state and filtered no-results state.
- Destructive bulk action without a clear affected-record count or consequence.
- A table that is technically responsive but unusable because every column is compressed.

## Review checklist

- [ ] The page's primary task and collection scope are clear.
- [ ] The selected presentation (table/list/cards) matches the data and user task.
- [ ] Search and filters are prioritized by actual user needs.
- [ ] Applied filters and result count are understandable.
- [ ] Actions respect permissions and have a clear hierarchy.
- [ ] First-use empty and no-results states are different.
- [ ] Loading, error, partial-data, and read-only states are addressed.
- [ ] Responsive behavior preserves task completion.
- [ ] Keyboard and screen-reader interactions are considered.

## Sources and evidence notes

No external sources are attached to this illustrative draft. Validate component-specific accessibility and behavior against the project's design system and applicable standards before promotion.
