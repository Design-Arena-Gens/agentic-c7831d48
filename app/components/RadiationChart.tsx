"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";
import { temporalFluxData } from "../data/cloudRadiation";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export function RadiationChart() {
  const labels = temporalFluxData.map((item) => item.month);
  const data = {
    labels,
    datasets: [
      {
        label: "Incoming (TOA)",
        data: temporalFluxData.map((item) => item.incoming),
        borderColor: "#327AB7",
        backgroundColor: "rgba(50, 122, 183, 0.15)",
        tension: 0.35,
        fill: "origin",
        pointRadius: 3
      },
      {
        label: "Transmitted to Surface",
        data: temporalFluxData.map((item) => item.transmitted),
        borderColor: "#302B4F",
        backgroundColor: "rgba(48, 43, 79, 0.15)",
        tension: 0.35,
        fill: false,
        pointRadius: 3
      },
      {
        label: "Reflected by Clouds",
        data: temporalFluxData.map((item) => item.reflected),
        borderColor: "#F9A826",
        backgroundColor: "rgba(249, 168, 38, 0.15)",
        tension: 0.35,
        fill: false,
        pointRadius: 3
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          font: { family: "Inter, system-ui, sans-serif" }
        }
      },
      tooltip: {
        mode: "index" as const,
        intersect: false
      }
    },
    scales: {
      y: {
        title: {
          display: true,
          text: "Radiative Flux (W m⁻²)",
          color: "#302B4F"
        },
        grid: {
          color: "rgba(48, 43, 79, 0.08)"
        }
      },
      x: {
        grid: {
          color: "rgba(48, 43, 79, 0.05)"
        }
      }
    }
  };

  return (
    <div className="h-[320px] w-full">
      <Line options={options} data={data} />
    </div>
  );
}
