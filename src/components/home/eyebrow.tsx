// "✦ LABEL" eyebrow used above home section headings (Figma text styles S0/S1).
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 font-heading text-xs font-extrabold tracking-widest text-primary uppercase">
      <span className="font-semibold" aria-hidden>
        ✦
      </span>
      {children}
    </p>
  );
}
