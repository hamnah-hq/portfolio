import { Mail, ArrowUpRight } from "lucide-react";
import Section from "./Section";

function GithubIcon({ size = 18, className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-1.9c-3.12.68-3.78-1.5-3.78-1.5-.51-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.68.08-.68 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.49-.28-5.11-1.25-5.11-5.55 0-1.22.44-2.22 1.15-3-.12-.29-.5-1.44.11-3 0 0 .94-.3 3.08 1.15a10.6 10.6 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.56.23 2.71.11 3 .72.78 1.15 1.78 1.15 3 0 4.31-2.63 5.26-5.13 5.54.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18, className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className}>
      <path d="M6.94 8.5H3.56V20.4h3.38V8.5ZM5.25 3.2a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 20.4h-3.37v-6.24c0-1.7-.63-2.65-1.94-2.65-1.34 0-2.14.9-2.14 2.65v6.24H9.6V8.5h3.24v1.48c.43-.76 1.5-1.75 3.27-1.75 2.4 0 4.33 1.55 4.33 4.92v7.25Z" />
    </svg>
  );
}

const LINKS = [
  {
    href: "mailto:hamnah.haq@gmail.com",
    label: "hamnah.haq@gmail.com",
    sub: "email",
    icon: Mail,
  },
  {
    href: "https://github.com/hamnah-hq",
    label: "github.com/hamnah-hq",
    sub: "github",
    icon: GithubIcon,
  },
  {
    href: "https://www.linkedin.com/in/hamnah-haq-767012381",
    label: "hamnah-haq-767012381",
    sub: "linkedin",
    icon: LinkedinIcon,
  },
];

export default function Contact() {
  return (
    <Section id="contact" command="mail --compose" title="Get in touch" alt>
      <p className="text-ink-soft text-[15px] max-w-md mb-8 -mt-4">
        Have a project in mind, or just want to talk shop about dashboards
        and data? My inbox is open.
      </p>
      <div className="grid sm:grid-cols-3 gap-4">
        {LINKS.map((l) => (
          <a
            key={l.sub}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group border border-line rounded-lg p-5 bg-paper hover:border-ink/30 transition-colors flex flex-col gap-3 min-h-[180px]"
          >
            <div className="flex items-start justify-between">
              <l.icon size={44} className="text-ink-soft group-hover:text-ink transition-colors" />
              <ArrowUpRight
                size={15}
                className="text-ink-faint group-hover:text-ink transition-colors"
              />
            </div>
            <div className="mt-auto">
              <p className="font-mono text-[11px] text-ink-faint mb-0.5">{l.sub}</p>
              <p className="text-ink text-[13.5px] break-words">{l.label}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
