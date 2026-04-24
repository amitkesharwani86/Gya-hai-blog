import Link from "next/link";
import { Code2, Database, Network, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 py-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10 pb-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--accent)] opacity-20 blur-[120px] rounded-full pointer-events-none" />
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-float">
          Master Computer Science,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[#4ade80]">
            Defy Gravity.
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Learn Programming, Data Structures, Algorithms, and Core CS with our structured, high-quality roadmap and in-depth resources.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/roadmap" className="bg-[var(--accent)] text-[#0D1117] px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105">
            View Roadmap
          </Link>
          <Link href="/learn/dsa" className="glass-card px-8 py-3 rounded-full font-semibold text-white hover:bg-white/10 transition-all">
            Start Learning DSA
          </Link>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl font-bold text-white mb-10 text-center">Learning Paths</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Languages", icon: Code2, desc: "C++, Python, Node.js", link: "/learn/languages" },
            { title: "DSA Mastery", icon: Database, desc: "Arrays, Trees, DP & More", link: "/learn/dsa" },
            { title: "Core CS", icon: Network, desc: "OS, DBMS, Networking", link: "/learn/core-cs" },
          ].map((path, i) => (
            <Link href={path.link} key={i} className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300">
              <path.icon className="h-12 w-12 text-[var(--accent)] mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3">{path.title}</h3>
              <p className="text-gray-400">{path.desc}</p>
              <div className="mt-6 flex items-center text-[var(--accent)] font-medium">
                Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl font-bold text-white mb-10">Featured Case Studies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)] opacity-10 blur-3xl group-hover:opacity-20 transition-opacity" />
            <h3 className="text-2xl font-bold text-white mb-4">Scaling Node.js Backends</h3>
            <p className="text-gray-400 mb-6">How top companies handle millions of requests with asynchronous architecture.</p>
            <Link href="#" className="text-[var(--accent)] hover:underline inline-flex items-center">
              Read Study <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="glass-card p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-10 blur-3xl group-hover:opacity-20 transition-opacity" />
            <h3 className="text-2xl font-bold text-white mb-4">Database Sharding</h3>
            <p className="text-gray-400 mb-6">A deep dive into distributed database concepts and practical implementations.</p>
            <Link href="#" className="text-blue-400 hover:underline inline-flex items-center">
              Read Study <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Posts Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-10">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold text-white">Latest Posts</h2>
          <Link href="#" className="text-gray-400 hover:text-white transition-colors">View all</Link>
        </div>
        <div className="space-y-4">
          {[
            { title: "Understanding Dynamic Programming", date: "April 24, 2026", tag: "DSA" },
            { title: "The Event Loop Explained", date: "April 20, 2026", tag: "Node.js" },
            { title: "Introduction to B-Trees", date: "April 15, 2026", tag: "DSA" },
          ].map((post, i) => (
            <Link href="#" key={i} className="glass-card p-6 flex justify-between items-center group hover:bg-white/5 transition-colors">
              <div>
                <span className="text-xs font-semibold text-[var(--accent)] tracking-wider uppercase mb-2 block">{post.tag}</span>
                <h3 className="text-lg font-bold text-white group-hover:text-[var(--accent)] transition-colors">{post.title}</h3>
              </div>
              <span className="text-gray-500 text-sm hidden md:block">{post.date}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
