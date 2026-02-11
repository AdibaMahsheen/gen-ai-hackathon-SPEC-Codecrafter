
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-blue-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8">
              <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-100">
                <i className="fas fa-hard-hat text-white"></i>
              </div>
              <span className="text-2xl font-extrabold text-slate-900 heading-font">BuildWise</span>
            </Link>
            <p className="text-slate-500 mb-8 max-w-sm leading-relaxed font-medium">
              Revolutionizing the construction industry with ethical AI planning logic. Built for engineers, by people who value precision.
            </p>
            <div className="flex gap-4">
              <SocialLink icon="fa-x-twitter" />
              <SocialLink icon="fa-linkedin-in" />
              <SocialLink icon="fa-instagram" />
            </div>
          </div>
          <div>
            <h4 className="font-black text-slate-900 mb-8 uppercase tracking-[0.2em] text-xs">Solution</h4>
            <ul className="space-y-4 text-slate-500 font-bold text-sm">
              <li><Link to="/plan" className="hover:text-blue-600 transition-colors">Project Planning</Link></li>
              <li><Link to="/dashboard" className="hover:text-blue-600 transition-colors">Risk Assessment</Link></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Material Engine</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-slate-900 mb-8 uppercase tracking-[0.2em] text-xs">Platform</h4>
            <ul className="space-y-4 text-slate-500 font-bold text-sm">
              <li><Link to="/about" className="hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">API Docs</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">© 2024 BuildWise AI. Hackathon Edition.</p>
          <div className="flex gap-10 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-blue-600">Privacy</a>
            <a href="#" className="hover:text-blue-600">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{icon: string}> = ({ icon }) => (
  <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm hover:shadow-blue-200">
    <i className={`fab ${icon} text-lg`}></i>
  </a>
);

export default Footer;
