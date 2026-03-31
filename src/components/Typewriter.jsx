import { useEffect, useMemo, useState } from 'react';

export default function Typewriter({ lines, onDone }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const line = useMemo(() => lines[lineIndex] ?? '', [lines, lineIndex]);
  const visibleText = useMemo(
    () => lines.slice(0, lineIndex).join('\n') + (lineIndex > 0 ? '\n' : '') + line.slice(0, charIndex),
    [lines, lineIndex, line, charIndex],
  );

  useEffect(() => {
    if (lineIndex >= lines.length) {
      setIsDone(true);
      onDone?.();
      return;
    }

    if (charIndex < line.length) {
      const timer = setTimeout(() => setCharIndex((value) => value + 1), 28);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setLineIndex((value) => value + 1);
      setCharIndex(0);
    }, 850);

    return () => clearTimeout(timer);
  }, [lineIndex, charIndex, line, lines.length, onDone]);

  return (
    <div className="typewriter">
      <p className="typewriter-text">
        {visibleText}
        <span className="cursor">{isDone ? ' ' : '|'}</span>
      </p>
    </div>
  );
}
