
import React from "react";
import { Line } from "react-chartjs-2";

const DrawdownChart = ({ drawdown }) => {
  const data = {
    labels: drawdown.map(p => p.date),
    datasets: [
      {
        label: "Drawdown",
        data: drawdown.map(p => p.drawdown),
        borderColor: "rgba(244,67,54,0.9)",
        backgroundColor: "rgba(244,67,54,0.45)",
        borderWidth: 1,
        pointRadius: 0,
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: {
        grid: { display: false },
        ticks: {
          callback: v => `${v}%`,
        },
      },
    },
  };

  return (
    <div className="card drawdown-card">
      <div className="card-header">Drawdown</div>
      <div className="card-body">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default DrawdownChart;
