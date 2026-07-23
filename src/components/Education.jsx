import Section from "./Section";
import { education } from "../data";

export default function Education() {
  return (
    <Section id="education" command="cat education.md" title="Education">
      <div className="border border-line rounded-lg p-6 md:p-8 bg-surface flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-display font-semibold text-xl text-ink mb-1.5">
            {education.degree}
          </h3>
          <p className="text-ink-soft text-[14.5px]">{education.school}</p>
        </div>
        <span className="font-mono text-[12px] text-ink-soft border border-line rounded px-2.5 py-1 whitespace-nowrap">
          {education.status}
        </span>
      </div>
    </Section>
  );
}
