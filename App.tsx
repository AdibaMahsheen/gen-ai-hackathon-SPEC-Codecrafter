
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import UserSection from './components/UserSection';
import PlanningPage from './pages/PlanningPage';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';
import { PlanningResult } from './types';

const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <UserSection />
      <section id="features" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-sm font-bold text-rose-500 uppercase tracking-widest mb-4">Core Intelligence</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-4 heading-font">Built for the next generation</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              icon="fa-calculator" 
              color="rose"
              title="Cost Estimation" 
              desc="Receive real-time budget predictions based on current market material prices."
            />
            <FeatureCard 
              icon="fa-clock" 
              color="amber"
              title="Speed Optimization" 
              desc="Our AI calculates critical paths to ensure project delivery within timelines."
            />
            <FeatureCard 
              icon="fa-shield-halved" 
              color="blue"
              title="Risk Analysis" 
              desc="Detect potential bottlenecks and site-specific risks before they happen."
            />
          </div>
        </div>
      </section>
    </main>
  );
};

const FeatureCard: React.FC<{icon: string, title: string, desc: string, color: string}> = ({ icon, title, desc, color }) => (
  <div className="p-10 rounded-[40px] border border-stone-50 bg-stone-50/30 hover:bg-white hover:shadow-2xl transition-all group border-b-4 border-b-transparent hover:border-b-rose-400">
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-lg ${
      color === 'rose' ? 'bg-rose-100 text-rose-500' : 
      color === 'amber' ? 'bg-amber-100 text-amber-500' : 'bg-blue-100 text-blue-500'
    }`}>
      <i className={`fas ${icon} text-2xl`}></i>
    </div>
    <h3 className="text-2xl font-extrabold text-slate-900 mb-4 heading-font">{title}</h3>
    <p className="text-slate-500 leading-relaxed font-medium">{desc}</p>
  </div>
);

const App: React.FC = () => {
  const [lastResult, setLastResult] = React.useState<PlanningResult | null>(null);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/plan" element={<PlanningPage onResult={setLastResult} />} />
            <Route path="/dashboard" element={<DashboardPage result={lastResult} />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
