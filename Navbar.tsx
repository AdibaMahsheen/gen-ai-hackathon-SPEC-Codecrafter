
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Plan Project', path: '/plan' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-rose-400 p-2.5 rounded-xl group-hover:rotate-6 transition-all shadow-lg shadow-rose-100">
              <i className="fas fa-hard-hat text-white text-xl"></i>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-800 heading-font">
              Build<span className="text-rose-500">Wise</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors hover:text-rose-500 ${
                  location.pathname === link.path ? 'text-rose-500' : 'text-slate-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/plan"
              className="bg-rose-500 text-white px-7 py-3 rounded-2xl text-sm font-bold hover:bg-rose-600 transition-all shadow-xl shadow-rose-100 active:scale-95"
            >
              Start Planning
            </Link>
          </div>
          <button className="md:hidden text-slate-600 text-2xl">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
