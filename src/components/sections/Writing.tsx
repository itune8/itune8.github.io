"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";

import { DevToIcon, MediumIcon } from "@/components/icons/brand-icons";
import { RevealAnimation } from "@/components/shared/RevealAnimation";
import { blendArticles, blendEngineeringIndex, writing } from "@/data";

const icons = {
  Medium: MediumIcon,
  "dev.to": DevToIcon,
} as const;

export function Writing() {
  return (
    <section id="writing" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <RevealAnimation>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-accent font-mono text-lg">04.</span>
            <h2 className="text-3xl md:text-4xl font-bold">Writing</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-white/10 via-accent/30 to-transparent" />
          </div>
          <p className="text-white/55 mb-12 max-w-2xl">
            What I learn building systems for sell-outs, written down. Follow along wherever you read.
          </p>
        </RevealAnimation>

        <div className="grid md:grid-cols-3 gap-5">
          {writing.map((item, i) => {
            const Icon = icons[item.platform as keyof typeof icons] ?? Globe;
            return (
              <motion.a
                key={item.platform}
                href={item.href}
                target="_blank"
                rel="noopener"
                aria-label={`${item.platform}: ${item.handle}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 min-h-[200px] flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <motion.div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="relative flex items-center justify-between mb-6">
                  <div className="h-12 w-12 rounded-xl bg-black border border-white/15 flex items-center justify-center group-hover:border-accent/60 transition-colors">
                    <Icon className="h-6 w-6 text-white group-hover:text-accent transition-colors" />
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-white/40 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="relative text-xl font-semibold mb-1">{item.platform}</h3>
                <p className="relative text-sm font-mono text-accent mb-3">{item.handle}</p>
                <p className="relative text-sm text-white/55 leading-relaxed">{item.blurb}</p>
              </motion.a>
            );
          })}
        </div>

        {/* Blend Engineering articles */}
        <RevealAnimation delay={0.1}>
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold">From the Blend Engineering blog</h3>
                <p className="text-sm text-white/50 mt-1">Real incidents and measured fixes from the platform I lead.</p>
              </div>
              <a
                href={blendEngineeringIndex}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-accent hover:text-accent-hover transition-colors"
              >
                All articles <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="divide-y divide-white/10 border-y border-white/10">
              {blendArticles.map((article, i) => (
                <motion.li
                  key={article.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.05, duration: 0.45 }}
                >
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center gap-4 py-4 min-h-[56px]"
                  >
                    <span className="font-mono text-xs text-white/30 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-sm md:text-base text-white/80 group-hover:text-white group-hover:translate-x-1 transition-all">
                      {article.title}
                    </span>
                    <span className="hidden sm:inline-block text-[11px] font-mono px-2 py-1 rounded-md border border-white/10 text-accent/80 shrink-0">
                      {article.tag}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-white/30 group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
}
