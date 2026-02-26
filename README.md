# 🏋️ Exercise Planner

AI-powered personalized exercise schedule generator based on user parameters: intensity, duration, equipment, and fitness goals.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/sajin8-dot/Exercise-Planner)

## ✨ Features

- 🎯 **Goal-Oriented Planning** - Customize for weight loss, muscle gain, strength, endurance, flexibility, and more
- ⚙️ **Equipment-Adaptive** - Works with any setup from bodyweight-only to full gym
- 📊 **Multiple Intensity Levels** - Beginner to elite athlete programs
- 🧠 **AI-Ready Architecture** - Designed for integration with LLMs for intelligent exercise selection
- 📱 **Responsive Design** - Mobile-first UI with Tailwind CSS
- 🚀 **Vercel-Optimized** - Zero-config deployment with Next.js

## 🏗️ Architecture

### Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Validation**: [Zod](https://zod.dev/) for runtime type safety
- **Deployment**: [Vercel](https://vercel.com/)

### Project Structure

```
Exercise-Planner/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page
├── lib/                         # Core business logic
│   ├── schemas/
│   │   └── exercise-params.ts   # Zod schema for input validation
│   ├── types.ts                 # TypeScript type definitions
│   └── exercise-generator.ts    # Core workout generation logic
├── components/                  # React components (add as needed)
├── public/                      # Static assets
└── package.json                 # Dependencies
```

## 📋 Parameter Schema

The app accepts the following parameters for generating workout plans:

### Core Parameters

```typescript
{
  intensity: 'beginner' | 'intermediate' | 'advanced' | 'elite',
  duration: number,              // 10-180 minutes
  durationUnit: 'minutes' | 'hours',
  frequency: 'daily' | 'three_times_week' | 'four_times_week' | 'five_times_week' | 'six_times_week',
  equipment: Array<Equipment>,   // Available equipment
  goals: Array<FitnessGoal>,     // 1-3 primary goals
}
```

### Equipment Options

- `none` - Bodyweight only
- `dumbbells`
- `barbell`
- `kettlebell`
- `resistance_bands`
- `pull_up_bar`
- `bench`
- `full_gym`
- `home_gym`

### Fitness Goals

- `weight_loss`
- `muscle_gain`
- `strength`
- `endurance`
- `flexibility`
- `general_fitness`
- `athletic_performance`
- `rehabilitation`

### Optional Parameters

```typescript
{
  preferences: {
    avoidExercises: string[],      // Exercises to exclude
    focusAreas: string[],          // Body areas to emphasize
    includeWarmup: boolean,        // Default: true
    includeCooldown: boolean,      // Default: true
    restDayPreference: string[],   // Preferred rest days
  },
  constraints: {
    injuries: string[],            // Current injuries/limitations
    experienceYears: number,       // Training experience
    age: number,                   // User age
  }
}
```

### Example Usage

```typescript
import { generateExercisePlan } from '@/lib/exercise-generator';
import { ExercisePlannerParamsSchema } from '@/lib/schemas/exercise-params';

const params = {
  intensity: 'intermediate',
  duration: 45,
  durationUnit: 'minutes',
  frequency: 'four_times_week',
  equipment: ['dumbbells', 'resistance_bands'],
  goals: ['muscle_gain', 'strength'],
  preferences: {
    focusAreas: ['chest', 'arms', 'back'],
    includeWarmup: true,
    includeCooldown: true,
  },
};

// Validate input
const validation = ExercisePlannerParamsSchema.safeParse(params);
if (!validation.success) {
  console.error('Invalid parameters:', validation.error);
  return;
}

// Generate plan
const plan = await generateExercisePlan(validation.data);
console.log('Generated plan:', plan);
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/sajin8-dot/Exercise-Planner.git
cd Exercise-Planner

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deploy to Vercel

1. Push this repository to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Deploy with zero configuration

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## 🧩 AI Integration

The current implementation includes placeholder logic in `lib/exercise-generator.ts`. To enable AI-powered exercise selection:

### Option 1: OpenAI/Anthropic API

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateWithAI(params: ExercisePlannerParams) {
  const prompt = `Generate a ${params.duration}-minute workout plan for someone with ${params.intensity} fitness level...`;
  
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
  });
  
  return completion.choices[0].message.content;
}
```

### Option 2: Local LLM (Ollama)

```typescript
async function generateWithOllama(params: ExercisePlannerParams) {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    body: JSON.stringify({
      model: 'llama2',
      prompt: `Create a workout plan...`,
    }),
  });
  
  return response.json();
}
```

### Option 3: Rule-Based Logic

For an MVP without AI costs, implement rule-based exercise selection using exercise databases and logic in `exercise-generator.ts`.

## 🗺️ Roadmap

- [ ] **Phase 1: MVP**
  - [x] Project structure and schema
  - [x] Basic UI landing page
  - [ ] Exercise database
  - [ ] Rule-based workout generation
  - [ ] Interactive form builder

- [ ] **Phase 2: AI Integration**
  - [ ] LLM-powered exercise selection
  - [ ] Intelligent progression planning
  - [ ] Natural language input processing

- [ ] **Phase 3: User Features**
  - [ ] User authentication
  - [ ] Save and track workouts
  - [ ] Progress analytics
  - [ ] Exercise video library

- [ ] **Phase 4: Mobile**
  - [ ] React Native app
  - [ ] Workout timer
  - [ ] Offline mode

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**sajin8-dot**

- GitHub: [@sajin8-dot](https://github.com/sajin8-dot)

---

Built with ❤️ using Next.js and TypeScript
