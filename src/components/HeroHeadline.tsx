"use client";

interface HeroHeadlineProps {
  text: string;
}

export function HeroHeadline({ text }: HeroHeadlineProps) {
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.8rem,5.4vw,4.5rem)] leading-[1.03] tracking-[-0.015em] text-primary font-normal">
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.22em]">
          {word.split("").map((ch, cIdx) => {
            const delay = Math.min(charIndex * 18, 720);
            charIndex++;
            return (
              <span
                key={`${wIdx}-${cIdx}`}
                className="hero-char"
                style={{ animationDelay: `${delay}ms` }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
