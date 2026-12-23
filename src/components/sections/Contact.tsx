"use client";

import { RevealAnimation } from "@/components/shared/RevealAnimation";
import { ProfileCard } from "@/components/ui/profile-card";
import { SocialLinks } from "@/components/shared/social-links";
import { ME } from "@/data";

export function Contact() {
  const handleHireClick = () => {
    window.open(`mailto:${ME.email}?subject=Let's talk`, "_blank");
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <RevealAnimation>
          <div className="text-center mb-12">
            <span className="text-accent font-mono text-lg block mb-4">
              05. What's Next?
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h2>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              Building something that has to survive a sell-out? Scaling a platform,
              designing for zero downtime, or taking a product to market across MENA?
              My inbox is open.
            </p>
          </div>
        </RevealAnimation>

        {/* Profile Card */}
        <RevealAnimation delay={0.2}>
          <ProfileCard
            name={ME.name}
            role="Chief Technology Officer @ Blend"
            email={ME.email}
            avatarSrc="/profile.jpg"
            statusText="Open to talk"
            statusColor="bg-green-500"
            glowText="Let's Build Systems That Scale"
            onHireClick={handleHireClick}
          />
        </RevealAnimation>

        {/* Social Links */}
        <RevealAnimation delay={0.3}>
          <SocialLinks size="lg" className="justify-center flex-wrap mt-16" />
        </RevealAnimation>
      </div>
    </section>
  );
}
