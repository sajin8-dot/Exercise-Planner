# Contributing to Exercise Planner

Thank you for considering contributing to Exercise Planner! 🎉

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

### Suggesting Features

Feature suggestions are welcome! Please:
- Check if the feature has already been requested
- Clearly describe the feature and its benefits
- Provide examples of how it would work

### Development Workflow

1. **Fork the repository**
   ```bash
   git clone https://github.com/sajin8-dot/Exercise-Planner.git
   cd Exercise-Planner
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Make your changes**
   - Follow the existing code style
   - Add comments where necessary
   - Update documentation if needed

5. **Test your changes**
   ```bash
   npm run dev
   # Test thoroughly in the browser
   ```

6. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

   Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` - New features
   - `fix:` - Bug fixes
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting, etc.)
   - `refactor:` - Code refactoring
   - `test:` - Adding or updating tests
   - `chore:` - Maintenance tasks

7. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **Open a Pull Request**
   - Provide a clear description of changes
   - Reference any related issues
   - Include screenshots/GIFs if UI changes

## Code Style

- Use TypeScript for type safety
- Follow ESLint rules (`npm run lint`)
- Use functional components with hooks
- Keep components small and focused
- Add JSDoc comments for functions
- Use Zod for runtime validation

## Project Structure Guidelines

```
app/          → Next.js pages and routes
lib/          → Core business logic (framework-agnostic)
components/   → Reusable React components
public/       → Static assets
```

### Adding New Features

#### Exercise Database
If adding exercises, place them in `lib/data/exercises/`:
```typescript
// lib/data/exercises/chest.ts
export const chestExercises = [
  {
    id: 'push-up',
    name: 'Push-up',
    category: 'strength',
    equipment: ['none'],
    // ...
  },
];
```

#### New Schemas
Place schema definitions in `lib/schemas/`:
```typescript
// lib/schemas/user-profile.ts
import { z } from 'zod';

export const UserProfileSchema = z.object({
  // ...
});
```

#### UI Components
Create reusable components in `components/`:
```typescript
// components/ExerciseCard.tsx
export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  // ...
}
```

## AI Integration

When adding AI features:
- Use environment variables for API keys
- Add error handling for API failures
- Implement rate limiting where needed
- Document token usage and costs

Example:
```typescript
// .env.local
OPENAI_API_KEY=sk-...
```

## Testing

Currently, the project doesn't have formal tests. Contributions to add:
- Unit tests (Jest + React Testing Library)
- E2E tests (Playwright)
- API route tests

are highly appreciated!

## Questions?

Feel free to open an issue for questions or reach out to [@sajin8-dot](https://github.com/sajin8-dot).

---

Thank you for contributing! 💪
