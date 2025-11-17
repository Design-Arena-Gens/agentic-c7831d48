import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { RadiationChart } from "./components/RadiationChart";
import { AlbedoTable } from "./components/AlbedoTable";
import { RegionalForcingGrid } from "./components/RegionalForcingGrid";
import { InsightColumns } from "./components/InsightColumns";
import { ReferenceList } from "./components/ReferenceList";

export default function Page() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />

      <Section title="How Clouds Form" eyebrow="Process Tracing">
        <p>
          Clouds originate when air parcels cool to their dew point, allowing water vapor to
          condense onto aerosol particles. In marine boundary layers, stratocumulus decks are
          sustained by cloud-top radiative cooling that drives turbulent mixing and entrainment.
          Over continents, deep convection is triggered when surface heating and moisture supply
          yield convective available potential energy (CAPE) that exceeds inhibition, producing
          towering cumulonimbus with ice-rich anvils in the upper troposphere.
        </p>
        <p>
          Aerosol concentration dictates droplet number, thereby modulating autoconversion to rain.
          High aerosol loads in polluted regions delay coalescence, increasing cloud optical depth
          and enhancing shortwave reflection (the Twomey effect). In contrast, pristine maritime
          environments exhibit fewer, larger droplets that rain out more quickly, reducing cloud
          lifetime and reflectivity.
        </p>
        <p>
          Vertical motion regimes further differentiate cloud radiative behavior. Stratiform clouds
          in subsidence zones remain low, optically thick, and radiatively cooling, whereas convective
          systems loft condensate high into the troposphere. The altitude differential determines
          whether the shortwave cooling or longwave warming component dominates the net cloud
          radiative effect (CRE).
        </p>
      </Section>

      <Section
        title="Seasonal Modulation of Solar Flux"
        eyebrow="Flux Diagnostics"
        className="flex flex-col gap-6"
      >
        <p>
          Satellite flux retrievals from CERES EBAF indicate that seasonal variability in top-of-atmosphere
          (TOA) incoming solar radiation is modest (±7 W m⁻²) compared with seasonal changes in reflected
          shortwave flux (±12 W m⁻²). The figure shows a stylized annual cycle: boreal summer cloud fields,
          especially subtropical stratocumulus, noticeably increase reflected energy, reducing the amount
          transmitted to the surface despite higher insolation.
        </p>
        <RadiationChart />
        <p className="text-sm text-dusk/60">
          Flux values represent globally averaged monthly means derived from CERES EBAF Ed4.2 and ERA5
          surface reanalysis (2003–2023). Reflected flux combines cloud and surface albedo contributions,
          with clouds responsible for roughly 75% of the total signal.
        </p>
      </Section>

      <Section
        title="Cloud Optical Properties & Shortwave Forcing"
        eyebrow="Satellite Benchmarks"
      >
        <p>
          Low, water-dominated clouds deliver the strongest cooling because they reflect efficiently
          while sitting beneath most greenhouse gases. Marine stratocumulus can reflect up to two-thirds
          of incident sunlight, removing over 180 W m⁻² from the downwelling shortwave budget locally.
          Cirrus clouds, composed of ice crystals, exhibit lower albedo but exert a compensating longwave
          warming influence by trapping terrestrial radiation.
        </p>
        <AlbedoTable />
        <p className="text-sm text-dusk/60">
          CERES and IPCC AR6 assessed ranges are combined to highlight characteristic mean values. The
          shortwave reduction column denotes the approximate local diminution of solar energy relative to
          clear-sky conditions.
        </p>
      </Section>

      <Section title="Regional Net Cloud Radiative Effect" eyebrow="Spatial Perspective">
        <p>
          Cloud forcing varies sharply by region. Over the Southern Ocean, persistent stratiform decks
          reflect nearly 100 W m⁻², bolstering the planet&apos;s albedo. Tropical convective regions display
          a stronger longwave greenhouse term, partially offsetting shortwave losses. Arid subtropical zones
          like the Sahara exhibit weak cloud forcing, leaving solar irradiance largely unimpeded.
        </p>
        <RegionalForcingGrid />
      </Section>

      <Section title="Synthesis & Feedbacks" eyebrow="Interpreting CRE">
        <InsightColumns />
        <p>
          The sign of net cloud feedback under climate change remains a key uncertainty. Observations and
          high-resolution modeling suggest modestly positive feedback (+0.2 ± 0.4 W m⁻² K⁻¹), driven by
          reductions in low-cloud cover within subsidence regions and high-cloud altitude increases. Policies
          targeting aerosol emissions must therefore consider inadvertent changes to cloud microphysics that
          could reduce planetary albedo and accelerate warming.
        </p>
      </Section>

      <Section title="Research Gaps & Priorities" eyebrow="Forward Look">
        <ul className="list-disc space-y-3 pl-6">
          <li>
            Deploy more boundary-layer cloud observatories (e.g., ARM Mobile Facilities) in the Southeast
            Pacific and Atlantic to constrain stratocumulus response to warming sea-surface temperatures.
          </li>
          <li>
            Integrate geostationary satellite retrievals with large-eddy simulations to resolve entrainment
            and drizzle processes that govern cloud lifetime feedbacks.
          </li>
          <li>
            Improve cirrus microphysical parameterizations in global climate models using in situ ice crystal
            spectra to better represent longwave cloud feedback.
          </li>
          <li>
            Quantify anthropogenic aerosol impacts via controlled shipping emission zones and high-resolution
            remote sensing of cloud droplet number concentration.
          </li>
        </ul>
      </Section>

      <Section title="References" eyebrow="Evidence Base" className="scroll-mt-24" id="references">
        <ReferenceList />
      </Section>
    </div>
  );
}
