---
id: progressive-disclosure
title: Progressive Disclosure
type: principle
category: 01-ux-principles-laws
disciplines:
  - UX
  - Interaction
status: draft
version: 0.1.0
created: "2026-11-28"
updated: "2026-11-28"
summary: "Reveal information and options in stages so users can focus on the current task without losing access to relevant detail."
tags:
  - complexity-management
  - forms
  - settings
  - information-hierarchy
applies_to:
  - complex-forms
  - settings-pages
  - configuration-flows
evidence_level: not_assessed
confidence: not_assessed
related:
  - cognitive-load
  - recognition-over-recall
  - accordion-pattern
  - multi-step-form-pattern
sources: []
---

# Progressive Disclosure

> Example article for validating the template. This draft is not a verified research summary; add and check authoritative sources before promoting it.

## Definition

Progressive Disclosure is a design approach that presents the information and controls most relevant to the current task first, while making secondary or advanced details available when they become relevant.

## Problem it addresses

A screen that exposes every option at once can make it harder to identify the main task, understand the available choices, and avoid mistakes. Hiding too much creates the opposite problem: users may not discover information they need.

## Why it matters

The aim is not minimalism for its own sake. The aim is to manage complexity while preserving discoverability and user control.

## When to apply

- A task has a small set of common choices and a larger set of infrequently used advanced options.
- Optional configuration is not needed by every user or on every visit.
- Details can be grouped without preventing users from comparing information that must be seen together.
- A staged workflow makes the next action clearer without concealing important consequences.

## When not to apply

- Users must compare several options simultaneously to make a safe or informed decision.
- The hidden information changes the meaning, cost, risk, or consequence of the visible choice.
- Users repeatedly need the supposedly secondary options and the extra reveal action becomes friction.
- The design makes important controls difficult to discover or inaccessible to keyboard/screen-reader users.

## Practical guidance

1. Identify the primary task and the minimum information required to complete it correctly.
2. Keep critical information, consequences, and required fields visible at the decision point.
3. Group genuinely secondary options under clear labels such as “Advanced settings”.
4. Make the reveal control discoverable and describe what will appear.
5. Preserve entered values when a section is collapsed or expanded.
6. Avoid nesting many disclosure levels; excessive nesting makes options hard to find.
7. Consider whether a searchable or categorized settings page is better than repeatedly hiding options.
8. Track whether users overlook important options or repeatedly expand the same section; revise the grouping when evidence indicates friction.

## Possible UI patterns

- Expandable section / disclosure panel.
- Accordion, when sections are logically grouped and the content model supports it.
- Advanced settings area.
- Step-by-step form, when the task has a meaningful sequence or dependency.
- Detail-on-demand panel, when secondary information is contextual.

These patterns are not interchangeable. Choose based on whether users need to compare sections, move through a sequence, or inspect contextual detail.

## Example: account configuration

**Context:** Most users only need to set an account name and status. Administrators may also need retention, integration, and security options.

**Potential design:** Show name and status in the main form. Place less frequently used integration options in a clearly labeled advanced section. Keep security consequences visible wherever they affect the user's decision.

**Why this may work:** The common task remains focused while advanced controls remain available.

**Trade-off:** Some administrators may need the advanced section often. Usage data or user feedback should determine whether those controls should remain collapsed by default.

## Anti-patterns

- Hiding required fields in an unlabeled collapsed section.
- Hiding fees, data loss, permission impact, or security consequences behind “More”.
- Making users expand multiple nested accordions to locate one setting.
- Using a multi-step wizard when users need to compare all choices at once.

## Accessibility considerations

- Use a control with an accessible name that communicates the section being expanded.
- Expose expanded/collapsed state programmatically (for example, through the appropriate native element or ARIA state).
- Ensure the disclosure control is keyboard operable and has visible focus.
- Keep focus behavior predictable when content is revealed or hidden.

## Responsive considerations

Progressive disclosure can be useful on narrow screens, but do not use mobile layout as an excuse to conceal critical information. Verify that labels, expanded content, and actions remain understandable and operable at each supported viewport.

## Frontend implementation notes

- Keep the expanded state explicit and predictable.
- Do not discard form values when content is collapsed.
- Ensure hidden content is not accidentally focusable or exposed as visible to assistive technology.
- Decide whether sections are independently expandable or mutually exclusive; follow the content and task model rather than defaulting to one behavior.

## Review questions

- [ ] Is the primary task clear without expanding secondary content?
- [ ] Are important consequences and required information visible at the right decision point?
- [ ] Are hidden options easy to discover?
- [ ] Does the design avoid excessive reveal steps?
- [ ] Are keyboard, focus, and accessible expanded-state behaviors defined?

## Sources and evidence notes

No sources have been attached to this illustrative draft. Before marking this article `reviewed` or `verified`, add authoritative references and verify that each recommendation is supported.
