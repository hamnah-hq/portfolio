import Section from "./Section";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section id="skills" command="ls skills/" title="Skills" alt>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((group) => (
          <div
            key={group.cmd}
            className="border border-line rounded-lg p-5 bg-paper hover:border-ink/30 transition-colors"
          >
            <p className="font-mono text-[13px] text-lime bg-ink inline-block px-2 py-0.5 rounded mb-3">
              {group.cmd}
            </p>
            <ul className="space-y-1.5">
              {group.items.map((item) => (
                <li key={item} className="text-ink-soft text-[14px] flex gap-2">
                  <span className="text-ink-faint">&middot;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
