import Section from "./Section";

export default function About() {
  return (
    <Section id="about" command="cat about.txt" title="About">
      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-4 text-ink-soft leading-relaxed">
          <p>
            I'm pursuing a BS in Artificial Intelligence at FAST&ndash;NUCES. My
            work sits at the intersection of software development, dashboard
            design, and data analytics &mdash; turning messy, real-world
            problems into clean, usable tools.
          </p>
          <p>
            Through freelance and academic projects, I've built web
            applications and business dashboards for real clients, balancing
            functionality with genuine care for how something looks and
            feels to use. I like the process of figuring things out almost
            as much as I like shipping the final product.
          </p>
        </div>

        <div className="space-y-3 font-mono text-[13px]">
          <div className="border border-line rounded-lg p-4 bg-surface">
            <p className="text-ink-faint mb-1">degree</p>
            <p className="text-ink">BS, Artificial Intelligence</p>
          </div>
          <div className="border border-line rounded-lg p-4 bg-surface">
            <p className="text-ink-faint mb-1">school</p>
            <p className="text-ink">FAST&ndash;NUCES</p>
          </div>
          <div className="border border-line rounded-lg p-4 bg-surface">
            <p className="text-ink-faint mb-1">graduating</p>
            <p className="text-ink">2029</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
