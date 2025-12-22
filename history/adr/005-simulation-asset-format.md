# 5. Simulation Asset Format

* Status: Accepted
* Date: 2025-12-22

## Context and Problem Statement

The course involves creating and interacting with robotic simulations. To ensure compatibility and align with modern robotics development workflows, we must standardize on a primary set of file formats for simulation assets, particularly for use with NVIDIA Isaac Sim.

## Decision Drivers

*   The course's focus on the NVIDIA Omniverse ecosystem.
*   The need for a format that is well-supported by industry-standard robotics and simulation tools.
*   The desire to use formats that are expressive and capable of representing complex robot models and environments.

## Considered Options

*   **USD (Universal Scene Description) and URDF (Unified Robot Description Format):** USD is the foundation of NVIDIA Omniverse, and URDF is the most common format for describing robot kinematics in the ROS ecosystem.
*   **SDF (Simulation Description Format):** The primary format for the Gazebo simulator. While powerful, it is less central to the NVIDIA ecosystem.
*   **MJCF (MuJoCo XML Format):** Specific to the MuJoCo physics simulator.

## Decision Outcome

Chosen option: **"USD and URDF"**, because this combination directly aligns with the course's focus on NVIDIA Isaac Sim and ROS 2. USD is native to the Omniverse platform, and URDF is the standard for robot models in ROS. This choice ensures a seamless workflow for students working within the specified technology stack.

### Consequences

*   **Positive**:
    *   Creates a direct, toolchain-aligned workflow for students.
    *   Utilizes the most powerful and expressive formats for the chosen simulation environment.
*   **Negative**:
    *   Students working with other simulators (like Gazebo) may need to perform format conversions.

## References

*   `specs/001-docusaurus-config-update/plan.md`
