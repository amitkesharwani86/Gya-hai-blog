import Link from "next/link";
import { topics } from "@/data/topics";
import { TerminalSquare, ArrowRight } from "lucide-react";

export default function LanguagesDirectory() {
  // Group topics by category
  const groupedTopics = topics.reduce((acc, topic) => {
    if (!acc[topic.category]) acc[topic.category] = [];
    acc[topic.category].push(topic);
    return acc;
  }, {} as Record<string, typeof topics>);

  const categories = Object.keys(groupedTopics).sort();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Explore All <span className="text-[var(--accent)]">Topics</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          From basic HTML to advanced Generative AI, explore our comprehensive library of educational content.
        </p>
      </div>

      <div className="space-y-16">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">
              {category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {groupedTopics[category].map((topic) => (
                <Link
                  key={topic.id}
                  href={`/learn/${topic.id}`}
                  className="glass-card p-6 group hover:-translate-y-1 transition-all duration-300"
                >
                  <TerminalSquare className="h-8 w-8 text-[var(--accent)] mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--accent)] transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                    {topic.shortDescription}
                  </p>
                  <div className="flex items-center text-xs text-[var(--accent)] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Start Learning <ArrowRight className="ml-1 h-3 w-3" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
