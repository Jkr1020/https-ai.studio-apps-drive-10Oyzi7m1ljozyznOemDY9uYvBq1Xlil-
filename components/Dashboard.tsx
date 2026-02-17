
import React, { useState } from 'react';

interface DashboardProps {
  onStart: (jd: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onStart }) => {
  const [jd, setJd] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (jd.trim().length > 50) {
      onStart(jd);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Screen Better. Hire Faster.</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Automate your resume screening process with AI. Simply paste your job description and upload resumes to get instant, data-driven insights.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Job Description (JD)
            </label>
            <textarea
              required
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste the full job description here (responsibilities, requirements, skills...)"
              className="w-full h-64 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-slate-800"
            />
            <div className="flex justify-between mt-2">
              <span className={`text-xs ${jd.length < 50 ? 'text-amber-600' : 'text-slate-400'}`}>
                {jd.length < 50 ? 'Please enter at least 50 characters' : `${jd.length} characters`}
              </span>
              <span className="text-xs text-slate-400">AI analysis works best with detailed descriptions</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={jd.trim().length < 50}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
          >
            Start Screening Resumes
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-900 mb-1">Instant Analysis</h3>
          <p className="text-sm text-slate-500">Processing happens in seconds using advanced LLMs.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-900 mb-1">Skill Detection</h3>
          <p className="text-sm text-slate-500">Automatically identifies hard and soft skills in any format.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-900 mb-1">Match Scoring</h3>
          <p className="text-sm text-slate-500">Unbiased percentage matching based on JD relevance.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
