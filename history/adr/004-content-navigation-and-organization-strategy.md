# 4. Content Navigation and Organization Strategy

* Status: Accepted
* Date: 2025-12-22

## Context and Problem Statement

The course content needs to be presented in a way that supports both a linear, week-by-week progression and a modular, topic-based reference structure. We need a navigation strategy that accommodates these two distinct user journeys within the Docusaurus framework.

## Decision Drivers

*   The dual nature of robotics education, which is both a sequential timeline (Weeks) and a hierarchical skill tree (Modules).
*   The need to provide students with a clear path through the curriculum.
*   The need to allow experienced users to quickly jump to specific technical topics.

## Considered Options

*   **Hybrid Linear-Modular:** Use the Docusaurus Sidebar for the "13-Week Breakdown" and a separate, custom card-based landing page for the "4 Modules".
*   **Purely Linear:** Only use the sidebar for the weekly breakdown. This would make it difficult to navigate by topic.
*   **Purely Modular:** Only use a card-based layout for the modules. This would remove the clear, linear path for beginners.

## Decision Outcome

Chosen option: **"Hybrid Linear-Modular"**, because it effectively serves both beginner and advanced users. The sidebar provides a clear, guided path for students following the course sequentially, while the card-based module page acts as a powerful reference hub for all users.

### Consequences

*   **Positive**:
    *   Caters to multiple learning styles and user journeys.
    *   Enhances the site's utility as both a course and a reference document.
*   **Negative**:
    *   Requires a custom React page for the module cards, adding slightly more complexity than a pure sidebar approach.

## References

*   `specs/001-docusaurus-config-update/plan.md`
