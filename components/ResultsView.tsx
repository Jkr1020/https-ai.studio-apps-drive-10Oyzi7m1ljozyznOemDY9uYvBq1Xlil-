
import React, { useState } from 'react';
import { CandidateResult } from '../types';

interface ResultsViewProps {
  results: CandidateResult[];
  onReset: () => void;
  onBackToScreening: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ results, onReset, onBackToScreening }) => {
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateResult | null>(results[0] || null);
  const [filter, setFilter] = useState<'all' | 'Selected' | 'Shortlisted' | 'Rejected'>('all');

  const filteredResults = results.filter(r => filter === 'all' || r.recommendation === filter);
  const sortedResults = [...filteredResults].sort((a, b) => b.matchScore - a.matchScore);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  const getRecommendationBadge = (rec: string) => {
    switch (rec) {
      case 'Selected': return 'bg-green-100 text-green-700 border-green-200';
      case 'Shortlisted': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'Rejected': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const exportToCSV = () => {
    const headers = ['Name', 'File Name', 'Score (%)', 'Recommendation', 'Skills Found', 'Missing Skills'];
    const rows = results.map(r => [
      r.name,
      r.fileName,
      r.matchScore,
      r.recommendation,
      r.skillsFound.join('; '),
      r.missingSkills.join('; ')
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Screening_Report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Screening Report</h2>
          <p className="text-slate-500">Analysis complete for {results.length} candidates.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={onBackToScreening}
            className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium transition-colors"
          >
            Add More
          </button>
          <button 
            onClick={exportToCSV}
            className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export CSV
          </button>
          <button 
            onClick={onReset}
            className="px-4 py-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 font-medium transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Candidate List */}
        <div className="lg:w-1/3 space-y-4">
          <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg">
            {['all', 'Selected', 'Shortlisted', 'Rejected'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${filter === f ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            {sortedResults.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-dashed border-slate-200 text-slate-400 text-sm">
                No candidates match this filter.
              </div>
            ) : sortedResults.map((candidate) => (
              <div 
                key={candidate.id}
                onClick={() => setSelectedCandidate(candidate)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${selectedCandidate?.id === candidate.id ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-500/10' : 'bg-white border-slate-200 hover:border-indigo-200'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-slate-900 truncate pr-2">{candidate.name || 'Unknown'}</h4>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${getScoreColor(candidate.matchScore)}`}>
                    {candidate.matchScore}%
                  </span>
                </div>
                <div className="flex justify-between items-center text-[10px] uppercase tracking-wider font-bold">
                  <span className="text-slate-400">{candidate.fileName}</span>
                  <span className={getRecommendationBadge(candidate.recommendation).split(' ').slice(1).join(' ')}>
                    {candidate.recommendation}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Details View */}
        <div className="lg:w-2/3">
          {selectedCandidate ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-fadeIn">
              <div className="p-8 border-b bg-slate-50/50">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-900">{selectedCandidate.name}</h3>
                    <p className="text-slate-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      {selectedCandidate.fileName}
                    </p>
                  </div>
                  <div className="text-center md:text-right">
                    <div className={`inline-block px-6 py-3 rounded-2xl border mb-2 ${getRecommendationBadge(selectedCandidate.recommendation)}`}>
                      <p className="text-[10px] uppercase tracking-widest font-black opacity-60">Status</p>
                      <p className="text-lg font-bold">{selectedCandidate.recommendation}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Detected Skills</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidate.skillsFound.length > 0 ? selectedCandidate.skillsFound.map((s, i) => (
                        <span key={i} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-lg border border-indigo-100">
                          {s}
                        </span>
                      )) : <span className="text-slate-400 italic text-sm">No specific skills detected</span>}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Missing Requirements</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidate.missingSkills.length > 0 ? selectedCandidate.missingSkills.map((s, i) => (
                        <span key={i} className="px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-semibold rounded-lg border border-rose-100">
                          {s}
                        </span>
                      )) : <span className="text-green-600 font-medium text-sm">Full match with requirements!</span>}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">AI Justification</h5>
                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    "{selectedCandidate.justification}"
                  </p>
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold text-slate-900">Final Compatibility Score</span>
                      <span className={`text-xl font-black ${getScoreColor(selectedCandidate.matchScore).split(' ')[0]}`}>
                        {selectedCandidate.matchScore}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${selectedCandidate.matchScore >= 80 ? 'bg-green-500' : selectedCandidate.matchScore >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${selectedCandidate.matchScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-8 bg-slate-900 text-slate-400">
                <details className="cursor-pointer">
                  <summary className="text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">Extracted Resume Content</summary>
                  <div className="mt-4 p-4 bg-slate-800 rounded-lg text-[10px] font-mono whitespace-pre-wrap max-h-[200px] overflow-y-auto">
                    {selectedCandidate.extractedText}
                  </div>
                </details>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-20 text-center shadow-sm h-full flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Select a candidate to view details</h3>
              <p className="text-slate-500 text-sm">Review full analysis, skill gaps, and AI feedback.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
