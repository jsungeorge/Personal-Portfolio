import { Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionHeading } from "./section-heading";
import { ScrollReveal } from "./scroll-reveal";
import { SocialLinks } from "./social-links";

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <SectionHeading title="Get in Touch" id="contact-heading" />
      <ScrollReveal>
        <div className="flex flex-col gap-6">
          <p className="max-w-md text-muted leading-relaxed">
            I&apos;m currently looking for Summer 2026 SWE internship
            opportunities. Whether you have a question or just want to say
            hi, feel free to reach out!
          </p>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
          >
            <Mail size={16} />
            Say Hello
          </a>

          <div className="pt-4">
            <SocialLinks showResume={false} />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
