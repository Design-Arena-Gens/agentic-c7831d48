import { forcingData } from "../data/cloudRadiation";

export function RegionalForcingGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {forcingData.map((record) => (
        <article
          key={record.region}
          className="rounded-2xl border border-ocean/15 bg-white/90 p-5 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-dusk">{record.region}</h3>
          <p className="mt-2 text-sm text-dusk/70">
            Net shortwave cloud radiative effect:{" "}
            <span className="font-semibold text-ocean-dark">
              {record.forcingWm2} W m⁻²
            </span>
          </p>
          <p className="mt-1 text-sm text-dusk/70">
            Mean cloud fraction:{` `}
            <span className="font-semibold">{Math.round(record.cloudFraction * 100)}%</span>
          </p>
          <p className="mt-3 text-xs text-dusk/50">Source: {record.reference}</p>
        </article>
      ))}
    </div>
  );
}
