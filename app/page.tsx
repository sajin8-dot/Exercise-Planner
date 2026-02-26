import WorkoutBuilder from '@/components/WorkoutBuilder';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Exercise Planner
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Generate perfect workouts that fit your time — exactly 20 or 30 minutes
          </p>
        </div>

        <WorkoutBuilder />

        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon="⏱️"
            title="Perfect Timing"
            description="Workouts precisely fit into 20 or 30-minute time buckets — no guesswork"
          />
          <FeatureCard
            icon="🎯"
            title="Smart Mixing"
            description="Intelligent algorithm selects and combines exercises for optimal variety and results"
          />
          <FeatureCard
            icon="⚙️"
            title="Your Equipment"
            description="Works with what you have — bodyweight, dumbbells, bands, or full gym"
          />
        </div>

        <div className="mt-16 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p>
              <strong className="text-gray-900 dark:text-white">1. Choose Your Duration:</strong> Select either 20 or 30 minutes based on your schedule.
            </p>
            <p>
              <strong className="text-gray-900 dark:text-white">2. Set Your Level:</strong> Tell us if you're a beginner, intermediate, or advanced athlete.
            </p>
            <p>
              <strong className="text-gray-900 dark:text-white">3. Pick Equipment:</strong> Select what equipment you have access to.
            </p>
            <p>
              <strong className="text-gray-900 dark:text-white">4. Get Your Workout:</strong> Our smart algorithm generates a perfectly timed routine with warmup, main exercises, and cooldown.
            </p>
          </div>

          <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              🎯 The Time-Bucket Advantage
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Unlike generic workout apps, Exercise Planner uses a sophisticated "time-bucket" algorithm 
              that mixes and matches exercises from our database to fit <em>perfectly</em> into your chosen 
              duration. No more rushed finishes or awkward gaps — every minute is optimized.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Built with Next.js • TypeScript • Tailwind CSS
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">
            Open source and ready to deploy 🚀
          </p>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
}
