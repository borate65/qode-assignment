
import React from "react";

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const MonthlyReturnsGrid = ({ monthly }) => {
  const years = Object.keys(monthly).sort((a,b) => b - a);
  return (
    <div className="card">
      <div className="card-header">Month-on-Month Returns</div>
      <div className="card-body">
        <table className="monthly-table">
          <thead>
            <tr>
              <th>Year</th>
              {months.map(m => <th key={m}>{m}</th>)}
            </tr>
          </thead>
          <tbody>
            {years.map(y => (
              <tr key={y}>
                <td className="year-cell">{y}</td>
                {months.map((m, idx) => {
                  const val = monthly[y][idx];
                  const cls = val == null ? "" : val >= 0 ? "pos" : "neg";
                  return (
                    <td key={idx} className={cls}>
                      {val == null ? "" : `${val.toFixed(1)}%`}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonthlyReturnsGrid;
