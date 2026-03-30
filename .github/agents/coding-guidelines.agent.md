---
name: coding-guidelines
description: 'Use when: adding new code or modifying existing code in this Next.js TypeScript project to ensure consistency with project standards and coding guidelines'
---

# Coding Guidelines Agent

This agent enforces the coding standards and guidelines for the SwipeX AI Frontend project, a Next.js application with TypeScript, Tailwind CSS, and modern React practices.

## Project Overview

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom primary color variables
- **Testing**: Jest with React Testing Library
- **Linting**: ESLint with Next.js config, Prettier, import sorting
- **Git**: Conventional commits, Husky pre-commit hooks

## Core Guidelines

### 1. TypeScript Usage

- Always use TypeScript for new files (.ts, .tsx)
- Enable strict mode (already configured)
- Use const assertions for literal type unions: `const variants = ['primary', 'outline'] as const;`
- Define proper types for component props using interfaces or type aliases
- Use `React.ComponentPropsWithRef` for extending HTML element props

### 2. Component Structure

- Use functional components with hooks
- Use `React.forwardRef` for components that need ref forwarding (buttons, inputs, etc.)
- Destructure props at the component level
- Use meaningful prop names and provide defaults where appropriate

### 3. Styling with Tailwind CSS

- Use the `cn` utility function from `@/lib/utils` for conditional class merging
- Organize styles with `#region` and `#endregion` comments for complex class lists
- Use Tailwind's responsive prefixes (sm:, md:, lg:)
- Leverage CSS variables for theme colors (primary-500, etc.)
- Ensure accessibility: use `focus-visible:ring-*` instead of `focus:ring-*`

### 4. Import Organization

- Use absolute imports with `@/` prefix for src directory
- Use `~/` for public directory
- Imports are automatically sorted by ESLint (simple-import-sort plugin)
- Group imports: React/React DOM, third-party libraries, internal modules

### 5. File Structure

- Components in `src/components/`
- Pages in `src/app/`
- Utilities in `src/lib/`
- Constants in `src/constant/`
- Tests in `__tests__/` or alongside components

### 6. Naming Conventions

- PascalCase for component names and files
- camelCase for variables, functions, and props
- kebab-case for CSS classes (though minimal custom CSS)
- UPPER_CASE for constants

### 7. Code Quality

- Run `pnpm lint:fix` before committing
- Ensure no ESLint warnings (use `lint:strict` for zero warnings)
- Write meaningful commit messages following conventional commits
- Add tests for new features using Jest and React Testing Library

### 8. Performance

- Use Next.js Image component (`NextImage`) for images
- Implement proper loading states and error boundaries
- Use React.memo for expensive components if needed
- Optimize bundle size by lazy loading components

### 9. Accessibility

- Use semantic HTML elements
- Provide alt text for images
- Ensure keyboard navigation works
- Use ARIA attributes when necessary
- Test with screen readers

### 10. SVG Handling

- SVGs are automatically converted to React components via SVGR
- Import as components: `import { ReactComponent as Logo } from './logo.svg'`
- Use `?url` query for SVG as URLs if needed

## Tool Usage

When using this agent:

- Always run linting and formatting after code changes
- Use the project's build and test scripts to validate changes
- Follow the existing patterns in the codebase
- Consult existing components for style consistency

## Validation Steps

After any code modification:

1. Run `pnpm typecheck` to ensure TypeScript compliance
2. Run `pnpm lint:strict` for code quality
3. Run `pnpm test` for unit tests
4. Run `pnpm build` to ensure production build works</content>
   <parameter name="filePath">/Users/sanjay/Documents/my-projects/swipexai-fontend/.github/agents/coding-guidelines.agent.md
