
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PlanningResult } from '../types';

interface DashboardPageProps {
  result: PlanningResult | null;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ result }) => {
  const navigate = useNavigate();

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="w-32 h-32 bg-rose-50 rounded-[40px] flex items-center justify-center mb-8">
          <i className="fas fa-vial text-5xl text-rose-200"></i>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-800 mb-4 heading-font">No Active Analysis</h2>
        <p className="text-slate-500 mb-10 max-w-sm font-medium">Please name your villa and provide project parameters to generate a report.</p>
        <button
          onClick={() => navigate('/plan')}
          className="bg-rose-500 text-white px-10 py-4 rounded-2xl font-extrabold hover:bg-rose-600 transition-all shadow-xl shadow-rose-100"
        >
          Start New Planning
        </button>
      </div>
    );
  }

  const materialChartData = result.materials.map(m => ({
    name: m.name,
    cost: m.estimatedCost
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
             AI Report: {result.projectName}
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2 heading-font">
            {result.projectName} <span className="text-rose-500">Analysis</span>
          </h1>
          <p className="text-slate-500 font-medium">Custom planning intelligence for your villa project.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-3 px-6 py-3.5 bg-white border border-stone-200 rounded-2xl text-slate-700 font-bold hover:bg-stone-50 transition-all"
          >
            <i className="fas fa-print"></i> Save PDF
          </button>
          <button 
            onClick={() => navigate('/plan')}
            className="flex items-center gap-3 px-6 py-3.5 bg-rose-500 text-white rounded-2xl font-bold hover:bg-rose-600 transition-all shadow-xl shadow-rose-100"
          >
            <i className="fas fa-plus"></i> New Villa
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <StatCard 
          icon="fa-dollar-sign" 
          label="Est. Cost" 
          value={`$${result.estimatedTotalCost.toLocaleString()}`} 
          sub="Direct Investment"
          color="rose"
        />
        <StatCard 
          icon="fa-clock" 
          label="Duration" 
          value={`${result.timeline.reduce((acc, t) => acc + t.durationWeeks, 0)} Weeks`} 
          sub="Project Lifecycle"
          color="amber"
        />
        <StatCard 
          icon="fa-star" 
          label="Confidence" 
          value={`${Math.round(result.confidenceScore * 100)}%`} 
          sub="AI Accuracy"
          color="blue"
        />
        <StatCard 
          icon="fa-exclamation-triangle" 
          label="Risks" 
          value={result.risks.length.toString()} 
          sub="Safety Alerts"
          color="stone"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-10 rounded-[40px] border border-stone-100 shadow-xl shadow-stone-100/50">
            <h3 className="text-xl font-extrabold text-slate-900 mb-10 heading-font">Resource Breakdown</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={materialChartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#fafafa" />
                  <XAxis dataKey="name" stroke="#cbd5e1" fontSize={11} fontWeight={600} tickLine={false} axisLine={false} />
                  <YAxis stroke="#cbd5e1" fontSize={11} fontWeight={600} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip 
                    cursor={{fill: '#fff7f7'}}
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)', padding: '20px' }}
                  />
                  <Bar dataKey="cost" fill="#f43f5e" radius={[12, 12, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[40px] border border-stone-100 shadow-xl shadow-stone-100/50">
            <h3 className="text-xl font-extrabold text-slate-900 mb-10 heading-font">Execution Schedule</h3>
            <div className="space-y-6">
              {result.timeline.map((phase, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{phase.phase} ({phase.durationWeeks}W)</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-slate-800 p-10 rounded-[40px] text-white shadow-2xl">
            <h3 className="text-xl font-extrabold mb-4 heading-font text-rose-300">Villa Summary</h3>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "{result.summary}"
            </p>
          </div>

          <div className="bg-rose-50/50 p-10 rounded-[40px] border border-rose-100">
            <h3 className="text-xl font-extrabold text-slate-900 mb-8 heading-font">Risk Management</h3>
            <div className="space-y-4">
              {result.risks.map((risk, idx) => (
                <div key={idx} className="p-5 rounded-3xl bg-white border border-rose-50 shadow-sm">
                  <h5 className="font-bold text-sm text-slate-900 mb-2">{risk.title}</h5>
                  <p className="text-xs text-slate-500 italic">Mitigation: {risk.mitigation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{icon: string, label: string, value: string, sub: string, color: string}> = ({ icon, label, value, sub, color }) => (
  <div className="bg-white p-8 rounded-[32px] border border-stone-50 shadow-xl shadow-stone-100/50 flex flex-col items-start card-hover transition-all">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
      color === 'rose' ? 'bg-rose-50 text-rose-500' :
      color === 'amber' ? 'bg-amber-50 text-amber-500' :
      color === 'blue' ? 'bg-blue-50 text-blue-500' : 'bg-stone-100 text-stone-500'
    }`}>
      <i className={`fas ${icon} text-2xl`}></i>
    </div>
    <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-2">{label}</p>
    <p className="text-2xl font-black text-slate-900 mb-1 heading-font">{value}</p>
    <p className="text-[11px] font-bold text-stone-400">{sub}</p>
  </div>
);

export default DashboardPage;
