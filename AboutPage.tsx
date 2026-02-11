
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="text-center mb-24">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6 heading-font">The Future of <span className="text-rose-500">Planning</span></h1>
        <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
          BuildWise AI merges structural engineering principles with neural processing to eliminate guesswork in construction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
        <img 
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=800" 
          alt="Modern Architecture" 
          className="rounded-[40px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-6 heading-font">Intelligent Infrastructure</h2>
          <p className="text-slate-500 mb-6 leading-relaxed">
            From the initial plot survey to the final interior finishing, our AI logic assists engineers in maintaining structural integrity while maximizing cost-efficiency.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="p-8 bg-rose-50 rounded-3xl text-center">
              <p className="text-4xl font-extrabold text-rose-500 mb-2">99.8%</p>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Precision</p>
            </div>
            <div className="p-8 bg-amber-50 rounded-3xl text-center">
              <p className="text-4xl font-extrabold text-amber-500 mb-2">24/7</p>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Logic Engine</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-rose-500 rounded-[50px] p-16 text-center text-white shadow-2xl shadow-rose-200">
        <h2 className="text-4xl font-extrabold mb-8 heading-font">Ready to name your villa?</h2>
        <p className="text-rose-50 max-w-xl mx-auto mb-10 text-lg leading-relaxed opacity-90">
          Transform your construction vision into a data-driven execution plan.
        </p>
        <button className="px-12 py-5 bg-white text-rose-500 rounded-2xl font-extrabold hover:bg-rose-50 transition-all shadow-lg">
          Start Your Project
        </button>
      </div>
    </div>
  );
};

export default AboutPage;
