# 1. UI Styling and Theme Strategy

* Status: Accepted
* Date: 2025-12-22

## Context and Problem Statement

The project constitution requires a "No-Default" Docusaurus aesthetic, demanding a "Cyber-Industrial" look and feel. We need a CSS strategy that achieves this custom theme without breaking the underlying functionality provided by Docusaurus's default theme, Infima.

## Decision Drivers

*   The need to completely override the default Docusaurus look.
*   The requirement to maintain core Docusaurus features like search, TOC, and versioning.
*   The need for a scalable and maintainable styling solution.

## Considered Options

*   **Hybrid CSS (Infima + Tailwind/CSS Modules):** Keep Infima for layout and override its variables, while using Tailwind CSS and CSS Modules for component-level styling.
*   **Pure Custom React Components:** Replace all Docusaurus components with custom ones. This offers maximum control but is extremely high-maintenance.
*   **Standard Docusaurus Theming:** Simply adjust the default Infima variables. This was rejected by the user as insufficient to kill the "default blog look".

## Decision Outcome

Chosen option: **"Hybrid CSS (Infima + Tailwind/CSS Modules)"**, because it provides the best balance between customization and maintainability. It allows us to achieve the desired "Cyber-Industrial" aesthetic while leveraging the stable foundation of Infima, minimizing the risk of breaking core Docusaurus features.

### Consequences

*   **Positive**:
    *   Achieves the custom "Dark Robotics" theme without ejecting from the Docusaurus ecosystem.
    *   Allows for rapid component styling with Tailwind.
*   **Negative**:
    *   Slightly increases CSS bundle size.
    *   Developers need to be mindful of CSS specificity and potential conflicts between Infima and Tailwind.

## References

*   `specs/001-docusaurus-config-update/plan.md`
