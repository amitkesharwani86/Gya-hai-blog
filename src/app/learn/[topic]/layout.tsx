import Link from "next/link";
import { topics } from "@/data/topics";
import { ChevronRight, List } from "lucide-react";

export default function TopicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // We extract categories for the sidebar
  const categories = Array.from(new Set(topics.map(t => t.category))).sort();
  
  return (
    <div className="max-w-[1400px] mx-auto w-full flex flex-col md:flex-row px-4 sm:px-6 lg:px-8 py-8 gap-8">
      
      {/* Left Sidebar Navigation */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="sticky top-24 glass-card p-6">
          <div className="flex items-center gap-2 text-white font-bold mb-6 text-lg">
            <List className="h-5 w-5 text-[var(--accent)]" />
            All Tracks
          </div>
          <nav className="space-y-6">
            {categories.map((category) => (
              <div key={category}>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {topics.filter(t => t.category === category).map((topic) => (
                    <li key={topic.id}>
                      <Link 
                        href={`/learn/${topic.id}`}
                        className="text-gray-400 hover:text-white hover:translate-x-1 transition-all flex items-center text-sm"
                      >
                        <ChevronRight className="h-3 w-3 mr-1 opacity-0 -ml-4 transition-all group-hover:opacity-100 group-hover:ml-0" />
                        {topic.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        {children}
      </main>

    </div>
  );
}
