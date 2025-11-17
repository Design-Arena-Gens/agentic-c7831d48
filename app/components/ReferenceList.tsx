import Link from "next/link";
import { references } from "../data/cloudRadiation";

export function ReferenceList() {
  return (
    <div className="space-y-4 text-sm text-dusk/75">
      {references.map((reference) => (
        <div
          key={reference.link}
          className="rounded-2xl border border-ocean/15 bg-white/90 p-4 shadow-sm"
        >
          <h3 className="text-base font-semibold text-dusk">{reference.title}</h3>
          <p className="mt-1 text-xs uppercase tracking-wide text-ocean-dark/80">
            {reference.source}
          </p>
          <a
            href={reference.link}
            className="mt-2 inline-block text-ocean-dark underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            Access source
          </a>
        </div>
      ))}
    </div>
  );
}
