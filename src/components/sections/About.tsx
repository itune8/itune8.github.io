"use client";

import { motion } from "framer-motion";
import { Users, ShieldCheck, CreditCard, Bot } from "lucide-react";
import { RevealAnimation, StaggerContainer, StaggerItem } from "@/components/shared/RevealAnimation";
import { Badge } from "@/components/ui/badge";
import { CountUp } from "@/components/shared/CountUp";
import { SystemFlow } from "@/components/ui/system-flow";
import { skills, scaleStats } from "@/data";

const statIcons = [Users, ShieldCheck, CreditCard, Bot];

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <RevealAnimation>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-accent font-mono text-lg">01.</span>
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-white/10 via-accent/30 to-transparent" />
          </div>
        </RevealAnimation>

        {/* Bio */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <RevealAnimation delay={0.1}>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                I'm the <span className="text-accent font-medium">Chief Technology Officer at Blend</span>,
                the ticketing and event platform scaling across MENA, working on-site in Dubai.
                Anyone can write code now. The hard part is the system design: thousands of people
                hitting "buy" in the same second, across many events at once, with no room for a
                single mistake.
              </p>
              <p>
                That's what I build: <span className="text-accent font-medium">zero-downtime deploys</span>,
                a waiting room load-tested for a million users, atomic seat holds that expire on their own,
                and payments that fail closed across 11 rails. Checkout, door scans, the CRM and messaging
                talk through durable queues, so one slow service never blocks a sale.
              </p>
              <p>
                I also run go-to-market: sales and marketing pipelines, SEO and GEO, and Google Ads.
                Before Blend I was the founding engineer at{" "}
                <span className="text-accent font-medium">HyperBrain Labs</span> and tested at scale at{" "}
                <span className="text-accent font-medium">Josh Technology Group</span>.
              </p>
            </div>
          </RevealAnimation>

          {/* Stats Cards - Right side */}
          <RevealAnimation delay={0.2}>
            <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.1}>
              {scaleStats.map((stat, index) => {
                const Icon = statIcons[index % statIcons.length];
                return (
                  <StaggerItem key={stat.label}>
                    <motion.div
                      className="relative overflow-hidden p-5 rounded-xl bg-white/5 border border-white/10 hover:border-accent/40 transition-all group"
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <motion.div
                        aria-hidden="true"
                        className="absolute -inset-px bg-gradient-to-br from-accent/0 via-accent/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      <Icon className="relative w-6 h-6 text-accent mb-3 group-hover:scale-110 transition-transform" aria-hidden="true" />
                      <div className="relative text-3xl font-bold mb-1 group-hover:text-accent transition-colors tabular-nums">
                        <CountUp value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="relative text-xs text-white/50">{stat.label}</div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </RevealAnimation>
        </div>

        {/* System flow */}
        <RevealAnimation delay={0.25}>
          <div className="mb-16">
            <SystemFlow />
          </div>
        </RevealAnimation>

        {/* Skills */}
        <RevealAnimation delay={0.3}>
          <h3 className="text-xl font-semibold mb-6">How I build</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(skills).map(([category, items]) => (
              <motion.div
                key={category}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-accent/20 transition-colors"
                whileHover={{ y: -2 }}
              >
                <h4 className="text-accent font-medium mb-3 text-sm">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
}
