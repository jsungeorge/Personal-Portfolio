import { Github, Linkedin, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const links = [
  { name: "GitHub", href: SITE_CONFIG.github, icon: Github },
  { name: "LinkedIn", href: SITE_CONFIG.linkedin, icon: Linkedin },
  { name: "Email", href: `mailto:${SITE_CONFIG.email}`, icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Jiashu (George) Sun
        </p>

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
              <link.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
