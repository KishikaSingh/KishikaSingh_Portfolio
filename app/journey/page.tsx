import React from "react";
import { timelineData } from "@/data/timeline";

export default function JourneyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      {/* Header */}
      <div className="space-y-3 pb-6 border-b border-white/5">
        <div className="text-xs font-medium text-cosmic-primary tracking-wide uppercase">
          Timeline &amp; Milestones
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Engineering Journey
        </h1>
        <p className="text-sm sm:text-base text-cosmic-muted max-w-xl font-light">
          From initial Linux and Python explorations to AWS Certified Cloud Practitioner and leading 300+ students as AWS Student Builder Group Leader.
        </p>
      </div>

      {/* Timeline entries */}
      <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-10">
        {timelineData.map((item) => (
          <div key={item.id} className="relative group space-y-3">
            {/* Dot on line */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-cosmic-primary bg-[#101312] group-hover:scale-125 transition-transform" />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-cosmic-primary">
                  {item.version}
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-cosmic-muted border border-white/5">
                  {item.tag}
                </span>
              </div>
              <span className="text-xs text-cosmic-muted">{item.date}</span>
            </div>

            <div className="p-6 rounded-2xl bg-cosmic-surface border border-white/5 hover:border-white/15 transition-all space-y-2">
              <h2 className="text-lg font-semibold text-white tracking-tight">
                {item.title}
              </h2>
              <p className="text-sm text-cosmic-muted font-light leading-relaxed">
                {item.description}
              </p>

              {item.learnings && (
                <div className="pt-2 text-xs text-cosmic-primary font-medium flex items-start gap-1.5">
                  <span>Takeaway:</span>
                  <span className="text-cosmic-muted font-light">{item.learnings}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
