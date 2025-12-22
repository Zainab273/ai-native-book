# Implementation Plan: Update Docusaurus Configuration

**Branch**: `001-docusaurus-config-update` | **Date**: 2025-12-22 | **Spec**: `../specs/001-docusaurus-config-update/spec.md`
**Input**: Feature specification from `specs/001-docusaurus-config-update/spec.md`

## Summary

This plan outlines the steps to update the Docusaurus configuration to align with the new project constitution. The primary goals are to implement the "Dark Robotics" theme, add mandated navigation links, and ensure the site remains functional and performant.

## Technical Context

**Language/Version**: JavaScript (ES6+), React
**Primary Dependencies**: Docusaurus v2, Custom React Components, Infima/Custom CSS
**Storage**: N/A
**Testing**: Visual Validation, Linting, Link Validation, Responsive Checks.
**Target Platform**: Web (Static site on GitHub Pages), Optimized for high-performance workstations (Ubuntu/Windows).
**Project Type**: Web application (Docusaurus)
**Performance Goals**: Lighthouse audit scores for performance and accessibility > 90.
**Constraints**: All visual changes must adhere to the "Dark Robotics" theme (Deep Gray `#111111`, NVIDIA Green `#76B900`). No Docusaurus default styling.
**Scale/Scope**: Configuration and UI component changes for a single Docusaurus-based website.

## Architecture Sketch
- **Framework**: Docusaurus (Static Site Generator) with custom React components for the UI overrides.
- **Styling**: Custom CSS/Infima for the "Cyber-Industrial" theme. Integration of a custom 'GlobalStyles' wrapper to override default typography and spacing.
- **Components**:
    - `NavbarButtons`: Custom React component for UI-only Login/Sign-up/Translate.
    - `FloatingBot`: Fixed-position React component with CSS animation.
- **Content**: Markdown (MDX) files organized by Module and Week.

## Section Structure
1.  **Foundation**: Intro to Physical AI, Embodied Intelligence, and the 13-Week Syllabus.
2.  **The Nervous System**: ROS 2 Architecture, Python Nodes, and URDF Modeling.
3.  **The Digital Twin**: Gazebo physics, Unity rendering, and Sensor simulation.
4.  **The Robot Brain**: NVIDIA Isaac Sim, Isaac ROS, VSLAM, and Nav2.
5.  **Action & Language**: VLA models, OpenAI Whisper, and LLM-to-ROS planning.
6.  **The Lab**: Hardware specifications (Workstation vs. Edge Kits) and Unitree G1 guides.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [X] **Technical Precision**: The plan will involve precise changes to `docusaurus.config.js` and custom CSS, following best practices.
- [X] **Immersion**: The core of this plan is to implement the "Dark Robotics" aesthetic.
- [ ] **Educational Flow**: Not directly applicable to this configuration change.
- [X] **Spec-Driven**: This plan is derived directly from the approved specification document.

## Research Approach
- **Technical Verification**: Concurrent research of NVIDIA Isaac Sim docs and ROS 2 Humble syntax to ensure code snippets are functional.
- **UI Benchmarking**: Reference high-end robotics sites (e.g., Boston Dynamics or Tesla Optimus landing pages) for the dark aesthetic.

## Decisions Needing Documentation
- **Distro Choice**: Defaulting to ROS 2 Humble (LTS) for maximum student compatibility.
- **CSS Strategy**: Deciding between pure CSS overrides vs. Tailwind CSS injection for the "No-Default" UI requirement.
- **Navigation Logic**: Determining whether to use a nested sidebar or a flat modular structure.

## Testing Strategy
- **Visual Validation**: Cross-browser check for the Floating Bot and Navbar buttons.
- **Code Validation**: Linting check for all Python and URDF snippets in the documentation.
- **Link Validation**: Ensure all internal cross-references between the Weekly Breakdown and Modules are functional.
- **Responsive Check**: Verify that tables and code blocks remain readable on tablets and laptops.

## Technical Phases
- **Phase 1 (UI Scaffolding)**: Initialize Docusaurus, apply Dark Theme, and inject custom Navbar/Floating components.
- **Phase 2 (Core Modules)**: Generate content for Modules 1 through 4 with high-fidelity technical detail.
- **Phase 3 (Hardware & Syllabus)**: Build out the weekly schedule and hardware procurement lists.
- **Phase 4 (Polish)**: Implement the translation stubs and final CSS animations for the "Robot" feel.

## Project Structure

### Documentation (this feature)

```text
specs/001-docusaurus-config-update/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # To be created by /sp.tasks
```

### Source Code (repository root)

This feature will primarily involve modifications to Docusaurus configuration and custom CSS. New React components might be introduced for specific UI elements.

**Structure Decision**: The changes will be applied within the existing (or to be created) Docusaurus file structure. No new top-level directories are anticipated for source code itself.

## Complexity Tracking

No complexity tracking needed as there are no violations of the constitution.