"use client";

import { motion } from "framer-motion";
import { Users, Timer, Lock, CreditCard, Ticket, ScanLine } from "lucide-react";

const steps = [
  { icon: Users, label: "Buyers", note: "1M load-tested" },
  { icon: Timer, label: "Waiting room", note: "admits at checkout speed" },
  { icon: Lock, label: "Seat hold", note: "atomic, TTL expiry" },
  { icon: CreditCard, label: "Payment", note: "fail-closed, 11 rails" },
  { icon: Ticket, label: "Ticket", note: "issued once, via queue" },
  { icon: ScanLine, label: "Door scan", note: "offline-tolerant" },
];

export function SystemFlow() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">The path of one sale at Blend</h3>
        <span className="text-xs font-mono text-accent">zero double bookings</span>
      </div>

      <div className="relative">
        <div className="absolute left-0 right-0 top-6 h-px bg-white/10 hidden md:block" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          className="absolute top-[22px] h-2 w-2 rounded-full bg-accent shadow-[0_0_16px_4px] shadow-accent/60 hidden md:block"
          animate={{ left: ["0%", "100%"] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 relative">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              <motion.div
                className="h-12 w-12 rounded-xl bg-black border border-white/15 flex items-center justify-center mb-3"
                animate={{ borderColor: ["rgba(255,255,255,0.15)", "rgba(255,107,53,0.7)", "rgba(255,255,255,0.15)"] }}
                transition={{ duration: 4.5, repeat: Infinity, delay: (i * 4.5) / steps.length, ease: "easeInOut" }}
              >
                <step.icon className="h-5 w-5 text-accent" aria-hidden="true" />
              </motion.div>
              <div className="text-sm font-medium">{step.label}</div>
              <div className="text-[11px] text-white/45 mt-1 leading-snug">{step.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
