import { motion } from "framer-motion";

export default function Section({ id, command, title, alt = false, children }) {
  return (
    <section id={id} className={alt ? "bg-surface border-y border-line" : ""}>
      <div className="max-w-5xl mx-auto px-6 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[13px] text-ink-faint mb-2">$ {command}</p>
          <h2 className="font-display font-semibold text-3xl sm:text-[2.1rem] text-ink mb-10">
            {title}
          </h2>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
