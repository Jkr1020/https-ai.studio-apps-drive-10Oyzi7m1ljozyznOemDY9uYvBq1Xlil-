
export interface Skill {
  name: string;
  category: string;
}

export interface CandidateResult {
  id: string;
  name: string;
  fileName: string;
  matchScore: number;
  skillsFound: string[];
  missingSkills: string[];
  recommendation: 'Selected' | 'Shortlisted' | 'Rejected';
  justification: string;
  extractedText: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SCREENING = 'SCREENING',
  RESULTS = 'RESULTS'
}

export interface AnalysisState {
  isAnalyzing: boolean;
  progress: number;
  currentFile: string;
}
