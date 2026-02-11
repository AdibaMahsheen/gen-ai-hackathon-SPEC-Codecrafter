
import React from 'react';

const UserSection: React.FC = () => {
  return (
    <section id="users" className="py-32 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-rose-500 uppercase tracking-widest mb-4">Target Audience</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 heading-font">Who BuildWise AI is for</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-10 rounded-[40px] border border-rose-50 shadow-xl shadow-rose-50/20 card-hover transition-all">
            <div className="w-20 h-20 bg-rose-50 rounded-3xl flex items-center justify-center text-rose-500 mb-8">
              <i className="fas fa-drafting-compass text-4xl"></i>
            </div>
            <h4 className="text-2xl font-extrabold text-slate-900 mb-4 heading-font">Civil Engineers</h4>
            <p className="text-slate-500 leading-relaxed mb-8">
              Automate complex structural estimates and material requirements for modern villas and industrial zones.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-600 font-medium">
                <i className="fas fa-check-circle text-rose-400"></i>
                Precise material volume calculations
              </li>
              <li className="flex items-center gap-3 text-slate-600 font-medium">
                <i className="fas fa-check-circle text-rose-400"></i>
                Automated risk assessment reports
              </li>
            </ul>
          </div>
          
          <div className="bg-white p-10 rounded-[40px] border border-amber-50 shadow-xl shadow-amber-50/20 card-hover transition-all">
            <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-500 mb-8">
              <i className="fas fa-hammer text-4xl"></i>
            </div>
            <h4 className="text-2xl font-extrabold text-slate-900 mb-4 heading-font">Constructors</h4>
            <p className="text-slate-500 leading-relaxed mb-8">
              Keep your villa site running on schedule. Track timelines, budgets, and avoid costly manual errors.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-600 font-medium">
                <i className="fas fa-check-circle text-amber-400"></i>
                Timeline optimization for labor
              </li>
              <li className="flex items-center gap-3 text-slate-600 font-medium">
                <i className="fas fa-check-circle text-amber-400"></i>
                Budget overrun predictions
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserSection;
