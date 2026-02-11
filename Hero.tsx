
import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      {/* Pastel Background Blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-rose-50/50 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute top-1/2 left-0 -translate-x-1/4 w-[600px] h-[600px] bg-amber-50/60 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-50/50 rounded-full blur-[80px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold tracking-widest uppercase mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></span>
          Intelligent Site Planning
        </div>
        
        {/* Decreased font size for the heading as requested */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-8 heading-font leading-[1.2]">
          Plan <span className="text-rose-500">Better.</span> <br />
          Build <span className="text-amber-500">Faster.</span> <br />
          Deliver <span className="text-blue-500">Smarter.</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-lg text-slate-500 mb-12 leading-relaxed font-medium">
          The all-in-one planning intelligence for civil engineers and constructors. 
          Reduce overhead, eliminate delays, and optimize material efficiency with one click.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            to="/plan"
            className="w-full sm:w-auto px-10 py-5 bg-rose-500 text-white rounded-2xl font-extrabold text-lg hover:bg-rose-600 transition-all shadow-2xl shadow-rose-100 hover:scale-105 active:scale-95"
          >
            Create Your Project Plan
          </Link>
          <a
            href="#users"
            className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 border border-slate-200 rounded-2xl font-extrabold text-lg hover:bg-slate-50 transition-all hover:border-rose-200"
          >
            Explore Features
          </a>
        </div>
        
        <div className="mt-20 relative px-4">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAF9F6] to-[#FAF9F6] z-10 h-full pointer-events-none"></div>
          <img 
            src="https://images.unsplash.com/photo-1590483734724-383b9f449e32?auto=format&fit=crop&q=80&w=1200" 
            alt="Villa Construction" 
            className="rounded-[40px] shadow-3xl border-[12px] border-white mx-auto transition-all duration-1000 max-w-full hover:scale-[1.02] object-cover h-[500px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
