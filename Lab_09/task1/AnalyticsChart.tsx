import React, { useMemo } from 'react';

interface AnalyticsChartProps {
  data: number[];
}

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ data }) => {
  console.log('Rendering AnalyticsChart');

  const heavyComputation = useMemo(() => {
    console.log('Performing heavy computation');
    let sum = 0;
    for (let i = 0; i < 10000000; i++) {
      sum += i;
    }
    return sum;
  }, []); // deps empty, so only once

  return (
    <div>
      <h2>Analytics Chart</h2>
      <p>Data: {data.join(', ')}</p>
      <p>Heavy Result: {heavyComputation}</p>
    </div>
  );
};

export default AnalyticsChart;