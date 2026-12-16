import React from "react";
import { certificationsData } from "@/data/certifications";
import { leadershipData } from "@/data/experience";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function CompliancePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-16">
      {/* Header */}
      <div className="space-y-3 pb-6 border-b border-white/5">
        <div className="text-xs font-medium text-cosmic-primary tracking-wide uppercase">
          Leadership &amp; Credentials
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Certifications &amp; Community
        </h1>
        <p className="text-sm sm:text-base text-cosmic-muted max-w-xl font-light">
          Industry-validated AWS competencies and student community leadership driving practical cloud engineering.
        </p>
      </div>

      {/* Leadership Section */}
      <section className="p-8 sm:p-10 rounded-3xl bg-cosmic-surface border border-white/5 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-cosmic-primary/10 text-cosmic-primary border border-cosmic-primary/20">
              Community Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight pt-2">
              {leadershipData.role}
            </h2>
            <p className="text-sm text-cosmic-muted">
              {leadershipData.organization} • {leadershipData.institution}
            </p>
          </div>
          <span className="text-xs text-cosmic-muted bg-white/5 px-3 py-1.5 rounded-full border border-white/5 self-start">
            {leadershipData.period}
          </span>
        </div>

        {/* Quantified Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {leadershipData.impactStats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl bg-[#141817] border border-white/5 text-center space-y-1"
            >
              <div className="text-3xl sm:text-4xl font-bold text-cosmic-primary tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-cosmic-muted font-light">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Core initiatives */}
        <div className="space-y-3 pt-2">
          <span className="text-xs uppercase tracking-wider text-white/70 font-semibold block">
            Leadership Focus &amp; Initiatives
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {leadershipData.highlights.map((h, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-white/2 border border-white/5 text-xs text-cosmic-muted flex items-start gap-2.5 font-light"
              >
                <CheckCircle2 className="h-4 w-4 text-cosmic-primary shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Industry Certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert) => (
            <div
              key={cert.name}
              className="p-6 rounded-2xl bg-cosmic-surface border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                      cert.status === "Earned"
                        ? "bg-cosmic-success/10 text-cosmic-success border-cosmic-success/20"
                        : "bg-white/5 text-cosmic-muted border-white/5"
                    }`}
                  >
                    ● {cert.status}
                  </span>
                  <span className="text-xs text-cosmic-muted">{cert.code}</span>
                </div>

                <h3 className="text-base font-semibold text-white tracking-tight">
                  {cert.name}
                </h3>
                <p className="text-xs text-cosmic-muted font-light">
                  {cert.issuer} • {cert.issueDate}
                </p>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] text-white/60 font-medium block">
                    Validated Competencies:
                  </span>
                  <ul className="space-y-1 text-xs text-cosmic-muted font-light">
                    {cert.skillsValidated.map((skill, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-cosmic-primary">›</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {cert.verificationUrl && cert.status === "Earned" && (
                <div className="pt-4 border-t border-white/5">
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-cosmic-primary hover:underline"
                  >
                    <span>Verify Credential on Credly</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
