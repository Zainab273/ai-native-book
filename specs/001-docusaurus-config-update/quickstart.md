# Quickstart: Docusaurus Configuration Update

**Purpose**: Provide a quick guide to getting the updated Docusaurus site running locally.
**Created**: 2025-12-22

## Prerequisites

- [Node.js](https://nodejs.org/en/) (version 16.14 or higher)
- [Yarn](https://yarnpkg.com/) (or npm)

## Local Development

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/PhysicalAIRobotics/physical-ai-book.git
    cd physical-ai-book
    ```

2.  **Install dependencies**:
    ```bash
    yarn install
    ```

3.  **Start the development server**:
    ```bash
    yarn start
    ```

This will open a local development server at `http://localhost:3000`. The site will automatically reload as you make changes to the source files.

## Build

To generate a static production build:

```bash
yarn build
```

The build output will be located in the `build` directory.
