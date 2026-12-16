"use client";

import React, { useState } from "react";
import Link from "next/link";
import { skillsData } from "@/data/skills";
import { ProficiencyLevel } from "@/types";

export default function ServiceCatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Cloud",
    "DevOps & Containers",
    "Languages & Backend",
    "Monitoring & FinOps",
    "Security & Tools",
  ];

  const filteredSkills = skillsData.filter((s) => {
    if (selectedCategory === "All") return true;
    return s.category === selectedCategory;
  });

  const getProficiencyStyle = (level: ProficiencyLevel) => {
    switch (level) {
      case "Confident":
        return "text-cosmic-primary bg-cosmic-primary/10 border-cosmic-primary/20";
      case "Comfortable":
        return "text-cosmic-secondary bg-cosmic-secondary/10 border-cosmic-secondary/20";
      case "Learning":
        return "text-cosmic-accent bg-cosmic-accent/10 border-cosmic-accent/20";
      default:
        return "text-cosmic-muted bg-white/5 border-white/5";
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/5">
        <div className="space-y-3">
          <div className="text-xs font-medium text-cosmic-primary tracking-wide uppercase">
            Technical Capabilities
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Service Catalog
          </h1>
          <p className="text-sm sm:text-base text-cosmic-muted max-w-xl font-light">
            Tools, cloud services, and frameworks mapped with genuine proficiency levels and production workload context.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/5 border border-white/5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-cosmic-primary text-[#101312] font-semibold"
                  : "text-cosmic-muted hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="p-6 rounded-2xl bg-cosmic-surface border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-cosmic-muted font-medium">
                  {skill.category}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${getProficiencyStyle(
                    skill.proficiency
                  )}`}
                >
                  ● {skill.proficiency}
                </span>
              </div>

              <h2 className="text-base font-semibold text-white tracking-tight">
                {skill.name}
              </h2>

              <p className="text-xs text-cosmic-muted font-light leading-relaxed">
                {skill.description}
              </p>
            </div>

            {skill.usedInProjects.length > 0 && (
              <div className="pt-3 border-t border-white/5 text-[11px] flex items-center gap-1.5 flex-wrap">
                <span className="text-cosmic-muted">Used in:</span>
                {skill.usedInProjects.map((p) => (
                  <Link
                    key={p}
                    href="/workloads"
                    className="text-white hover:text-cosmic-primary underline transition-colors"
                  >
                    {p}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
