import Link from "next/link";
import { Globe, Lightbulb, Mail, MessageSquare, Users } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D1117] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4 animate-float">
              <Lightbulb className="h-8 w-8 text-[var(--accent)]" />
              <span className="font-bold text-xl tracking-wider text-white">
                GYAN<span className="text-[var(--accent)]">HAI</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              LEARN. CODE. GROW.
              <br />
              Master programming, DSA, and core CS with a structured learning experience.
            </p>
          </div>

          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-[var(--accent)] transition-colors">Home</Link></li>
              <li><Link href="/roadmap" className="hover:text-[var(--accent)] transition-colors">Roadmap</Link></li>
              <li><Link href="/about" className="hover:text-[var(--accent)] transition-colors">About</Link></li>
              <li><Link href="/learn/languages" className="hover:text-[var(--accent)] transition-colors">All Topics</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4">Learning Tracks</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/learn/dsa" className="hover:text-[var(--accent)] transition-colors">DSA</Link></li>
              <li><Link href="/learn/core-cs" className="hover:text-[var(--accent)] transition-colors">Core CS</Link></li>
              <li><Link href="/learn/languages" className="hover:text-[var(--accent)] transition-colors">Languages</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4">Join the Community</h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to our newsletter for the latest content and updates.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-white w-full focus:outline-none focus:border-[var(--accent)]"
              />
              <button
                type="button"
                className="bg-[var(--accent)] text-[#0D1117] px-3 py-2 rounded-md hover:bg-opacity-90 transition-colors font-medium flex items-center justify-center"
              >
                <Mail className="h-4 w-4" />
              </button>
            </form>

            <div className="flex gap-4 mt-6">
              <Link href="#" className="text-gray-400 hover:text-[var(--accent)] transition-colors"><MessageSquare className="h-5 w-5" /></Link>
              <Link href="#" className="text-gray-400 hover:text-[var(--accent)] transition-colors"><Globe className="h-5 w-5" /></Link>
              <Link href="#" className="text-gray-400 hover:text-[var(--accent)] transition-colors"><Users className="h-5 w-5" /></Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Gyan Hai. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
