# Contributing to Practitioner Website Template

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Your environment (OS, Node version, etc.)

### Suggesting Features

Feature requests are welcome! Please open an issue describing:
- The feature you'd like to see
- Why it would be useful
- Any examples or mockups

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Test your changes**
   ```bash
   npm run build
   npm run dev
   ```
5. **Commit with clear messages**
   ```bash
   git commit -m "Add amazing feature"
   ```
6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

## 📝 Code Guidelines

### TypeScript

- Use TypeScript for all new code
- Define proper interfaces for data structures
- Avoid `any` types when possible

### React/Next.js

- Use functional components
- Prefer server components unless interactivity needed
- Use proper prop typing

### Styling

- Use Tailwind CSS utility classes
- Keep custom CSS minimal
- Follow existing color palette
- Ensure responsive design

### Code Style

- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Add comments for complex logic

### Example

```tsx
// Good ✅
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export default function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-lg ${
        variant === 'primary' ? 'bg-blue-600' : 'bg-purple-600'
      }`}
    >
      {label}
    </button>
  );
}

// Bad ❌
function Button(props: any) {
  return <button onClick={props.onClick}>{props.label}</button>;
}
```

## 🧪 Testing

- Test your changes locally
- Ensure build succeeds: `npm run build`
- Test on different screen sizes
- Check for TypeScript errors
- Test with different data configurations

## 📚 Documentation

- Update README if adding new features
- Add code comments for complex logic
- Update CHANGELOG.md
- Provide examples for new features

## 🎨 Design Principles

This template follows these principles:

1. **Simplicity**: Easy to understand and customize
2. **Accessibility**: WCAG compliant
3. **Performance**: Fast load times
4. **Mobile-first**: Works great on all devices
5. **Professional**: Clean, modern design

## 🏗️ Project Structure

```
src/
├── app/           # Next.js app directory
├── components/    # Reusable React components
├── lib/           # Utility functions
└── types/         # TypeScript type definitions

data/              # JSON data files
scripts/           # Utility scripts
public/            # Static assets
```

## 🌟 Areas for Contribution

We especially welcome contributions in:

- **New Components**: Testimonials slider, blog section, FAQ accordion
- **Integrations**: Booking systems, CMS, analytics
- **Accessibility**: Improvements to a11y
- **Performance**: Optimization techniques
- **Documentation**: Tutorials, examples, translations
- **Testing**: Unit tests, E2E tests
- **Design**: New themes, color schemes

## 🐛 Bug Fix Priority

1. Security issues (highest priority)
2. Data loss or corruption
3. Build failures
4. Functional bugs
5. UI/UX issues
6. Performance issues
7. Documentation issues

## 💬 Communication

- **Issues**: For bugs and feature requests
- **Pull Requests**: For code contributions
- **Discussions**: For questions and ideas

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Recognition

Contributors will be acknowledged in:
- README.md
- Release notes
- Project website (if applicable)

## ❓ Questions?

Feel free to open an issue or reach out through GitHub discussions.

---

**Thank you for contributing!** 🎉

