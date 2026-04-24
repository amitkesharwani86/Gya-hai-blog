import { topics } from "@/data/topics";
import { getTopicContent } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, FileText, CheckCircle, Terminal } from "lucide-react";

export default async function TopicPage(
  props: {
    params: Promise<{ topic: string }>;
  }
) {
  const params = await props.params;
  const topicId = params.topic;
  const topicData = topics.find((t) => t.id === topicId);

  if (!topicData) {
    notFound();
  }

  const fileData = await getTopicContent(topicId);
  if (!fileData) {
    notFound();
  }

  // Very basic markdown parser to extract headings for TOC and split content
  const rawContent = fileData.content;
  const sections: { id: string; title: string; body: string }[] = [];
  
  const blocks = rawContent.split('## ');
  
  // The first block before any '##' is the intro
  if (blocks.length > 0) {
    sections.push({
      id: "introduction",
      title: "Introduction",
      body: blocks[0]
    });
  }

  for (let i = 1; i < blocks.length; i++) {
    const lines = blocks[i].split('\n');
    const title = lines[0].trim();
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const body = lines.slice(1).join('\n');
    sections.push({ id, title, body });
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      
      {/* Main Content Column */}
      <div className="flex-1">
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm text-gray-400 mb-8">
          <Link href="/learn/languages" className="hover:text-white transition-colors">Learn</Link>
          <ChevronRight className="h-4 w-4 mx-2" />
          <span>{topicData.category}</span>
          <ChevronRight className="h-4 w-4 mx-2" />
          <span className="text-[var(--accent)] font-medium">{topicData.title}</span>
        </nav>

        {/* Hero Area */}
        <div className="glass-card p-10 mb-10 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[var(--accent)] opacity-10 blur-[80px] rounded-full pointer-events-none" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-float">
            {fileData.title || topicData.title}
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            {fileData.description || topicData.shortDescription}
          </p>
        </div>

        {/* Dynamic Content Generation */}
        <div className="space-y-16">
          {sections.map((section, idx) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              {idx > 0 && (
                <h2 className="text-3xl font-bold text-white mb-6 border-b border-white/10 pb-2 flex items-center gap-3">
                  <span className="flex items-center justify-center bg-[var(--accent)]/10 text-[var(--accent)] w-10 h-10 rounded-lg text-lg">
                    {idx}
                  </span>
                  {section.title}
                </h2>
              )}
              <div className="prose prose-invert max-w-none text-gray-300 text-lg leading-relaxed">
                {section.body.split('\`\`\`').map((part, index) => {
                  if (index % 2 === 1) {
                    // This is a code block
                    const lines = part.trim().split('\n');
                    const lang = lines[0];
                    const code = lines.slice(1).join('\n');
                    return (
                      <div key={index} className="glass-card p-6 border-l-4 border-l-[var(--accent)] my-6">
                        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
                           <h4 className="text-white font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                             <Terminal className="h-4 w-4 text-[var(--accent)]" /> {lang || 'code'}
                           </h4>
                        </div>
                        <pre className="text-gray-300 bg-black/50 p-4 rounded-md overflow-x-auto text-sm font-mono leading-loose">
                          <code>{code || lang}</code>
                        </pre>
                      </div>
                    );
                  }
                  // Normal text
                  return (
                    <div key={index} className="space-y-4">
                      {part.split('\n\n').map((paragraph, pIdx) => {
                        if (!paragraph.trim()) return null;
                        if (paragraph.trim().startsWith('#')) return null; // Skip markdown headers
                        return <p key={pIdx}>{paragraph.trim()}</p>;
                      })}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Right Sidebar - Sticky TOC */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <h4 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-wider text-sm">
            <FileText className="h-4 w-4 text-[var(--accent)]" />
            On This Page
          </h4>
          <nav className="space-y-1 border-l border-white/10">
            {sections.filter(s => s.id !== "introduction").map((section) => (
              <a 
                key={section.id} 
                href={`#${section.id}`}
                className="block pl-4 py-2 text-sm text-gray-400 hover:text-[var(--accent)] hover:border-l-[var(--accent)] -ml-[1px] border-l border-transparent transition-all"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </div>
      </aside>

    </div>
  );
}

// Generate static params for build optimization
export function generateStaticParams() {
  return topics.map((topic) => ({
    topic: topic.id,
  }));
}
