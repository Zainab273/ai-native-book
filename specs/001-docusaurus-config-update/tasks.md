# Tasks: Update Docusaurus Configuration

**Input**: Design documents from `/specs/001-docusaurus-config-update/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

---

## Phase 1: Setup

**Purpose**: Initialize Docusaurus and configure the styling engine.
- [X] T001 [P] Initialize Docusaurus if not already present.
- [X] T002 [P] Integrate Tailwind CSS and create `tailwind.config.js`.
- [X] T003 Ensure `docusaurus.config.js` is configured to use `src/css/custom.css`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create the core files needed for all user stories.
- [X] T004 Create `src/css/custom.css` if it does not exist.
- [X] T005 Create a `src/components` directory for custom React components.

---

## Phase 3: User Story 1 - See New "Dark Robotics" Theme 🎯 MVP

**Goal**: Implement the "Cyber-Industrial" dark theme to kill the default Docusaurus look.
**Independent Test**: The site's color scheme can be visually inspected to confirm the new theme is active.

- [X] T006 [US1] Implement the "Cyber-Industrial" dark theme in `src/css/custom.css` by setting `--ifm-color-primary` to `#76B900` and the background to `#111111`.
- [X] T007 [US1] Add custom typography and override default Docusaurus component styles in `src/css/custom.css`.

---

## Phase 4: User Story 2 - Access New Navigation Links

**Goal**: Add the constitutionally-mandated links to the navigation bar.
**Independent Test**: The navigation bar can be inspected to verify the presence of the new links.

- [X] T008 [US2] Create a custom React component for the Navbar "Shell" buttons in `src/components/NavbarButtons.js`.
- [X] T009 [US2] Update `docusaurus.config.js` themeConfig to include the custom `NavbarButtons` component, displaying "Login / Sign Up" and "Translate" buttons.

---

## Phase 5: User Story 3 - Floating Bot UI

**Goal**: Implement the floating robot chatbot icon.
**Independent Test**: The robot icon should be visible and fixed on the bottom-right of the viewport.

- [X] T010 [US3] Create the `FloatingBot.js` React component in `src/components/FloatingBot.js`.
- [X] T011 [US3] Implement the CSS pulse animation for the bot icon within `src/css/custom.css`.
- [X] T012 [US3] Integrate the `FloatingBot` as a global wrapper component so it persists across all pages.

---

## Phase 6: Polish & Verification

**Purpose**: Ensure the changes are correctly implemented and meet quality standards.

- [ ] T013 [P] Perform a site-wide internal linking and navigation audit to ensure no 404s.
- [ ] T014 [P] Conduct a mobile responsiveness check to ensure code blocks and UI components are readable and scale correctly.
- [X] T015 Create a GitHub Action workflow for deployment in `.github/workflows/deploy.yml`.
- [ ] T016 Manually verify that the site builds successfully using `yarn build`.

---

## Dependencies & Execution Order

- **Setup (Phase 1)** must be completed first.
- **Foundational (Phase 2)** depends on Phase 1.
- **User Stories (Phases 3-5)** can be implemented in parallel after Phase 2 is complete.
- **Polish (Phase 6)** should be done last.

Within each User Story, tasks are generally sequential.