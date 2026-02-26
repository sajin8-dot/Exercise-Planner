import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Exercise Planner
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            AI-powered personalized exercise schedules based on your goals, equipment, and fitness level
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          <FeatureCard
            icon="🎯"
            title="Goal-Oriented"
            description="Weight loss, muscle gain, strength, endurance - we customize for your specific goals"
          />
          <FeatureCard
            icon="⚙️"
            title="Equipment-Adaptive"
            description="Works with what you have - from no equipment to full gym setups"
          />
          <FeatureCard
            icon="📊"
            title="Science-Backed"
            description="Progressive overload, proper recovery, and evidence-based training principles"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            How It Works
          </h2>
          <div className="space-y-6">
            <Step
              number={1}
              title="Define Your Parameters"
              description="Tell us your fitness level, available time, equipment, and goals"
            />
            <Step
              number={2}
              title="Generate Your Plan"
              description="Our AI creates a personalized workout schedule optimized for your needs"
            />
            <Step
              number={3}
              title="Track & Progress"
              description="Follow your plan, track your progress, and adjust as you improve"
            />
          </div>

          <div className="mt-8 p-6 bg-blue-50 dark:bg-gray-700 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              🚀 Coming Soon
            </h3>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
              <li>Interactive workout form builder</li>
              <li>AI-powered exercise selection</li>
              <li>Video demonstrations and form guides</li>
              <li>Progress tracking and analytics</li>
              <li>Mobile app integration</li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <Link 
              href="https://github.com/sajin8-dot/Exercise-Planner"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition"
            >
              View on GitHub
            </Link>
          </div>
        </div>

        <div className="mt-16 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2">Built with Next.js • TypeScript • Tailwind CSS</p>
          <p className="text-sm">Ready for Vercel deployment 🚀</p>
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

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="flex items-start">
      <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
        {number}
      </div>
      <div>
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{title}</h4>
        <p className="text-gray-600 dark:text-gray-300">{description}</p>
      </div>
    </div>
  );
}
