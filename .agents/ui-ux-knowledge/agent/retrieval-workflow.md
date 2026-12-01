# Knowledge Retrieval Workflow

## Goal

Retrieve a small, relevant set of knowledge articles for the current design task. Do not load the entire Knowledge Base by default.

## Retrieval steps

1. Consult `architecture/agent-design-decision-model.md` for material design decisions. Use `architecture/discipline-map.md` to distinguish UX, UI, Interaction, IA, Design System, Accessibility, Responsive and Frontend concerns.
2. Extract entities from the request: page type, component names, user task, domain, platform, data volume, interaction, responsive/accessibility needs.
3. Resolve the project context from `projects/<project-name>/project-design-context.md`, when present.
4. Use `knowledge/knowledge-index.md` to locate candidate files.
5. Retrieve in this order:
   - One relevant page pattern or interaction pattern.
   - Component guidelines for the main components.
   - Applicable UX principles/laws.
   - Visual design guidance if visual hierarchy or layout is in scope.
   - Accessibility/responsive guidance.
   - Implementation guidance only when coding decisions are required.
6. Prefer articles with matching `applies_to`, `tags`, and domain. Prefer `verified`, then `reviewed`, then `draft`.
7. Read related articles only when they resolve a real dependency or decision. Avoid following every `related` link.
8. Check for deprecated articles and superseding IDs.
9. Resolve conflicts using `architecture/diagrams/06-project-context-precedence.mmd`: applicable standards/security/platform constraints, business requirements, approved project design system, reviewed/verified shared patterns, then general principles/heuristics.
10. Summarize the applicable decisions, not the whole source documents.

## Retrieval queries by task

| Task | Search terms / category |
|---|---|
| Design a page from scratch | page type, page-pattern, user task, domain |
| Choose a component | component name, component-guideline, interaction pattern |
| Improve an existing screen | visual hierarchy, usability, heuristic, design evaluation |
| Design a complex form | form, validation, progressive disclosure, error prevention |
| Design a data-heavy view | data table, filtering, sorting, pagination, bulk actions, density |
| Improve mobile experience | responsive, breakpoint, touch target, navigation |
| Accessibility review | WCAG, keyboard, focus, accessible name, contrast |
| Implement a design | semantic HTML, component architecture, design tokens, UI state |

## Retrieval limits

- Start with 3–7 highly relevant articles, not dozens.
- Expand only when a key decision is unsupported or articles conflict.
- If no relevant article exists, use established platform standards and project context, then mark the knowledge gap for later curation.
- Do not create new shared knowledge automatically from an unverified one-off decision. Propose a new article or update for human review.
