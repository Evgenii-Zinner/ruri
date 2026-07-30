# Contributing to Ruri UI

First off, thank you for considering contributing to Ruri UI! It's people like you that make the edge UI ecosystem futuristic and fast.

## 🛠️ Development Standards

We maintain a high bar for engineering excellence. All contributions must adhere to the following:

1. **TypeScript Strictness**: The project runs in full `strict` mode. Avoid `any` at all costs. Use explicit return types for all exported components and functions.
2. **Design System Consistency**: Follow Ruri's sci-fi aesthetic, oklch dynamic color engine tokens, and WCAG 2.1 AA contrast standards.
3. **Zero JS Overhead**: Prefer server-side rendering (Hono JSX) and HTMX attributes over heavy client-side JavaScript.
4. **Formatting**: Always run `bun run format` before submitting.

## 🚀 Getting Started

1. **Fork the repository** and create your branch from `master`.
2. **Install dependencies**: `bun install`.
3. **Run dev server**: Use `bun run dev` to start the Vite preview environment at `http://localhost:5173`.
4. **Run tests**: Ensure everything is passing with `bun test`.

## 🧪 Testing Policy

- Every new component or bug fix must maintain visual and functional stability.
- Components must support both Dark and Light theme modes.

## 📦 Pull Request Process

1. Ensure your code passes linting and tests (`bun run format:check`).
2. Update documentation (`README.md`) if you are adding or modifying component props.
3. Use [Conventional Commits](https://www.conventionalcommits.org/) for your commit messages.
4. Your PR will be reviewed and merged once it meets all standards.

## ⚖️ Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

---

_Thank you for building the future of the edge UI with us!_
