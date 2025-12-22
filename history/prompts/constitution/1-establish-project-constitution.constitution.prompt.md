---
id: 1
title: Establish Project Constitution
stage: constitution
date: 2025-12-22
surface: agent
model: gemini
feature: none
branch: master
user: Mehma
command: /sp.constitution
labels: ["constitution", "setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
tests:
 - "none"
---

## Prompt

/sp.constitution  Project: Physical AI & Humanoid Robotics Interactive Course BookCore Principles:- Technical Precision: Ensure all ROS 2, NVIDIA Isaac, and hardware commands are syntactically correct and follow industry standards.- Immersion: The UI must reflect the "Physical AI" theme—high-tech, clean, and robotic.- Educational Flow: Bridge the gap between digital theory and physical hardware deployment.- Spec-Driven: Use Spec-Kit Plus patterns for structured documentation and Claude Code for iterative UI refinement.Key UI/UX Standards (Mandatory Overrides):- UI Identity: No Docusaurus default styling. Implement a "Dark Robotics" aesthetic (Deep Grays #111111, Neon Accents #76B900 - NVIDIA Green).- Navigation Bar:     - Include a "Login / Sign Up" button (Static UI component).    - Include a "Language / Translate" dropdown (Static UI component).- Components:     - Implement a floating Chatbot Icon (Bottom-Right) with a Pulse animation (UI only).    - Use custom CSS/Infima overrides to remove the standard Doc Sidebar look in favor of a modern card-based or glassmorphism layout.- Responsiveness: Must be optimized for high-performance workstations (Ubuntu/Windows) used by robotics engineers.Content Structure (Modules):1. Introduction: Foundations of Physical AI & Embodied Intelligence.2. Module 1: The Robotic Nervous System (ROS 2 Nodes, Topics, URDF).3. Module 2: The Digital Twin (Gazebo, Unity, Physics, Sensors).4. Module 3: The AI-Robot Brain (NVIDIA Isaac Sim/ROS, VSLAM, Nav2).5. Module 4: Vision-Language-Action (VLA, Whisper, LLM Cognitive Planning).6. Hardware Appendix: Digital Twin Workstations vs. Edge Kits (Jetson Orin).7. Lab Guide: Step-by-step setup for Unitree Go2/G1.Technical Constraints:- Framework: Docusaurus (latest stable).- Deployment: Optimized for GitHub Pages.- Tooling: Spec-Kit Plus for boilerplate generation; Claude Code for component logic.- Styling: Tailwind CSS integration or custom Infima CSS variables.Success Criteria:- Zero "Default Docusaurus" visual traces (custom fonts, colors, and layout).- Complete 13-week breakdown and 4-module technical content integrated.- Functional UI elements for Login, Translate, and Floating Bot (non-functional backend).- Passes lighthouse accessibility and performance audits (>90).

## Response snapshot

Updated the project constitution to version 1.0.0, incorporating the new principles and standards. Also updated the plan template to reflect these changes.

## Outcome

- ✅ Impact: {{OUTCOME_IMPACT}}
- 🧪 Tests: {{TESTS_SUMMARY}}
- 📁 Files: {{FILES_SUMMARY}}
- 🔁 Next prompts: {{NEXT_PROMPTS}}
- 🧠 Reflection: {{REFLECTION_NOTE}}

## Evaluation notes (flywheel)

- Failure modes observed: {{FAILURE_MODES}}
- Graders run and results (PASS/FAIL): {{GRADER_RESULTS}}
- Prompt variant (if applicable): {{PROMPT_VARIANT_ID}}
- Next experiment (smallest change to try): {{NEXT_EXPERIMENT}}
