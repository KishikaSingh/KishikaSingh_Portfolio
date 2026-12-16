"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Overview", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Journey", href: "/journey" },
    { label: "Skills", href: "/service-catalog" },
    { label: "Certifications", href: "/compliance" },
    { label: "Contact", href: "/deploy" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#050706]/85 backdrop-blur-xl transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="h-8 w-8 rounded-full bg-cosmic-primary text-[#050706] font-bold text-xs flex items-center justify-center font-sans tracking-tight group-hover:scale-105 transition-transform shadow-glow">
            KS
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white tracking-tight text-sm">
              {siteConfig.name}
            </span>
            <span className="hidden sm:inline-block text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-cosmic-muted border border-white/5">
              AWS Leader
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/projects" && pathname === "/workloads");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all ${
                  isActive
                    ? "bg-cosmic-primary text-[#050706] font-semibold shadow-sm"
                    : "text-cosmic-muted hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Subtle Status Pill */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-cosmic-muted bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
            <span className="h-2 w-2 rounded-full bg-cosmic-success animate-pulse" />
            <span>Open to Internships</span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-cosmic-primary" />
            ) : (
              <Moon className="h-4 w-4 text-cosmic-primary" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-full bg-white/5 text-white"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#050706] px-6 py-6 space-y-3">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/projects" && pathname === "/workloads");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? "bg-cosmic-primary text-[#050706] font-semibold"
                    : "text-cosmic-muted hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
