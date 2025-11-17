import { qualitativeInsights } from "../data/cloudRadiation";

export function InsightColumns() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {qualitativeInsights.map((section) => (
        <article
          key={section.title}
          className="flex flex-col gap-3 rounded-2xl bg-gradient-to-b from-white via-white to-ocean/5 p-5 shadow-sm ring-1 ring-ocean/10"
        >
          <h3 className="text-lg font-semibold text-dusk">{section.title}</h3>
          <ul className="space-y-3 text-sm text-dusk/75">
            {section.points.map((point, idx) => (
              <li key={idx} className="leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
