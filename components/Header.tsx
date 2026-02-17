
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  onViewChange: (view: AppView) => void;
  currentView: AppView;
}

const Header: React.FC<HeaderProps> = ({ onViewChange, currentView }) => {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onViewChange(AppView.DASHBOARD)}
        >
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">SmartScreen <span className="text-indigo-600">AI</span></span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onViewChange(AppView.DASHBOARD)}
            className={`text-sm font-medium transition-colors ${currentView === AppView.DASHBOARD ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => onViewChange(AppView.RESULTS)}
            className={`text-sm font-medium transition-colors ${currentView === AppView.RESULTS ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            All Results
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-semibold text-slate-900 leading-none">Admin User</p>
            <p className="text-[10px] text-slate-500">Recruitment Pro</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center">
            <span className="text-xs font-bold text-slate-600">AD</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
