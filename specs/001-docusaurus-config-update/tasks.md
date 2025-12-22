# Tasks: Update Docusaurus Configuration

**Input**: Design documents from `/specs/001-docusaurus-config-update/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

## Phase 1: Setup

**Purpose**: Create the necessary configuration and styling files.

- [ ] T001 Create a basic `docusaurus.config.js` at the project root if it does not exist.
- [ ] T002 Create an empty `src/css/custom.css` file if it does not exist.

---

## Phase 2: User Story 1 - See New "Dark Robotics" Theme

**Goal**: Implement the "Dark Robotics" visual theme across the site.

### Implementation for User Story 1

- [ ] T003 [US1] In `docusaurus.config.js`, configure the `themeConfig` to set the primary color to `#111111` and the secondary color (or accent color) to `#76B900`.
- [ ] T004 [US1] In `src/css/custom.css`, add CSS rules to override default Docusaurus component styles to match the "Dark Robotics" aesthetic. This includes background colors, font colors, and link styles.
- [ ] T005 [US1] Ensure the custom CSS is imported in `docusaurus.config.js`.

---

## Phase 3: User Story 2 - Access New Navigation Links

**Goal**: Add the constitutionally-mandated links to the navigation bar.

### Implementation for User Story 2

- [ ] T006 [US2] In `docusaurus.config.js`, update the `navbar` items to add a "Login / Sign Up" link on the right side.
- [ ] T007 [US2] In `docusaurus.config.js`, update the `navbar` items to add a "Language / Translate" dropdown on the right side.

---

## Phase 4: Polish & Verification

**Purpose**: Ensure the changes are correctly implemented and meet quality standards.

- [ ] T008 Manually verify that the site builds successfully using the Docusaurus build command.
- [ ] T009 Manually inspect the live site to confirm the new theme and navigation links are present and appear correctly.
- [ ] T010 Run a Lighthouse audit in browser developer tools on the main page and a documentation page to ensure Performance and Accessibility scores are above 90.
