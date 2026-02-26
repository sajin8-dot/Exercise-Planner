# Exercise Planner 🏋️

**Perfect workouts in 20 or 30 minutes — no more, no less.**

Exercise Planner is a smart workout generator that creates perfectly timed exercise routines based on your available time, equipment, and fitness level. Unlike generic workout apps, our time-bucket algorithm ensures your workout fits exactly into your schedule.

## ✨ Features

- **⏱️ Time-Bucket Algorithm**: Workouts precisely fit 20 or 30-minute durations
- **🎯 Smart Exercise Selection**: Intelligent mixing and matching for variety and effectiveness
- **⚙️ Equipment Adaptive**: Works with bodyweight, dumbbells, resistance bands, or full gym
- **📊 Fitness Level Support**: Beginner, intermediate, and advanced options
- **💪 Focus Area Targeting**: Optional muscle group prioritization
- **🔄 Endless Variety**: Regenerate for fresh routines every time

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/Exercise-Planner.git
cd Exercise-Planner

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start planning workouts!

### Production Build

```bash
npm run build
npm start
```

## 🎯 How It Works

1. **Choose Duration**: Select 20 or 30 minutes based on your schedule
2. **Set Fitness Level**: Beginner, Intermediate, or Advanced
3. **Pick Equipment**: From bodyweight to full gym access
4. **Optional Focus Areas**: Target specific muscle groups
5. **Generate**: Get a perfectly timed workout with warmup, main exercises, and cooldown

### The Time-Bucket Algorithm

The core innovation of Exercise Planner is our **time-bucket optimization algorithm**:

- Each exercise in our database has a precise duration estimate (including sets, reps, and rest)
- The algorithm uses a knapsack-style approach to select exercises that fit perfectly into your time limit
- Prioritizes variety: different muscle groups and exercise categories
- Respects focus areas while maintaining workout balance
- Ensures warmup and cooldown are included (configurable)

**Result**: Every workout is exactly 20 or 30 minutes — no guesswork, no rushed finishes.

## 📁 Project Structure

```
Exercise-Planner/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── layout.tsx            # App layout
│   └── globals.css           # Global styles
├── components/
│   └── WorkoutBuilder.tsx    # Interactive workout form
├── lib/
│   ├── exercise-database.ts        # Exercise library with durations
│   ├── time-bucket-generator.ts    # Core time-bucket algorithm
│   ├── exercise-generator.ts       # Workout plan generator
│   ├── types.ts                    # TypeScript types
│   └── schemas/
│       └── exercise-params.ts      # Zod validation schemas
└── public/
```

## 🧠 Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Validation**: [Zod](https://zod.dev/)
- **Runtime**: React Server Components + Client Components

## 📊 Exercise Database

Our curated exercise database includes:

- **Warmup exercises**: Dynamic stretching, jumping jacks (3-5 min)
- **Bodyweight**: Push-ups, squats, planks, lunges (3-5 min each)
- **Dumbbell**: Chest press, rows, squats, shoulder press (4-6 min each)
- **Resistance Bands**: Press, rows, squats (3-5 min each)
- **Cardio**: Burpees, high knees, mountain climbers (3-10 min)
- **Cooldown**: Static stretching, yoga flow (5 min)

Each exercise includes:
- Duration estimate (with sets, reps, rest)
- Muscle groups targeted
- Equipment required
- Difficulty level
- Form instructions

## 🛠️ Development

### Adding New Exercises

Edit `lib/exercise-database.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Exercise Name',
  category: 'strength', // or 'cardio', 'flexibility', 'warmup', 'cooldown'
  equipment: ['dumbbells'],
  difficulty: 'intermediate',
  muscleGroups: ['chest', 'triceps'],
  durationMinutes: 5, // Total time including rest
  sets: 3,
  reps: '8-12',
  restSeconds: 90,
  description: 'How to perform the exercise',
}
```

### Customizing Time Presets

Edit `lib/time-bucket-generator.ts`:

```typescript
export const TIME_BUCKET_PRESETS = {
  quick15: {
    targetMinutes: 15,
    includeWarmup: false,
    includeCooldown: false,
  },
  // Add your own...
};
```

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Docker

```bash
docker build -t exercise-planner .
docker run -p 3000:3000 exercise-planner
```

### Traditional Hosting

```bash
npm run build
# Upload .next/ folder to your hosting provider
```

## 🎨 Customization

- **Styling**: Modify `app/globals.css` and Tailwind classes
- **Branding**: Update text, colors, and icons in components
- **Exercise Library**: Extend `lib/exercise-database.ts`
- **Algorithm**: Tune `lib/time-bucket-generator.ts` for different priorities

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🌟 Roadmap

- [ ] User accounts and saved workouts
- [ ] Progress tracking and analytics
- [ ] Video demonstrations for exercises
- [ ] Mobile app (React Native)
- [ ] AI-powered exercise recommendations
- [ ] Integration with fitness trackers
- [ ] Custom exercise library import
- [ ] Social features (share workouts)

## 💡 Inspiration

Built to solve a real problem: **I have exactly 20 minutes to work out. What should I do?**

Generic workout apps give you 45-minute routines you need to cut short, or "quick workouts" that don't use your time efficiently. Exercise Planner solves this with precision time-bucket scheduling.

Perfect for:
- Busy professionals
- Parents with limited time
- Anyone who values efficiency
- Fitness beginners who need structure

---

**Built with ❤️ for efficient fitness**

Questions? Open an issue or reach out!
