'use dom';

import {
  Bar,
  BarChart,
  CartesianGrid,
  MouseHandlerDataParam,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';
import {formatChartValue} from '@/utils';

const DATA = [
  {label: 'Jan', avg: 7240},
  {label: 'Feb', avg: 6890},
  {label: 'Mar', avg: 8150},
  {label: 'Apr', avg: 9020},
  {label: 'May', avg: 9580},
  {label: 'Jun', avg: 10200},
  {label: 'Jul', avg: 11100},
  {label: 'Aug', avg: 10800},
  {label: 'Sep', avg: 9300},
  {label: 'Oct', avg: 8600},
  {label: 'Nov', avg: 7900},
  {label: 'Dec', avg: 7500},
];

export default function GraphChart() {
  const handleClick = (nextState: MouseHandlerDataParam) => {
    const idx = nextState.activeTooltipIndex;
    const numIdx = typeof idx === 'string' ? parseInt(idx, 10) : idx;

    if (typeof numIdx === 'number' && !isNaN(numIdx)) {
      const {label, avg} = DATA[numIdx];
      alert(`${label}: ${avg.toLocaleString()} avg steps/day`);
    }
  };

  return (
    <div style={{width: '100%'}}>
      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart
          data={DATA}
          onClick={handleClick}
          barCategoryGap="30%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tick={{fill: '#94a3b8', fontSize: 12}}
            axisLine={{stroke: '#334155'}}
            tickLine={false}
          />
          <YAxis
            tick={{fill: '#94a3b8', fontSize: 12}}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatChartValue}
          />
          <Bar
            dataKey="avg"
            radius={[6, 6, 0, 0]}
            fill="#6366f1"
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
