import { ReactNode, HTMLAttributes } from "react";
import clsx from "clsx";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export function Section({
  title,
  eyebrow,
  className,
  children,
  ...sectionProps
}: SectionProps) {
  return (
    <section
      className={clsx(
        "rounded-3xl bg-white/85 p-8 shadow-lg ring-1 ring-black/5 backdrop-blur-sm",
        className
      )}
      {...sectionProps}
    >
      <header className="mb-6">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.3em] text-ocean-dark/80">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-2 text-2xl font-semibold text-dusk">{title}</h2>
      </header>
      <div className="space-y-4 text-base text-dusk/80">{children}</div>
    </section>
  );
}
