
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProjectInputs, ProjectType, PlanningResult } from '../types';
import { generateConstructionPlan } from '../services/geminiService';

interface PlanningPageProps {
  onResult: (result: PlanningResult) => void;
}

const PlanningPage: React.FC<PlanningPageProps> = ({ onResult }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inputs, setInputs] = useState<ProjectInputs>({
    projectName: '',
    type: ProjectType.RESIDENTIAL,
    areaSize: 2500,
    budget: 250000,
    deadlineMonths: 12,
    location: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputs.projectName) {
      setError("Please provide a name for your villa or project.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const result = await generateConstructionPlan(inputs);
      onResult(result);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError('Failed to generate plan. Please try a more descriptive project or check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: name === 'areaSize' || name === 'budget' || name === 'deadlineMonths' ? Number(value) : value
    }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6 heading-font leading-tight">Name Your <span className="text-rose-500">Villa</span> & Define Your <span className="text-amber-500 underline decoration-amber-100">Project</span></h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">Input your core parameters and let BuildWise AI compute the engineering logic, costs, and materials.</p>
      </div>

      <div className="bg-white rounded-[40px] shadow-3xl shadow-rose-100/50 overflow-hidden border border-rose-50 flex flex-col md:flex-row">
          {/* Left Sidebar Info */}
          <div className="md:w-1/3 bg-rose-500 p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold mb-8 heading-font">Planning Logic</h3>
              <div className="space-y-10">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <i className="fas fa-signature text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Villa Branding</h4>
                    <p className="text-sm text-rose-50 leading-relaxed">Unique names help track specific architectural identities.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <i className="fas fa-ruler-combined text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Volumetric Scale</h4>
                    <p className="text-sm text-rose-50 leading-relaxed">Crucial for material wastage reduction and concrete pouring estimates.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <i className="fas fa-clock text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Time Criticality</h4>
                    <p className="text-sm text-rose-50 leading-relaxed">Calculates shift intensity and labor resource allocation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <form onSubmit={handleSubmit} className="md:w-2/3 p-12 space-y-8">
            {error && (
              <div className="p-5 bg-rose-50 text-rose-600 rounded-2xl flex gap-4 items-center border border-rose-100">
                <i className="fas fa-exclamation-triangle text-xl"></i>
                <span className="text-sm font-bold">{error}</span>
              </div>
            )}

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Villa / Project Name</label>
              <input
                type="text"
                name="projectName"
                value={inputs.projectName}
                onChange={handleInputChange}
                placeholder="e.g. Sapphire Heights Villa"
                required
                className="w-full p-4 rounded-2xl border border-rose-50 focus:ring-4 focus:ring-rose-50 focus:border-rose-400 transition-all outline-none bg-stone-50 font-bold text-slate-700 placeholder:font-normal"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Project Category</label>
                <div className="relative">
                   <select
                    name="type"
                    value={inputs.type}
                    onChange={handleInputChange}
                    className="w-full p-4 rounded-2xl border border-rose-50 focus:ring-4 focus:ring-rose-50 focus:border-rose-400 transition-all outline-none bg-stone-50 appearance-none font-bold text-slate-700"
                  >
                    {Object.values(ProjectType).map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Area (Sq Ft)</label>
                <input
                  type="number"
                  name="areaSize"
                  value={inputs.areaSize}
                  onChange={handleInputChange}
                  required
                  className="w-full p-4 rounded-2xl border border-rose-50 focus:ring-4 focus:ring-rose-50 focus:border-rose-400 transition-all outline-none bg-stone-50 font-bold text-slate-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Budget ($)</label>
                <input
                  type="number"
                  name="budget"
                  value={inputs.budget}
                  onChange={handleInputChange}
                  required
                  className="w-full p-4 rounded-2xl border border-rose-50 focus:ring-4 focus:ring-rose-50 focus:border-rose-400 transition-all outline-none bg-stone-50 font-bold text-slate-700"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Deadline (Months)</label>
                <input
                  type="number"
                  name="deadlineMonths"
                  value={inputs.deadlineMonths}
                  onChange={handleInputChange}
                  required
                  className="w-full p-4 rounded-2xl border border-rose-50 focus:ring-4 focus:ring-rose-50 focus:border-rose-400 transition-all outline-none bg-stone-50 font-bold text-slate-700"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-5 rounded-2xl font-extrabold text-white transition-all shadow-2xl flex items-center justify-center gap-4 text-lg ${
                loading ? 'bg-stone-300 cursor-not-allowed' : 'bg-rose-500 hover:bg-rose-600 shadow-rose-100 hover:scale-[1.01] active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner animate-spin"></i>
                  Building AI Insights...
                </>
              ) : (
                <>
                  <i className="fas fa-magic"></i>
                  Generate Plan
                </>
              )}
            </button>
          </form>
      </div>
    </div>
  );
};

export default PlanningPage;
