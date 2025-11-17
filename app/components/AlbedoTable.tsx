import { albedoData } from "../data/cloudRadiation";

export function AlbedoTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-ocean/10 bg-white">
      <table className="min-w-full divide-y divide-ocean/15 text-left text-sm text-dusk/80">
        <thead className="bg-ocean/10 text-xs uppercase tracking-wider text-dusk">
          <tr>
            <th className="px-4 py-3">Cloud Type</th>
            <th className="px-4 py-3">Mean Albedo</th>
            <th className="px-4 py-3">
              Shortwave Reduction <span className="font-normal">(W m⁻²)</span>
            </th>
            <th className="px-4 py-3">Source</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ocean/10">
          {albedoData.map((record) => (
            <tr key={record.cloudType}>
              <td className="px-4 py-3 font-medium text-dusk">{record.cloudType}</td>
              <td className="px-4 py-3">{record.meanAlbedo.toFixed(2)}</td>
              <td className="px-4 py-3">{record.shortwaveReduction}</td>
              <td className="px-4 py-3 text-xs">{record.reference}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
