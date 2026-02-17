
import React, { useState, useRef } from 'react';
import { AnalysisState } from '../types';

interface ScreeningViewProps {
  jobDescription: string;
  onProcess: (files: File[]) => void;
  analysisState: AnalysisState;
}

const ScreeningView: React.FC<ScreeningViewProps> = ({ jobDescription, onProcess, analysisState }) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const startAnalysis = () => {
    if (selectedFiles.length > 0) {
      onProcess(selectedFiles);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => window.history.back()}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-slate-900">Step 2: Upload Resumes</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-slate-100 rounded-xl p-5 h-fit border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-3 text-sm uppercase tracking-wider">Job Context</h3>
            <div className="bg-white rounded-lg p-4 border border-slate-200 text-sm text-slate-600 max-h-[300px] overflow-y-auto">
              {jobDescription}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {!analysisState.isAnalyzing ? (
            <div className="space-y-6">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 bg-white rounded-2xl p-12 text-center hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer group"
              >
                <input 
                  type="file" 
                  multiple 
                  accept=".pdf,.docx,.txt"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Click to Upload Resumes</h3>
                <p className="text-slate-500 text-sm">PDF, DOCX, or TXT (Max 20 files recommended)</p>
              </div>

              {selectedFiles.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
                    <span className="font-semibold text-slate-700">{selectedFiles.length} files selected</span>
                    <button 
                      onClick={() => setSelectedFiles([])}
                      className="text-xs text-rose-600 font-medium hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="divide-y max-h-[400px] overflow-y-auto">
                    {selectedFiles.map((file, idx) => (
                      <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 group">
                        <div className="flex items-center gap-3">
                          <div className="bg-slate-100 p-2 rounded">
                            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900 truncate max-w-[200px]">{file.name}</p>
                            <p className="text-[10px] text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeFile(idx)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-rose-50 text-rose-500 rounded transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-slate-50 border-t">
                    <button
                      onClick={startAnalysis}
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all"
                    >
                      Analyze All Resumes
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                <div 
                  className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"
                  style={{ animationDuration: '1.5s' }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center font-bold text-indigo-600">
                  {analysisState.progress}%
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Analyzing Resumes</h3>
              <p className="text-slate-500 mb-6">Currently processing: <span className="text-indigo-600 font-medium">{analysisState.currentFile}</span></p>
              
              <div className="w-full bg-slate-100 rounded-full h-2 mb-2 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full transition-all duration-500"
                  style={{ width: `${analysisState.progress}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">SmartScreen AI Engine v3.0</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScreeningView;
