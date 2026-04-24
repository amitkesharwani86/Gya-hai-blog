import Link from "next/link";
import { ArrowRight, Cpu, Database, Layers3, Network } from "lucide-react";
import { coreCsTracks } from "@/data/roadmap";

const pillars = [
  {
    title: "Operating Systems",
    icon: Cpu,
    description:
      "Processes, threads, scheduling, synchronization, deadlocks, memory management, paging, segmentation, file systems, and resource control.",
  },
  {
    title: "DBMS",
    icon: Database,
    description:
      "ER models, normalization, SQL, transactions, ACID, indexing, joins, locking, concurrency control, and query optimization.",
  },
  {
    title: "Computer Networks",
    icon: Network,
    description:
      "OSI and TCP/IP models, IP addressing, routing, switching, DNS, HTTP, TCP, UDP, sockets, cookies, sessions, and load balancing.",
  },
  {
    title: "OOP and System Thinking",
    icon: Layers3,
    description:
      "Encapsulation, inheritance, abstraction, polymorphism, class design, modularity, and how these ideas support larger software systems.",
  },
];

export default function CoreCsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <section className="glass-card p-8 md:p-12">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent)] mb-4">Core CS</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Learn The <span className="text-[var(--accent)]">Core Computer Science Topics</span> That Make You Stronger
        </h1>
        <p className="text-lg text-gray-300 max-w-4xl leading-relaxed">
          Core CS is the layer that helps you move beyond syntax. These subjects explain how systems behave, why
          performance changes, how data is stored, how machines communicate, and why some software designs scale while
          others break under pressure.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-white mb-8">Main Pillars</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="glass-card p-8">
              <pillar.icon className="h-8 w-8 text-[var(--accent)] mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">{pillar.title}</h3>
              <p className="text-gray-300 leading-relaxed">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-white mb-8">Full Core CS Progression</h2>
        <div className="space-y-6">
          {coreCsTracks.map((track) => (
            <article key={track.title} className="glass-card p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-[var(--accent)] mb-2">{track.level}</p>
                  <h3 className="text-2xl font-bold text-white">{track.title}</h3>
                </div>
                <div className="max-w-2xl text-gray-400">{track.description}</div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {track.topics.map((topic) => (
                  <div key={topic} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-gray-300">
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
          <h2 className="text-2xl font-bold text-white mb-4">Why Core CS Matters</h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>It helps you answer interview questions with confidence instead of memorized one-liners.</p>
            <p>It improves project decisions because you understand what the system is doing underneath the code.</p>
            <p>It makes backend, cloud, and system design topics much easier to learn later.</p>
          </div>
        </div>
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Recommended Study Order</h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>Start with OOP and basic computer organization.</p>
            <p>Then study DBMS, operating systems, and networking together in revision cycles.</p>
            <p>After that, move into system design and distributed systems concepts gradually.</p>
          </div>
          <div className="flex flex-wrap gap-4 mt-6">
            <Link href="/roadmap" className="bg-[var(--accent)] text-[#0D1117] px-5 py-3 rounded-full font-semibold hover:scale-105 transition-transform inline-flex items-center">
              View Full Roadmap <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/learn/dsa" className="glass-card px-5 py-3 rounded-full font-semibold text-white hover:bg-white/10 transition-colors inline-flex items-center">
              Pair With DSA <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
