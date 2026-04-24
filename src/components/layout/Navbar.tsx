"use client";

import { useState } from "react";
import Link from "next/link";
import { Lightbulb, Search, Menu, X, ChevronDown } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLearnOpen, setIsLearnOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer animate-float">
            <Lightbulb className="h-8 w-8 text-[var(--accent)]" />
            <Link href="/" className="font-bold text-xl tracking-wider text-white">
              GYAN<span className="text-[var(--accent)]">HAI</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/roadmap" className="text-gray-300 hover:text-white transition-colors">
              Roadmap
            </Link>
            
            {/* Dropdown for Learn */}
            <div className="relative group" 
                 onMouseEnter={() => setIsLearnOpen(true)}
                 onMouseLeave={() => setIsLearnOpen(false)}>
              <button className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors">
                Learn <ChevronDown className="h-4 w-4" />
              </button>
              
              <div className={cn(
                "absolute top-full left-0 mt-2 w-48 rounded-xl glass-card py-2 opacity-0 invisible transition-all duration-300 transform -translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
              )}>
                <Link href="/learn/languages" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">
                  Languages
                </Link>
                <Link href="/learn/dsa" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">
                  DSA Mastery
                </Link>
                <Link href="/learn/core-cs" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">
                  Core CS
                </Link>
              </div>
            </div>

            <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
              About
            </Link>

            <button className="text-gray-300 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5">
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn("md:hidden transition-all duration-300 overflow-hidden", isOpen ? "max-h-96 border-b border-white/10" : "max-h-0")}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[var(--background)]/90 backdrop-blur-lg">
          <Link href="/" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">
            Home
          </Link>
          <Link href="/roadmap" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">
            Roadmap
          </Link>
          <div className="px-3 py-2 text-base font-medium text-gray-300">
            Learn
            <div className="pl-4 mt-2 space-y-2">
              <Link href="/learn/languages" className="block text-sm text-gray-400 hover:text-white">Languages</Link>
              <Link href="/learn/dsa" className="block text-sm text-gray-400 hover:text-white">DSA</Link>
              <Link href="/learn/core-cs" className="block text-sm text-gray-400 hover:text-white">Core CS</Link>
            </div>
          </div>
          <Link href="/about" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
