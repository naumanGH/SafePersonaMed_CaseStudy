import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { PatientCase } from '../../types';

interface SafetyChartsProps {
  data: PatientCase[];
}

export const SafetySeverityPie: React.FC<SafetyChartsProps> = ({ data }) => {
  const severityCounts: Record<string, number> = {
    Minor: 0,
    Moderate: 0,
    Major: 0,
  };

  data.forEach(item => {
    item.safety.forEach(s => {
      if (severityCounts[s.severity] !== undefined) {
        severityCounts[s.severity]++;
      } else {
        severityCounts[s.severity] = 1;
      }
    });
  });

  const chartData = Object.keys(severityCounts).map(key => ({
    name: key,
    value: severityCounts[key],
  })).filter(d => d.value > 0);

  const COLORS = {
    Minor: '#94a3b8',
    Moderate: '#f59e0b',
    Major: '#ef4444'
  };

  return (
    <div className="w-full h-80">
       <h3 className="text-lg font-semibold text-slate-700 mb-4">Total Interactions by Severity</h3>
       <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
          <Legend verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};