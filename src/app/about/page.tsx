import Link from "next/link";
import { ArrowRight, BookOpenText, Brain, Target, Users } from "lucide-react";

const principles = [
  {
    title: "Structured Learning",
    description:
      "We organize content from beginner to advanced so learners can build strong mental models instead of jumping between unrelated tutorials.",
  },
  {
    title: "Depth With Clarity",
    description:
      "Our goal is not shallow summaries. We want learners to understand concepts deeply, practice them, and explain them confidently.",
  },
  {
    title: "Theory Plus Practice",
    description:
      "Every major subject should lead to code, revision, problem solving, and projects. Reading alone is never enough.",
  },
  {
    title: "Career Readiness",
    description:
      "The platform is built to support placements, self-learning, freelancing, and long-term engineering growth.",
  },
];

const focusAreas = [
  "Programming languages and developer tools",
  "Data structures and algorithms from beginner to advanced",
  "Core CS subjects like OS, DBMS, OOP, and computer networks",
  "Frontend, backend, cloud, AI, and data science learning tracks",
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <section className="glass-card p-8 md:p-12 relative overflow-hidden">
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-10 blur-[120px] pointer-events-none" />
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] mb-4">About Gyan Hai</p>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          A Learning Platform Built For <span className="text-[var(--accent)]">Real Understanding</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl">
          Gyan Hai is designed for students and self-learners who want one place to study programming, DSA, and
          core computer science in a structured way. The focus is simple: explain concepts clearly, go deeper than
          surface-level tutorials, and help learners move from confusion to confidence.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-4">
            <Target className="h-6 w-6 text-[var(--accent)]" />
            <h2 className="text-2xl font-bold text-white">Mission</h2>
          </div>
          <p className="text-gray-300 leading-relaxed">
            The mission is to make technical learning less scattered. Instead of forcing learners to collect random
            notes from many websites, Gyan Hai brings concepts, code, revision paths, and roadmaps into one growing
            platform.
          </p>
        </div>
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-6 w-6 text-[var(--accent)]" />
            <h2 className="text-2xl font-bold text-white">Who It Is For</h2>
          </div>
          <p className="text-gray-300 leading-relaxed">
            This project is built for beginners starting from zero, students preparing for placements, and developers
            who want a stronger grasp of computer science fundamentals and practical coding topics.
          </p>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <Brain className="h-6 w-6 text-[var(--accent)]" />
          <h2 className="text-3xl font-bold text-white">What We Care About</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((principle) => (
            <article key={principle.title} className="glass-card p-7">
              <h3 className="text-xl font-bold text-white mb-3">{principle.title}</h3>
              <p className="text-gray-300 leading-relaxed">{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-card p-8 md:p-10">
        <div className="flex items-center gap-3 mb-6">
          <BookOpenText className="h-6 w-6 text-[var(--accent)]" />
          <h2 className="text-3xl font-bold text-white">Platform Focus Areas</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {focusAreas.map((area) => (
            <div key={area} className="border border-white/10 rounded-2xl p-5 text-gray-300 bg-white/5">
              {area}
            </div>
          ))}
        </div>
      </section>

      <section className="glass-card p-8 md:p-10">
        <h2 className="text-3xl font-bold text-white mb-4">Where To Start</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          If you are new, begin with the roadmap and follow the learning order. If you are preparing for interviews,
          spend steady time on DSA and Core CS together. If you already know the basics, use the topic library to go
          deeper into the track you want to master.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/roadmap" className="bg-[var(--accent)] text-[#0D1117] px-5 py-3 rounded-full font-semibold hover:scale-105 transition-transform inline-flex items-center">
            View Roadmap <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link href="/learn/languages" className="glass-card px-5 py-3 rounded-full font-semibold text-white hover:bg-white/10 transition-colors inline-flex items-center">
            Explore Topics <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
