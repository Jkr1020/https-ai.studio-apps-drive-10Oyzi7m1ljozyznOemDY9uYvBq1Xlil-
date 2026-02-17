
import { GoogleGenAI, Type } from "@google/genai";
import { CandidateResult } from "../types";

export const analyzeResume = async (
  resumeText: string,
  jobDescription: string,
  fileName: string
): Promise<CandidateResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Compare the following Resume Text with the Job Description provided.
    
    JOB DESCRIPTION:
    ${jobDescription}
    
    RESUME TEXT:
    ${resumeText}
    
    Return a valid JSON object matching the requested structure. Be objective and critical.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Full name of the candidate extracted from resume" },
          matchScore: { type: Type.NUMBER, description: "Match percentage (0-100) based on JD requirements" },
          skillsFound: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of key technical skills found in resume" 
          },
          missingSkills: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Required skills from JD that are missing in the resume" 
          },
          recommendation: { 
            type: Type.STRING, 
            description: "One of: Selected, Shortlisted, Rejected" 
          },
          justification: { type: Type.STRING, description: "A brief professional explanation for the score and recommendation" }
        },
        required: ["name", "matchScore", "skillsFound", "missingSkills", "recommendation", "justification"]
      }
    }
  });

  const analysis = JSON.parse(response.text || '{}');
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    fileName,
    extractedText: resumeText,
    ...analysis
  };
};
