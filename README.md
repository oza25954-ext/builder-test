[![CI](https://flypgs.ghe.com/PGS/pegasus-web-next/actions/workflows/ci.yml/badge.svg)](https://flypgs.ghe.com/PGS/pegasus-web-next/actions/workflows/ci.yml)

# Pegasus Web Next

**High-performance, scalable web application for Pegasus Airlines built with Next.js 16, React 19, and Turborepo.**

This repository hosts the modern frontend architecture designed to progressively replace the legacy web application. It features a hybrid routing strategy using Caddy Gateway, a robust domain-driven monorepo structure, and a comprehensive design system based on MUI v7.

---

## 🚀 Key Features

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Monorepo**: Powered by [Turborepo](https://turbo.build/) for high-performance builds
- **Design System**: Custom [MUI v7](https://mui.com/) implementation with strictly typed tokens
- **Hybrid Architecture**: Seamless integration with legacy apps via **Caddy Gateway**
- **State Management**: Redux Toolkit & RTK Query
- **Testing**: Vitest, React Testing Library, and Happy DOM
- **Quality**: ESLint (Flat Config), Prettier, and TypeScript Strict Mode

---

## 🛠️ Prerequisites

- **Node.js**: v22.0.0 or higher
- **Corepack**: Enabled for `pnpm` management
- **Docker**: (Optional) For containerized development

---

## 🏁 Getting Started

### 1. Installation & Setup

We use `pnpm` with **Corepack** for dependency management. Follow these steps to set up the project:

> [!TIP]
> **Why Corepack?**
> Corepack ensures everyone on the team uses the exact same `pnpm` version specified in the `packageManager` field of `package.json`. It automatically manages the binary for you, eliminating "works on my machine" issues related to package manager versions.

```bash
# 1. Use Node.js v22 or higher
nvm use >22 version

# 2. Enable Corepack
corepack enable

# 3. Prepare and activate pnpm
corepack prepare pnpm@10.26.2 --activate

# 4. Install dependencies
pnpm install
```

### 2. Development Modes

We offer multiple development modes depending on your focus:

#### ⚡️ Hybrid Mode (Recommended)

Runs the entire ecosystem: Legacy Web, Next.js App, and the Caddy Gateway. This simulates the production routing environment.

```bash
pnpm dev:gateway
```

- **Gateway**: http://localhost:4000 (Entry Point)
- **Next.js**: http://localhost:3001
- **Legacy**: http://localhost:3000

#### 🎯 Isolated Mode

Focus only on the Next.js application without the legacy overhead.

```bash
pnpm dev:web
```

- **Url**: http://localhost:3000

#### 🎨 Storybook

Develop and showcase UI components in isolation.

```bash
pnpm dev:storybook
```

- **Url**: http://localhost:6006

---

## 🏗️ Architecture & Routing

The application uses an **Incremental Migration** strategy. A **Caddy Gateway** sits in front of both the new Next.js app and the existing legacy app, routing traffic based on URL paths.

```mermaid
graph LR
    User([User]) --> Gateway[Caddy Gateway<br/>:4000]

    subgraph "Routing Logic"
        Gateway -->|"/profile/points"<br/>"/_next/*"| NextApp[Next.js 16 App<br/>:3001]
        Gateway -->|"All Other Routes"| LegacyApp[Legacy Web App<br/>:3000]
    end
```

### Workspace Structure

```bash
pegasus-web-next/
├── apps/
│   ├── web/                    # Main Next.js 16 Application (App Router)
│   └── storybook/              # Design System Documentation
│
├── packages/
│   ├── design-system/          # Core UI Library (MUI v7, Theme, Components)
│   ├── domains/                # Feature Modules (Domain-Driven Design)
│   │   ├── booking/            # Booking Domain Logic & UI
│   │   └── profile/            # User Profile Domain Logic & UI
│   ├── services/               # Shared API Services & Clients
│   ├── store/                  # Root Redux Store & Slices
│   ├── i18n/                   # Internationalization Logic
│   └── utils/                  # Shared Utility Functions
│
└── packages/config/            # Shared Configurations
    ├── eslint/                 # Monorepo-wide ESLint Rules
    ├── typescript/             # Shared TypeScript Configs
    └── vitest/                 # Shared Test Configs
```

---

## 📜 Scripts

### Development

| Command              | Description                                            |
| :------------------- | :----------------------------------------------------- |
| `pnpm dev`           | Start all apps in parallel (via Turbo)                 |
| `pnpm dev:web`       | Start Next.js web application                          |
| `pnpm dev:gateway`   | Start full hybrid environment (Gateway + Web + Legacy) |
| `pnpm dev:legacy`    | Start legacy application (node script)                 |
| `pnpm dev:storybook` | Start Storybook development server                     |

### Build & Production

| Command                | Description                              |
| :--------------------- | :--------------------------------------- |
| `pnpm build`           | Build the web application for production |
| `pnpm build:storybook` | Build Storybook for production           |
| `pnpm clean`           | Wipe `node_modules` and build artifacts  |

### Testing

| Command              | Description                    |
| :------------------- | :----------------------------- |
| `pnpm test`          | Run unit and integration tests |
| `pnpm test:watch`    | Run tests in watch mode        |
| `pnpm test:ui`       | Run Vitest UI                  |
| `pnpm test:coverage` | Generate test coverage reports |

### Quality & Linting

| Command             | Description                                |
| :------------------ | :----------------------------------------- |
| `pnpm lint`         | Run ESLint across all packages             |
| `pnpm check-types`  | Run TypeScript type checking               |
| `pnpm format`       | Format code with Prettier                  |
| `pnpm format:check` | Check code formatting without writing      |
| `pnpm lint:deps`    | Check for dependency mismatches (Syncpack) |
| `pnpm fix:deps`     | Automatically fix dependency mismatches    |

### Gateway & Legacy Setup

| Command                | Description                                        |
| :--------------------- | :------------------------------------------------- |
| `pnpm install:gateway` | Full setup for hybrid development (Caddy + Legacy) |
| `pnpm install:caddy`   | Install Caddy binary                               |
| `pnpm init:legacy`     | Initialize legacy application setup                |
| `pnpm install:legacy`  | Install legacy app dependencies                    |
| `pnpm caddy:run`       | Start Caddy proxy server                           |

### Docker

| Command              | Description                           |
| :------------------- | :------------------------------------ |
| `pnpm docker`        | Run Next.js in Docker                 |
| `pnpm docker:hybrid` | Run full hybrid environment in Docker |
| `pnpm docker:legacy` | Run legacy application in Docker      |

### Maintenance

| Command                | Description                         |
| :--------------------- | :---------------------------------- |
| `pnpm ncu:check`       | Check for available package updates |
| `pnpm ncu:interactive` | Interactively update packages       |
| `pnpm ncu:update`      | Batch update all packages           |
| `pnpm prepare`         | Setup Husky hooks                   |

---

## 🧩 Tooling & Code Quality

### ESLint & Prettier

We use a centralized **ESLint Flat Config** to enforce code quality and consistnecy across the monorepo.

- **Base Rules**: Handle imports, sorting (`perfectionist`), and standard JS/TS practices.
- **React/Next.js**: Specialized rules for performance and best practices.
- **Boundaries**: Strictly enforces imports between domains (e.g., `booking` cannot import `profile` directly).

### Testing Strategy

- **Unit/Integration**: Powered by **Vitest** and **React Testing Library**.
- **Environment**: **Happy DOM** for fast execution.
- **Mocks**: Setup files automatically mock Next.js routing and essential browser APIs.

Run tests:

```bash
pnpm test          # Run once
pnpm test:watch    # Watch mode
pnpm test:coverage # Generate coverage report
```

### Dependency Management

- **Syncpack**: Ensures consistent dependency versions across all packages.
- **Renovate**: Automated dependency updates (configured).

---

## 📚 Documentation

For more detailed information, please refer to the `docs/` directory:

- **[Getting Started](./docs/getting-started.md)**: Extended setup & workflow guide.
- **[Architecture](./docs/architecture.md)**: Deep dive into the technical design.
- **[Migration Guide](./docs/migration-documentation.md)**: How to migrate features from legacy.
- **[Development](./docs/development.md)**: Coding standards and guidelines.
- **[Testing](./docs/testing.md)**: Writing and running tests.

---

## 🔗 Useful Links

- **Repository**: [flypgs/pegasus-web-next](https://flypgs.ghe.com/PGS/pegasus-web-next)
- **CI/CD**: [GitHub Actions](https://flypgs.ghe.com/PGS/pegasus-web-next/actions)

---

**Pegasus Digital Transformation Team**
