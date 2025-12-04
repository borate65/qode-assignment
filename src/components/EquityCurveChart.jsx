// components/EquityCurveChart.jsx
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Legend, Tooltip);

// const EquityCurveChart = ({ equityCurve }) => {
//   const data = {
//     labels: equityCurve.map(p => p.date),
//     datasets: [
//       {
//         label: "Focused",
//         data: equityCurve.map(p => p.equity),
//         borderColor: "#26a69a",
//         backgroundColor: "rgba(38,166,154,0.1)",
//         borderWidth: 2,
//         pointRadius: 0,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: { legend: { display: false } },
//     scales: {
//       x: {
//         ticks: { maxTicksLimit: 8 },
//         grid: { display: false },
//       },
//       y: {
//         grid: { color: "#eceff1" },
//         title: { display: true, text: "Equity (start = 100)" },
//       },
//     },
//   };

//   return (
//     <div className="card">
//       <div className="card-header">Equity curve</div>
//       <div className="card-body">
//         <Line data={data} options={options} />
//       </div>
//     </div>
//   );
// };
// import React from "react";
// import { Line } from "react-chartjs-2";

const EquityCurveChart = ({ equityCurve }) => {
  const data = {
    labels: equityCurve.map(p => p.date),
    datasets: [
      {
        label: "Focused",
        data: equityCurve.map(p => p.equity),
        borderColor: "#26a69a",
        backgroundColor: "rgba(38,166,154,0.1)",
        borderWidth: 2,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        ticks: { maxTicksLimit: 8 },
        grid: { display: false },
      },
      y: {
        grid: { color: "#eceff1" },
        title: { display: true, text: "Equity (start = 100)" },
      },
    },
  };


  const liveSince = equityCurve.length ? equityCurve[0].date : "";
  const fromDefault = equityCurve.length ? equityCurve[0].date : "";
  const toDefault = equityCurve.length
    ? equityCurve[equityCurve.length - 1].date
    : "";

  return (
    <div className="card">
      <div className="card-header eq-header">
        <div className="eq-header-left">
          <div className="eq-title">Equity curve</div>
          <div className="eq-subtitle">
            Live since <span>{liveSince}</span>{" "}
            <button className="link-reset" type="button">
              Reset
            </button>
          </div>
        </div>
        <div className="eq-header-right">
          <div className="eq-input-group">
            <label>From date</label>
            <input
              type="date"
              defaultValue={fromDefault}
              className="eq-date-input"
            />
          </div>
          <div className="eq-input-group">
            <label>To date</label>
            <input
              type="date"
              defaultValue={toDefault}
              className="eq-date-input"
            />
          </div>
        </div>
      </div>

      <div className="card-body">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default EquityCurveChart;


