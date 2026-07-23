import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { projects, alsoBuilt } from "../data";

function ProjectImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function ProjectMeta({ project, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="font-mono text-[12px] text-ink-faint">{project.tag}</span>
        <span className="font-mono text-[11px] text-ink-faint">0{index + 1}</span>
      </div>

      <div className="flex items-start justify-between gap-3 mb-2.5 flex-wrap">
        <h3 className="font-display font-semibold text-xl md:text-2xl text-ink">
          {project.title}
        </h3>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-[12px] text-ink-soft hover:text-ink flex items-center gap-1 border border-line rounded px-2.5 py-1 transition-colors"
          >
            visit live <ArrowUpRight size={12} />
          </a>
        )}
      </div>

      <p className="text-ink-soft text-[14.5px] leading-relaxed mb-4">{project.summary}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-[11px] text-ink-soft border border-line rounded px-2 py-1"
          >
            {s}
          </span>
        ))}
      </div>

      <button
        onClick={() => setOpen((v) => !v)}
        className="font-mono text-[13px] text-ink flex items-center gap-1.5"
        aria-expanded={open}
      >
        <span className="text-lime bg-ink px-1.5 py-0.5 rounded">{open ? "-" : "+"}</span>
        {open ? "hide details" : "show details"}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="mt-5 pt-5 border-t border-line">
          <p className="font-mono text-[11px] text-ink-faint mb-2 uppercase tracking-wide">
            built
          </p>
          <ul className="space-y-2 mb-5">
            {project.built.map((b) => (
              <li key={b} className="text-ink-soft text-[14px] flex gap-2.5 leading-relaxed">
                <span className="text-ink-faint mt-[3px]">&rsaquo;</span>
                {b}
              </li>
            ))}
          </ul>
          <p className="text-[13.5px] text-ink-soft italic border-l-2 border-lime pl-3">
            {project.note}
          </p>
        </div>
      )}
    </div>
  );
}

// Projects with a screenshot get a full-width, alternating image/detail split.
// Projects without one (nothing to show yet) fall back to a plain text card,
// so there's never an awkward half-empty row.
function ProjectRow({ project, index, imageOnRight }) {
  if (!project.image) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="border border-line rounded-lg bg-surface p-6 md:p-8"
      >
        <ProjectMeta project={project} index={index} />
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="border border-line rounded-lg bg-surface overflow-hidden grid md:grid-cols-2"
    >
      <div
        className={`bg-tag border-b md:border-b-0 border-line ${
          imageOnRight ? "md:order-2 md:border-l" : "md:border-r"
        }`}
      >
        <ProjectImage
          src={project.image}
          alt={`${project.title} preview`}
          className="w-full h-56 md:h-full object-cover object-top"
        />
      </div>
      <div className={`p-6 md:p-8 flex flex-col justify-center ${imageOnRight ? "md:order-1" : ""}`}>
        <ProjectMeta project={project} index={index} />
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" command="ls projects/" title="Projects" alt>
      <div className="flex flex-col gap-5 mb-6">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} imageOnRight={i % 2 === 1} />
        ))}
      </div>

      <div className="font-mono text-[13px] text-ink-soft border border-dashed border-line rounded-lg px-5 py-4">
        <span className="text-ink-faint">also built &rsaquo;</span>{" "}
        {alsoBuilt.map((item, i) => (
          <span key={item.label}>
            {item.label} <span className="text-ink-faint">({item.detail})</span>
            {i < alsoBuilt.length - 1 ? ", " : ""}
          </span>
        ))}
      </div>
    </Section>
  );
}
