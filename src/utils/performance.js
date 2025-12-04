
export function buildEquityCurve(navSeries) {
  
  if (!navSeries.length) return [];
  const startNav = navSeries[0].nav;
  return navSeries.map(p => ({
    date: p.date,
    equity: (p.nav / startNav) * 100, 
  }));
}

export function buildDrawdown(equityCurve) {
  let peak = -Infinity;
  return equityCurve.map(p => {
    if (p.equity > peak) peak = p.equity;
    const dd = ((p.equity - peak) / peak) * 100;
    return { date: p.date, drawdown: dd };
  });
}


export function computeMonthlyReturns(navSeries) {
 
  const byMonth = {};
  navSeries.forEach(p => {
    const d = new Date(p.date);
    const y = d.getFullYear();
    const m = d.getMonth(); // 0‑11
    const key = `${y}-${m}`;
    if (!byMonth[key]) byMonth[key] = { year: y, month: m, first: p.nav, last: p.nav };
    else byMonth[key].last = p.nav;
  });

  const rows = Object.values(byMonth).map(rec => {
    const ret = (rec.last / rec.first - 1) * 100;
    return { year: rec.year, month: rec.month, returnPct: ret };
  });

  
  const result = {};
  rows.forEach(r => {
    if (!result[r.year]) result[r.year] = Array(12).fill(null);
    result[r.year][r.month] = r.returnPct;
  });
  return result;
}

export function computeTrailing(navSeries) {
  const dates = navSeries.map(p => new Date(p.date));
  const last = navSeries[navSeries.length - 1];
  const endDate = new Date(last.date);
  function findNavOnOrBefore(target) {
    for (let i = navSeries.length - 1; i >= 0; i--) {
      if (new Date(navSeries[i].date) <= target) return navSeries[i].nav;
    }
    return navSeries[0].nav;
  }
  function totalReturn(fromNav, toNav) {
    return (toNav / fromNav - 1) * 100;
  }

  const ytdStart = new Date(endDate.getFullYear(), 0, 1);
  const oneM = new Date(endDate); oneM.setMonth(oneM.getMonth() - 1);
  const threeM = new Date(endDate); threeM.setMonth(threeM.getMonth() - 3);
  const sixM = new Date(endDate); sixM.setMonth(sixM.getMonth() - 6);
  const oneY = new Date(endDate); oneY.setFullYear(oneY.getFullYear() - 1);
  const threeY = new Date(endDate); threeY.setFullYear(threeY.getFullYear() - 3);
  const startNav = navSeries[0].nav;

  const metrics = {
    YTD: totalReturn(findNavOnOrBefore(ytdStart), last.nav),
    '1M': totalReturn(findNavOnOrBefore(oneM), last.nav),
    '3M': totalReturn(findNavOnOrBefore(threeM), last.nav),
    '6M': totalReturn(findNavOnOrBefore(sixM), last.nav),
    '1Y': totalReturn(findNavOnOrBefore(oneY), last.nav),
    '3Y (ann.)': totalReturn(findNavOnOrBefore(threeY), last.nav) / 3,
    'SI (ann.)': totalReturn(startNav, last.nav) / ((endDate - dates[0]) / (365 * 24 * 3600 * 1000)),
  };

  return metrics;
}
