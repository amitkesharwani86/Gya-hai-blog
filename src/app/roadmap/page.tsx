import Link from "next/link";
import { ArrowRight, BookOpen, BrainCircuit, Database, Network, Route } from "lucide-react";
import { coreCsTracks, dsaTracks, fullRoadmapPhases } from "@/data/roadmap";

const levelClasses = {
  Beginner: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
  Intermediate: "text-amber-300 bg-amber-500/10 border-amber-500/20",
  Advanced: "text-sky-300 bg-sky-500/10 border-sky-500/20",
};

export default function RoadmapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <section className="glass-card p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)] opacity-10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] mb-4">Learning Roadmap</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Complete Roadmap For <span className="text-[var(--accent)]">DSA, Core CS, and Development</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            This roadmap is designed for learners who want one clear path from beginner-level coding to strong DSA,
            interview-ready core CS, and real project building. Follow the phases in order, then go deeper in the
            track that matches your goals.
          </p>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-8">
          <Route className="h-6 w-6 text-[var(--accent)]" />
          <h2 className="text-3xl font-bold text-white">Full Journey</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {fullRoadmapPhases.map((phase) => (
            <div key={phase.phase} className="glass-card p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--accent)] mb-3">{phase.phase}</p>
              <h3 className="text-xl font-bold text-white mb-3">{phase.title}</h3>
              <div className="space-y-3 text-sm text-gray-300">
                {phase.goals.map((goal) => (
                  <p key={goal}>{goal}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-center gap-3">
          <BrainCircuit className="h-6 w-6 text-[var(--accent)]" />
          <div>
            <h2 className="text-3xl font-bold text-white">DSA Roadmap</h2>
            <p className="text-gray-400 mt-2">Every major DSA topic grouped from foundations to advanced mastery.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {dsaTracks.map((track) => (
            <article key={track.title} className="glass-card p-7">
              <div className={`inline-flex px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${levelClasses[track.level]}`}>
                {track.level}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{track.title}</h3>
              <p className="text-gray-400 mb-6">{track.description}</p>
              <div className="space-y-3">
                {track.topics.map((topic) => (
                  <div key={topic} className="border-b border-white/5 pb-3 text-gray-300">
                    {topic}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-center gap-3">
          <Database className="h-6 w-6 text-[var(--accent)]" />
          <div>
            <h2 className="text-3xl font-bold text-white">Core CS Roadmap</h2>
            <p className="text-gray-400 mt-2">The full set of computer science topics that support interviews and stronger software thinking.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {coreCsTracks.map((track) => (
            <article key={track.title} className="glass-card p-7">
              <div className={`inline-flex px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${levelClasses[track.level]}`}>
                {track.level}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{track.title}</h3>
              <p className="text-gray-400 mb-6">{track.description}</p>
              <div className="space-y-3">
                {track.topics.map((topic) => (
                  <div key={topic} className="border-b border-white/5 pb-3 text-gray-300">
                    {topic}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="h-6 w-6 text-[var(--accent)]" />
            <h2 className="text-2xl font-bold text-white">How To Use This Roadmap</h2>
          </div>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>Study one programming language properly instead of hopping between many too early.</p>
            <p>Pair every theory topic with code, dry runs, notes, and at least one small practice task.</p>
            <p>Revise DSA and Core CS repeatedly. These topics become strong through repetition, not one-time reading.</p>
            <p>Build projects in parallel so your learning stays practical and motivating.</p>
          </div>
        </div>
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-4">
            <Network className="h-6 w-6 text-[var(--accent)]" />
            <h2 className="text-2xl font-bold text-white">Next Steps</h2>
          </div>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>Use the dedicated DSA tutorial page for topic-wise explanations and code patterns.</p>
            <p>Use the Core CS page for OS, DBMS, OOP, networking, and system fundamentals.</p>
            <p>Use the all-topics library to move into languages, frontend, backend, cloud, AI, and data science.</p>
          </div>
          <div className="flex flex-wrap gap-4 mt-6">
            <Link href="/learn/dsa" className="bg-[var(--accent)] text-[#0D1117] px-5 py-3 rounded-full font-semibold hover:scale-105 transition-transform inline-flex items-center">
              Start DSA <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/learn/core-cs" className="glass-card px-5 py-3 rounded-full font-semibold text-white hover:bg-white/10 transition-colors inline-flex items-center">
              Explore Core CS <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
