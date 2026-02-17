
import React, { useState, useCallback } from 'react';
import { CandidateResult, AppView, AnalysisState } from './types';
import { extractTextFromFile } from './utils/fileParsers';
import { analyzeResume } from './services/geminiService';

// Components
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ScreeningView from './components/ScreeningView';
import ResultsView from './components/ResultsView';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [jobDescription, setJobDescription] = useState<string>('');
  const [results, setResults] = useState<CandidateResult[]>([]);
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    isAnalyzing: false,
    progress: 0,
    currentFile: ''
  });

  const handleStartScreening = useCallback((jd: string) => {
    setJobDescription(jd);
    setView(AppView.SCREENING);
  }, []);

  const handleProcessResumes = async (files: File[]) => {
    setAnalysisState({ isAnalyzing: true, progress: 0, currentFile: '' });
    const newResults: CandidateResult[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setAnalysisState(prev => ({ 
        ...prev, 
        currentFile: file.name,
        progress: Math.round((i / files.length) * 100)
      }));

      try {
        const text = await extractTextFromFile(file);
        const analysis = await analyzeResume(text, jobDescription, file.name);
        newResults.push(analysis);
      } catch (error) {
        console.error(`Error processing ${file.name}:`, error);
        // Optionally add a failed result
      }
    }

    setResults(prev => [...newResults, ...prev]);
    setAnalysisState({ isAnalyzing: false, progress: 100, currentFile: '' });
    setView(AppView.RESULTS);
  };

  const handleReset = () => {
    setResults([]);
    setJobDescription('');
    setView(AppView.DASHBOARD);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onViewChange={setView} currentView={view} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {view === AppView.DASHBOARD && (
          <Dashboard onStart={handleStartScreening} />
        )}
        
        {view === AppView.SCREENING && (
          <ScreeningView 
            jobDescription={jobDescription}
            onProcess={handleProcessResumes}
            analysisState={analysisState}
          />
        )}
        
        {view === AppView.RESULTS && (
          <ResultsView 
            results={results} 
            onReset={handleReset}
            onBackToScreening={() => setView(AppView.SCREENING)}
          />
        )}
      </main>

      <footer className="bg-white border-t py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; 2024 SmartScreen AI. Built for modern recruiters.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
