import { useEffect, useState } from 'react';

export function TypewriterHeading({ text, className = '' }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const timer = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, 48);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <h1 className={`relative ${className}`}>
      {/* Invisible full-text spacer prevents vertical layout jumps while typing */}
      <span className="invisible select-none block" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0">
        {displayed}
        <span className="inline-block w-[3px] h-[0.92em] bg-brand-gold align-middle ml-1 animate-pulse" />
      </span>
    </h1>
  );
}
