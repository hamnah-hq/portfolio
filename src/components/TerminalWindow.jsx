import { useEffect, useState } from "react";

const LINES = [
  { cmd: "whoami", out: "Hamnah Haq" },
  { cmd: "role --list", out: "AI student · web developer · dashboard developer" },
  { cmd: "status --check", out: "OK", ok: true },
];

// Types out each command character by character, reveals its output, then
// advances to the next line. Ends on a blinking idle cursor.
export default function TerminalWindow() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const current = LINES[lineIndex];

    if (!showOutput) {
      if (charIndex < current.cmd.length) {
        const t = setTimeout(() => setCharIndex((c) => c + 1), 38);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setShowOutput(true), 260);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      if (lineIndex < LINES.length - 1) {
        setLineIndex((i) => i + 1);
        setCharIndex(0);
        setShowOutput(false);
      } else {
        setDone(true);
      }
    }, 480);
    return () => clearTimeout(t);
  }, [charIndex, showOutput, lineIndex, done]);

  return (
    <div className="rounded-lg border border-line bg-ink text-paper font-mono text-[13px] shadow-2xl shadow-ink/10 overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="ml-3 text-white/40 text-[11px]">portfolio.sh</span>
      </div>

      <div className="p-5 space-y-3 min-h-[172px]">
        {LINES.map((l, i) => {
          if (i > lineIndex) return null;
          const isCurrentTyping = i === lineIndex && !showOutput && !done;
          const cmdText = isCurrentTyping ? l.cmd.slice(0, charIndex) : l.cmd;
          const outputVisible = i < lineIndex || showOutput || done;

          return (
            <div key={l.cmd}>
              <div className="flex gap-2">
                <span className="text-lime">%</span>
                <span>{cmdText}</span>
                {isCurrentTyping && <span className="w-1.5 bg-lime animate-blink">&nbsp;</span>}
              </div>
              {outputVisible && (
                <div className={`pl-4 mt-1 ${l.ok ? "text-lime" : "text-white/70"}`}>
                  {l.ok ? "✓ " : ""}
                  {l.out}
                </div>
              )}
            </div>
          );
        })}

        {done && (
          <div className="flex gap-2 pt-1">
            <span className="text-lime">%</span>
            <span className="w-1.5 bg-lime animate-blink">&nbsp;</span>
          </div>
        )}
      </div>
    </div>
  );
}
