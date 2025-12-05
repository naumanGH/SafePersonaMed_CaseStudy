import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area
} from 'recharts';
import { PatientCase } from '../../types';

interface PerformanceChartsProps {
  data: PatientCase[];
  onSelectId: (id: number) => void;
}

export const PredictionBreakdownChart: React.FC<PerformanceChartsProps> = ({ data, onSelectId }) => {
  const chartData = data.map(item => ({
    id: `Case ${item.id}`,
    rawId: item.id,
    Correct: item.lists.correct.length,
    Missed: item.lists.missed.length,
    Extra: item.lists.extra.length,
  }));

  return (
    <div className="w-full h-80">
        <h3 className="text-lg font-semibold text-slate-700 mb-4">Prediction Accuracy Breakdown</h3>
        <ResponsiveContainer width="100%" height="100%">
        <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            onClick={(state) => {
                if (state && state.activePayload && state.activePayload.length > 0) {
                    onSelectId(state.activePayload[0].payload.rawId);
                }
            }}
            className="cursor-pointer"
        >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="id" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
            <YAxis tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{fill: '#f1f5f9'}}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="Correct" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} />
            <Bar dataKey="Missed" stackId="a" fill="#f43f5e" />
            <Bar dataKey="Extra" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
        </BarChart>
        </ResponsiveContainer>
    </div>
  );
};

export const MetricsOverviewChart: React.FC<{ data: PatientCase[] }> = ({ data }) => {
    const chartData = data.map(item => ({
        id: `Case ${item.id}`,
        Jaccard: item.metrics.jaccard,
        Complexity: item.metrics.complexity,
        Vulnerability: item.pillars.vulnerability
    }));

    return (
        <div className="w-full h-80">
            <h3 className="text-lg font-semibold text-slate-700 mb-4">Metrics Comparison</h3>
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                    data={chartData}
                    margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="id" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 1]} tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                         contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Area type="monotone" dataKey="Vulnerability" fill="#e0e7ff" stroke="#6366f1" fillOpacity={0.3} />
                    <Bar dataKey="Jaccard" barSize={20} fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="Complexity" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4}} />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};
