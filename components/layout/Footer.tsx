"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { socialLinks } from "@/data/links";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/5 bg-[#101312] mt-32 text-cosmic-muted text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-semibold text-white">{siteConfig.name}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-cosmic-primary border border-white/10">
                AWS Student Builder Leader
              </span>
            </div>
            <p className="text-xs text-cosmic-muted">
              Designing serverless, reliable, and cost-efficient cloud architectures.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon =
                link.iconName === "Github"
                  ? Github
                  : link.iconName === "Linkedin"
                  ? Linkedin
                  : Mail;
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-cosmic-muted hover:text-white transition-colors border border-white/5"
                  aria-label={link.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cosmic-muted/60">
          <div>&copy; {new Date().getFullYear()} Kishika Singh. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <span>Built with Next.js &amp; Tailwind</span>
            <span>•</span>
            <span className="text-cosmic-primary font-medium">Urbanist Clean UI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
