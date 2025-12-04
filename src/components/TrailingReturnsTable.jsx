
import React from "react";

const columns = [
  "YTD",
  "1D",
  "1W",
  "1M",
  "3M",
  "6M",
  "1Y",
  "3Y",
  "SI",
  "DD",
  "MaxDD",
];

const fmt = (v) => (v == null ? "-" : `${v.toFixed(1)}%`);

const TrailingReturnsTable = ({ focusedMetrics, niftyMetrics }) => {
  return (
    <div className="card">
      <div className="card-header">Trailing Returns</div>
      <div className="card-body">
        <table className="returns-table">
          <thead>
            <tr>
              <th>Name</th>
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Focused</td>
              <td>{fmt(focusedMetrics.YTD)}</td>
              <td>-</td>
              <td>-</td>
              <td>{fmt(focusedMetrics["1M"])}</td>
              <td>{fmt(focusedMetrics["3M"])}</td>
              <td>{fmt(focusedMetrics["6M"])}</td>
              <td>{fmt(focusedMetrics["1Y"])}</td>
              <td>{fmt(focusedMetrics["3Y"])}</td>
              <td>{fmt(focusedMetrics["SI"])}</td>
              <td>-</td>
              <td>-</td>
            </tr>

            <tr>
              <td>NIFTY50</td>
              <td>{fmt(niftyMetrics.YTD)}</td>
              <td>-</td>
              <td>-</td>
              <td>{fmt(niftyMetrics["1M"])}</td>
              <td>{fmt(niftyMetrics["3M"])}</td>
              <td>{fmt(niftyMetrics["6M"])}</td>
              <td>{fmt(niftyMetrics["1Y"])}</td>
              <td>{fmt(niftyMetrics["3Y"])}</td>
              <td>{fmt(niftyMetrics["SI"])}</td>
              <td>-</td>
              <td>-</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrailingReturnsTable;
