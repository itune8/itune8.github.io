"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { DevToIcon, MediumIcon } from "@/components/icons/brand-icons";
import { ME } from "@/data";

type IconType = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

export const socials: { label: string; href: string; icon: IconType }[] = [
  { label: "GitHub", href: ME.github, icon: Github as IconType },
  { label: "LinkedIn", href: ME.linkedin, icon: Linkedin as IconType },
  { label: "Medium", href: ME.medium, icon: MediumIcon },
  { label: "dev.to", href: ME.devto, icon: DevToIcon },
  { label: "Email", href: `mailto:${ME.email}`, icon: Mail as IconType },
];

interface SocialLinksProps {
  size?: "sm" | "lg";
  className?: string;
}

export function SocialLinks({ size = "sm", className = "" }: SocialLinksProps) {
  const box = size === "lg" ? "h-14 w-14 rounded-xl" : "h-11 w-11 rounded-lg";
  const icon = size === "lg" ? "h-6 w-6" : "h-5 w-5";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map(({ label, href, icon: Icon }, i) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={`${box} flex items-center justify-center bg-white/5 border border-white/10 text-white/70 hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-colors`}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          whileHover={{ y: -4, rotate: i % 2 ? -6 : 6 }}
          whileTap={{ scale: 0.92 }}
        >
          <Icon className={icon} />
        </motion.a>
      ))}
    </div>
  );
}
