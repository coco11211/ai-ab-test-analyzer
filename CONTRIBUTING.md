# Contributing to AI AB Test Analyzer

Thank you for your interest in contributing to AI AB Test Analyzer! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/ai-ab-test-analyzer.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Make your changes
6. Test your changes: `npm run dev`
7. Commit your changes: `git commit -m "Add your feature"`
8. Push to your fork: `git push origin feature/your-feature-name`
9. Create a Pull Request

## Development Setup

### Prerequisites

- Node.js 18+ and npm
- Git
- Windows 11 (for testing)

### Environment Setup

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run linter
npm run lint

# Type check
npm run type-check
```

## Coding Standards

### TypeScript

- Use TypeScript for all new files
- Provide proper type annotations
- Avoid using `any` type unless absolutely necessary
- Use interfaces for object shapes
- Use enums for constants

### React

- Use functional components with hooks
- Keep components small and focused
- Use proper prop types
- Implement error boundaries where appropriate
- Follow React best practices

### Styling

- Use Tailwind CSS utility classes
- Follow the existing design system
- Ensure Windows 11 compatibility
- Test responsive layouts

### Code Organization

```
src/
├── components/     # React components
├── utils/          # Utility functions
├── types/          # TypeScript types
└── App.tsx         # Main component
```

## Testing

- Test all new features manually
- Verify Windows 11 compatibility
- Test with sample data
- Test edge cases and error scenarios
- Verify exports (PDF, CSV, JSON)

## Pull Request Process

1. Update the README.md with details of changes if needed
2. Update the version number in package.json following SemVer
3. Ensure all tests pass
4. Ensure code follows the project's style guidelines
5. Write a clear PR description explaining:
   - What changes were made
   - Why they were made
   - How to test them

## Feature Requests

Feature requests are welcome! Please:

1. Check if the feature has already been requested
2. Create a new issue with the "enhancement" label
3. Provide a clear description of the feature
4. Explain the use case and benefits
5. Include mockups or examples if applicable

## Bug Reports

When reporting bugs, please include:

1. Clear bug description
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Screenshots (if applicable)
6. Environment details (OS version, Node version, etc.)

## Commit Messages

Follow conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

Examples:
```
feat: add dark mode support
fix: resolve CSV parsing issue with special characters
docs: update installation instructions
```

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create a new tag: `git tag v1.x.x`
4. Push tag: `git push origin v1.x.x`
5. Create release notes on GitHub

## Questions?

If you have questions, please:

1. Check the README.md
2. Search existing issues
3. Create a new issue with the "question" label

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing to AI AB Test Analyzer!
