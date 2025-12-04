
import React, { useMemo } from "react";
import navData from "../data/navData.json";
import {
  buildEquityCurve,
  buildDrawdown,
  computeMonthlyReturns,
  computeTrailing,
} from "../utils/performance";
import EquityCurveChart from "../components/EquityCurveChart";
import DrawdownChart from "../components/DrawdownChart";
import TrailingReturnsTable from "../components/TrailingReturnsTable";
import MonthlyReturnsGrid from "../components/MonthlyReturnsGrid";

const Portfolio = () => {
  const {
    equityCurve,
    drawdown,
    monthly,
    focusedTrailing,
    niftyTrailing,
  } = useMemo(() => {
    const series = [...navData].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    const eq = buildEquityCurve(series);
    const dd = buildDrawdown(eq);
    const m = computeMonthlyReturns(series);

  
    const focused = computeTrailing(series);

    const nifty = {
      YTD: 3.1,
      "1M": 1.4,
      "3M": 4.4,
      "6M": 16.2,
      "1Y": 26.2,
      "3Y": 16.0,
      SI: 14.5,
    };

    return {
      equityCurve: eq,
      drawdown: dd,
      monthly: m,
      focusedTrailing: focused,
      niftyTrailing: nifty,
    };
  }, []);

  return (
    <div className="content">
      <h1 className="page-title">Portfolios</h1>

      <TrailingReturnsTable
        focusedMetrics={focusedTrailing}
        niftyMetrics={niftyTrailing}
      />

      <div className="grid-two top-gap">
        <EquityCurveChart equityCurve={equityCurve} />
        <DrawdownChart drawdown={drawdown} />
      </div>

      <MonthlyReturnsGrid monthly={monthly} />
    </div>
  );
};

export default Portfolio;
