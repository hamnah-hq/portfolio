import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur border-b border-line" : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="font-mono text-sm text-ink-soft flex items-center gap-2">
          <span className="text-lime bg-ink rounded px-1.5 py-0.5 text-[11px]">hh</span>
          <span className="hidden sm:inline">hamnah@portfolio ~ %</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 font-mono text-[13px]">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink-soft hover:text-ink transition-colors relative group"
            >
              <span className="text-lime-dim group-hover:text-lime transition-colors">./</span>
              {l.label}
            </a>
          ))}
          <a
            href="/Hamnah_Haq_CV.pdf"
            download
            className="font-mono text-[13px] bg-ink text-paper px-3.5 py-1.5 rounded hover:bg-ink/85 transition-colors"
          >
            resume.pdf
          </a>
        </nav>

        <button
          className="md:hidden w-9 h-9 grid place-items-center rounded border border-line bg-surface"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-paper border-t border-line px-6 py-4 flex flex-col gap-3 font-mono text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-ink-soft">
              ./{l.label}
            </a>
          ))}
          <a href="/Hamnah_Haq_CV.pdf" download className="text-ink font-medium">
            ./resume.pdf
          </a>
        </nav>
      )}
    </header>
  );
}
