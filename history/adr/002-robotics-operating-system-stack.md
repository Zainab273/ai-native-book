# 2. Robotics Operating System (ROS) Stack

* Status: Accepted
* Date: 2025-12-22

## Context and Problem Statement

The course book will provide numerous code snippets and setup guides for a robotics environment. To prevent configuration errors and ensure a consistent learning experience for students, we must standardize on a specific ROS distribution and operating system.

## Decision Drivers

*   The need for a stable, well-supported ROS distribution with a long-term support (LTS) lifecycle.
*   Compatibility with the NVIDIA Omniverse ecosystem, particularly Isaac Sim.
*   Alignment with hardware recommendations, such as the NVIDIA Jetson Orin.

## Considered Options

*   **ROS 2 Humble Hawksbill on Ubuntu 22.04 LTS:** The current and most stable LTS release. It is the industry standard for new robotics projects.
*   **Newer ROS 2 Releases (e.g., Iron, Jazzy):** These offer newer features but are not LTS releases and may have less community support and package availability.
*   **ROS 1 Noetic:** The final ROS 1 release. While still widely used, it is legacy technology and not suitable for a forward-looking curriculum.

## Decision Outcome

Chosen option: **"ROS 2 Humble Hawksbill on Ubuntu 22.04 LTS"**, because it is the most stable and widely-adopted LTS release, ensuring maximum compatibility and a smooth setup process for students. This choice directly aligns with the recommended environments for both NVIDIA Isaac Sim and the Jetson Orin platform.

### Consequences

*   **Positive**:
    *   All code snippets in the book will be "copy-paste ready" for a standard, modern robotics lab setup.
    *   Reduces support overhead by standardizing the target environment.
*   **Negative**:
    *   The course will not cover the absolute latest features from non-LTS ROS releases.

## References

*   `specs/001-docusaurus-config-update/plan.md`
