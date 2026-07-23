export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-ink-faint">
        <p>&copy; {new Date().getFullYear()} Hamnah Haq</p>
        <p className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-lime" />
          built with React &amp; Tailwind
        </p>
      </div>
    </footer>
  );
}
