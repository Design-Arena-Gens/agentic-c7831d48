import Link from "next/link";

export function Hero() {
  return (
    <section className="rounded-3xl bg-white/80 p-10 shadow-lg backdrop-blur-sm ring-1 ring-ocean/10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex-1">
          <p className="text-sm uppercase tracking-[0.2em] text-ocean-dark">
            Atmospheric Energy Budget
          </p>
          <h1 className="mt-4 text-4xl font-bold text-dusk sm:text-5xl lg:text-6xl">
            Cloud Formation & Solar Radiation:
            <span className="block text-ocean-dark">
              Quantifying Earth&apos;s Radiative Gatekeepers
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-dusk/80">
            This brief synthesizes peer-reviewed literature, satellite retrievals,
            and reanalysis data to explain how clouds form, evolve, and modulate
            the solar energy reaching the surface. It highlights dominant processes,
            radiative forcings, and actionable research directions in a warming climate.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <div className="rounded-full bg-ocean text-white px-5 py-2 shadow-md">
              Global CRE ≈ -19 W m⁻²
            </div>
            <div className="rounded-full bg-dusk text-white px-5 py-2 shadow-md">
              CERES 2003–2023 archive
            </div>
            <Link
              href="#references"
              className="rounded-full border border-dusk/30 px-5 py-2 font-medium text-dusk hover:border-dusk hover:text-dusk"
            >
              View sources
            </Link>
          </div>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-ocean/20 bg-gradient-to-br from-ocean/10 to-white p-6">
          <h2 className="text-base font-semibold text-dusk">
            Key Radiative Balances
          </h2>
          <ul className="space-y-3 text-sm text-dusk/80">
            <li>
              <strong className="text-dusk">Shortwave Cloud Forcing:</strong>{" "}
              −47 W m⁻² (global mean)
            </li>
            <li>
              <strong className="text-dusk">Stratocumulus Albedo:</strong> 0.6–0.7
            </li>
            <li>
              <strong className="text-dusk">Cirrus Net Effect:</strong> +5 to +10 W
              m⁻² regionally
            </li>
            <li>
              <strong className="text-dusk">Cloud Fraction Trend:</strong> Stable
              globally, rising over Southern Ocean
            </li>
          </ul>
          <p className="text-xs text-dusk/60">
            Values derived from CERES EBAF Ed4.2, IPCC AR6 assessments, and ERA5
            surface flux diagnostics.
          </p>
        </div>
      </div>
    </section>
  );
}
