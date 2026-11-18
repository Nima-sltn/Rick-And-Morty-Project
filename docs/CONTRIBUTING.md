# Contributing Guidelines

Thank you for your interest in contributing to the **Rick and Morty Multiverse Explorer**! This project adheres to strict coding standards, zero code smells, full TypeScript strict mode, and high test coverage.

---

## 🛠️ Development Workflow

### 1. Branch Naming Convention
Follow standard Git feature branch naming:
- `feature/<short-description>`: New features or UI components
- `fix/<short-description>`: Bug fixes and issue patches
- `refactor/<short-description>`: Code improvements without behavior changes
- `docs/<short-description>`: Documentation additions and updates

### 2. Conventional Commits
All commits must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

#### Types:
- `feat`: New feature for user
- `fix`: Bug fix
- `refactor`: Refactoring code without functional changes
- `test`: Adding or updating tests
- `docs`: Documentation changes
- `chore`: Build tasks, package updates, configuration

#### Example:
```bash
git commit -m "feat(characters): add multiverse side-by-side comparison matrix"
```

---

## 📋 Pull Request Checklist

Before submitting a Pull Request, ensure that all the following gates pass locally:

1. **Linting Check**:
   ```bash
   npm run lint
   ```
   Must pass with **0 errors and 0 warnings**.

2. **TypeScript Compilation Check**:
   ```bash
   npm run type-check
   ```
   Must pass with **0 type errors**.

3. **Unit Tests**:
   ```bash
   npm run test
   ```
   All 13 test suites and 30+ tests must pass.

4. **Production Build**:
   ```bash
   npm run build
   ```
   Must build cleanly without chunk or bundle errors.

---

## 🏛️ Code Architecture Guidelines

- **Domain-Driven Design (DDD)**: Place business logic, domain hooks, and services under `src/domains/<domain_name>/`. Keep `src/shared/` for reusable kernel utilities and components.
- **Type Safety**: Avoid `any` types. Provide full TypeScript interfaces with TSDoc documentation for public functions and services.
- **Accessibility (a11y)**: Every interactive element must have appropriate ARIA attributes, keyboard navigation support (`tabIndex`, `onKeyDown`), and sufficient color contrast according to WCAG 2.1 AA.
- **Zero Code Smells**: Remove unused variables, dead files, unhandled promises, and console logs before committing.
