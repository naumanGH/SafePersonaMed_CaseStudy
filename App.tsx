import React, { useState } from 'react';
import { DATASET } from './constants';
import { MetricsOverviewChart, PredictionBreakdownChart } from './components/charts/PerformanceCharts';
import { SafetySeverityPie } from './components/charts/SafetyCharts';
import { InteractionNetwork } from './components/visualizations/InteractionNetwork';
import { AlertTriangle, Activity, CheckCircle2, XCircle, AlertCircle, FileText } from 'lucide-react';

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number>(DATASET[0].id);

  const selectedCase = DATASET.find(c => c.id === selectedId) || DATASET[0];

  const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start space-x-4 transition-transform hover:scale-[1.02]">
        <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
            <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <h4 className="text-2xl font-bold text-slate-800">{value}</h4>
            {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
        </div>
    </div>
  );

  // Calculate Averages
  const avgJaccard = (DATASET.reduce((acc, cur) => acc + cur.metrics.jaccard, 0) / DATASET.length).toFixed(2);
  const totalWarnings = DATASET.reduce((acc, cur) => acc + cur.safety.length, 0);

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Drug Interaction Analyzer</h1>
            <p className="text-slate-500 mt-1">Visualizing AI model performance on DDI prediction tasks.</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-slate-500 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Dataset Active: {DATASET.length} Cases Loaded</span>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
            title="Avg. Jaccard Index" 
            value={avgJaccard} 
            sub="Model Accuracy Measure" 
            icon={Activity} 
            color="text-blue-600 bg-blue-600" 
        />
        <StatCard 
            title="Total Safety Alerts" 
            value={totalWarnings} 
            sub="Across all cases" 
            icon={AlertTriangle} 
            color="text-amber-500 bg-amber-500" 
        />
        <StatCard 
            title="Avg Complexity" 
            value="0.82" 
            sub="High complexity dataset" 
            icon={FileText} 
            color="text-purple-600 bg-purple-600" 
        />
        <StatCard 
            title="Avg Vulnerability" 
            value="0.85" 
            sub="Patient risk factor" 
            icon={AlertCircle} 
            color="text-rose-500 bg-rose-500" 
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
            <PredictionBreakdownChart data={DATASET} onSelectId={setSelectedId} />
            <p className="text-center text-xs text-slate-400 mt-4 italic">Click a bar to view detailed network analysis below.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <SafetySeverityPie data={DATASET} />
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <MetricsOverviewChart data={DATASET} />
      </div>

      {/* Detail Section */}
      <section className="mt-12 pt-8 border-t border-slate-200">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 flex items-center">
                    Case {selectedCase.id} Details
                    <span className={`ml-4 text-xs px-2 py-1 rounded-full border ${
                        selectedCase.status.includes('Major') 
                        ? 'bg-rose-50 border-rose-200 text-rose-700' 
                        : 'bg-amber-50 border-amber-200 text-amber-700'
                    }`}>
                        {selectedCase.status}
                    </span>
                </h2>
                <p className="text-slate-500 text-sm mt-1">Interactive analysis of predicted drug interactions.</p>
            </div>
            <div className="flex space-x-2 mt-4 md:mt-0">
                {DATASET.map(d => (
                    <button
                        key={d.id}
                        onClick={() => setSelectedId(d.id)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${
                            selectedId === d.id 
                            ? 'bg-slate-800 text-white shadow-md scale-110' 
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                    >
                        {d.id}
                    </button>
                ))}
            </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Network Graph */}
            <div className="lg:col-span-2 space-y-4">
                <InteractionNetwork patient={selectedCase} />
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <p className="text-xs text-slate-500 uppercase font-semibold">Correct</p>
                        <p className="text-xl font-bold text-emerald-600">{selectedCase.lists.correct.length}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <p className="text-xs text-slate-500 uppercase font-semibold">Missed</p>
                        <p className="text-xl font-bold text-rose-500">{selectedCase.lists.missed.length}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <p className="text-xs text-slate-500 uppercase font-semibold">Extra</p>
                        <p className="text-xl font-bold text-amber-500">{selectedCase.lists.extra.length}</p>
                    </div>
                </div>
            </div>

            {/* Right: Lists & Alerts */}
            <div className="space-y-6">
                
                {/* Safety Alerts */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-semibold text-slate-700 mb-3 flex items-center">
                        <AlertTriangle className="w-4 h-4 mr-2 text-slate-400" />
                        Identified Interactions
                    </h3>
                    <div className="space-y-2">
                        {selectedCase.safety.length === 0 ? (
                            <p className="text-sm text-slate-400 italic">No interactions detected.</p>
                        ) : (
                            selectedCase.safety.map((s, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-md text-sm border border-slate-100">
                                    <div className="flex items-center space-x-2">
                                        <span className="font-mono font-medium text-slate-700">{s.drug_1}</span>
                                        <span className="text-slate-300">↔</span>
                                        <span className="font-mono font-medium text-slate-700">{s.drug_2}</span>
                                    </div>
                                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                                        s.severity === 'Major' ? 'bg-rose-100 text-rose-700' : 
                                        s.severity === 'Moderate' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'
                                    }`}>
                                        {s.severity}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Guidance Top */}
                 <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-semibold text-slate-700 mb-3 flex items-center">
                        <CheckCircle2 className="w-4 h-4 mr-2 text-slate-400" />
                        Guidance Top 5
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {selectedCase.pillars.guidance_top.map(drug => (
                            <span key={drug} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-mono font-medium border border-blue-100">
                                {drug}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
         </div>
      </section>
    </div>
  );
};

export default App;