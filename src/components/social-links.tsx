import { Github, Linkedin, Mail, Download } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

interface SocialLinksProps {
  size?: number;
  showResume?: boolean;
}

const links = [
  {
    name: "GitHub",
    href: SITE_CONFIG.github,
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: SITE_CONFIG.linkedin,
    icon: Linkedin,
  },
  {
    name: "Email",
    href: `mailto:${SITE_CONFIG.email}`,
    icon: Mail,
  },
];

export function SocialLinks({ size = 20, showResume = true }: SocialLinksProps) {
  return (
    <div className="flex items-center gap-4">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target={link.name === "Email" ? undefined : "_blank"}
          rel={link.name === "Email" ? undefined : "noopener noreferrer"}
          aria-label={link.name}
          className="text-muted transition-colors duration-200 hover:text-foreground"
        >
          <link.icon size={size} />
        </a>
      ))}
      {showResume && (
        <a
          href={SITE_CONFIG.resumePath}
          download
          aria-label="Download Resume"
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors duration-200 hover:text-foreground hover:border-foreground"
        >
          <Download size={14} />
          Resume
        </a>
      )}
    </div>
  );
}
