import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TerminalWindow from "./TerminalWindow";

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[13px] text-ink-soft mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-blink" />
            available for freelance &amp; internships
          </p>
          <h1 className="font-display font-semibold text-[2.6rem] leading-[1.05] sm:text-6xl text-ink">
            Hamnah Haq<span className="text-lime">_</span>
          </h1>
          <p className="mt-5 text-ink-soft text-lg max-w-md">
            AI student turning messy, real-world data into dashboards, tools,
            and interfaces people actually use.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 font-mono text-[13px]">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 bg-ink text-paper px-4 py-2.5 rounded hover:bg-ink/85 transition-colors"
            >
              view projects <ArrowUpRight size={14} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 border border-line px-4 py-2.5 rounded hover:border-ink/40 transition-colors"
            >
              get in touch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <TerminalWindow />
        </motion.div>
      </div>
    </section>
  );
}
