
import { GoogleGenAI } from "@google/genai";
import type { Activity } from '../types';

// IMPORTANT: This key is retrieved from environment variables on a server.
// Here, we are using a placeholder for a client-side only demo.
// In a real application, this logic MUST be on a server to protect the key.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateActivityDescription = async (title: string, type: string, points: string): Promise<string> => {
  if (!API_KEY) return "AI features are disabled. Please provide an API key.";
  
  const prompt = `Generate a professional, concise description for a student portfolio activity.
  - Activity Title: ${title}
  - Activity Type: ${type}
  - Key Points: ${points}
  
  Write a 2-3 sentence paragraph suitable for a formal portfolio. Focus on skills and achievements.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating activity description:", error);
    return "Error generating description. Please try again.";
  }
};


export const generatePortfolioSummary = async (activities: Activity[]): Promise<string> => {
  if (!API_KEY) return "AI features are disabled. Please provide an API key.";

  const verifiedActivities = activities.filter(a => a.status === 'verified').slice(0, 15); // Limit context
  if (verifiedActivities.length === 0) {
    return "No verified activities to summarize. Add and get some activities verified first!";
  }

  const activityList = verifiedActivities.map(a => `- ${a.title} (${a.type})`).join('\n');

  const prompt = `Based on the following list of a student's verified activities, write a compelling 3-4 sentence professional summary for their portfolio. Highlight key skills like leadership, technical ability, and community engagement as evidenced by the activities.
  
  Activities:
  ${activityList}
  
  Start with a strong opening sentence and conclude with their general capabilities.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating portfolio summary:", error);
    return "Error generating summary. Please try again.";
  }
};
