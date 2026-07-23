import Section from "./Section";
import { experience } from "../data";

export default function Experience() {
  return (
    <Section id="experience" command="history | tail" title="Experience">
      <div className="border border-line rounded-lg p-6 md:p-8 bg-surface">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <h3 className="font-display font-semibold text-xl text-ink">{experience.role}</h3>
          <span className="font-mono text-[12px] text-lime bg-ink px-2 py-0.5 rounded">freelance</span>
        </div>
        <p className="font-mono text-[13px] text-ink-faint mb-5">{experience.company}</p>
        <ul className="space-y-2.5">
          {experience.points.map((p) => (
            <li key={p} className="text-ink-soft text-[14.5px] flex gap-2.5 leading-relaxed">
              <span className="text-ink-faint mt-[3px]">&rsaquo;</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
