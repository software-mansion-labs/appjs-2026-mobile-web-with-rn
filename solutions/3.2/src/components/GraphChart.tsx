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
import {StepsPerMonth} from '@/libs/data/dataRepository';

type Props = {
  data: StepsPerMonth[];
};

export default function GraphChart({data}: Props) {
  const handleClick = (nextState: MouseHandlerDataParam) => {
    const idx = nextState.activeTooltipIndex;
    const numIdx = typeof idx === 'string' ? parseInt(idx, 10) : idx;

    if (typeof numIdx === 'number' && !isNaN(numIdx)) {
      const {label, avg} = data[numIdx];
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
          data={data}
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
