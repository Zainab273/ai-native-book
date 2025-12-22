<!--
    SYNC IMPACT REPORT
    ------------------
    Version Change: N/A -> 1.0.0
    - Major version bump to establish the initial constitution.

    Modified Principles:
    - N/A

    Added Sections:
    - Core Principles
    - Key UI/UX Standards
    - Content Structure
    - Technical Constraints
    - Success Criteria
    - Governance

    Removed Sections:
    - All placeholder sections from the template.

    Templates Requiring Updates:
    - ✅ .specify/templates/plan-template.md - Updated.
    - ✅ .specify/templates/spec-template.md - No changes needed.
    - ✅ .specify/templates/tasks-template.md - No changes needed.

    Follow-up TODOs:
    - None
-->
# Physical AI & Humanoid Robotics Interactive Course Book Constitution

## Core Principles

### Technical Precision
Ensure all ROS 2, NVIDIA Isaac, and hardware commands are syntactically correct and follow industry standards.

### Immersion
The UI must reflect the "Physical AI" theme—high-tech, clean, and robotic.

### Educational Flow
Bridge the gap between digital theory and physical hardware deployment.

### Spec-Driven
Use Spec-Kit Plus patterns for structured documentation and Claude Code for iterative UI refinement.

## Key UI/UX Standards
- **UI Identity**: No Docusaurus default styling. Implement a "Dark Robotics" aesthetic (Deep Grays #111111, Neon Accents #76B900 - NVIDIA Green).
- **Navigation Bar**:
    - Include a "Login / Sign Up" button (Static UI component).
    - Include a "Language / Translate" dropdown (Static UI component).
- **Components**:
    - Implement a floating Chatbot Icon (Bottom-Right) with a Pulse animation (UI only).
    - Use custom CSS/Infima overrides to remove the standard Doc Sidebar look in favor of a modern card-based or glassmorphism layout.
- **Responsiveness**: Must be optimized for high-performance workstations (Ubuntu/Windows) used by robotics engineers.

## Content Structure
1. Introduction: Foundations of Physical AI & Embodied Intelligence.
2. Module 1: The Robotic Nervous System (ROS 2 Nodes, Topics, URDF).
3. Module 2: The Digital Twin (Gazebo, Unity, Physics, Sensors).
4. Module 3: The AI-Robot Brain (NVIDIA Isaac Sim/ROS, VSLAM, Nav2).
5. Module 4: Vision-Language-Action (VLA, Whisper, LLM Cognitive Planning).
6. Hardware Appendix: Digital Twin Workstations vs. Edge Kits (Jetson Orin).
7. Lab Guide: Step-by-step setup for Unitree Go2/G1.

## Success Criteria
- Zero "Default Docusaurus" visual traces (custom fonts, colors, and layout).
- Complete 13-week breakdown and 4-module technical content integrated.
- Functional UI elements for Login, Translate, and Floating Bot (non-functional backend).
- Passes lighthouse accessibility and performance audits (>90).

## Governance
This Constitution is the single source of truth for project principles and standards. All development, specifications, and reviews MUST adhere to it. Amendments require a formal proposal, review, and an update to the version number.

- **Framework**: Docusaurus (latest stable).
- **Deployment**: Optimized for GitHub Pages.
- **Tooling**: Spec-Kit Plus for boilerplate generation; Claude Code for component logic.
- **Styling**: Tailwind CSS integration or custom Infima CSS variables.

**Version**: 1.0.0 | **Ratified**: 2025-12-22 | **Last Amended**: 2025-12-22