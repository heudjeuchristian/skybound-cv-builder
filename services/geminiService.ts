
import { GoogleGenAI, Type } from "@google/genai";

export const optimizeExperience = async (role: string, points: string[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Rewrite these experience bullet points for a Cabin Crew application. Focus on:
    - Safety and emergency procedures
    - High-end customer service (VIP/Premium)
    - Cultural sensitivity and teamwork
    - Problem-solving under pressure
    - ATS keywords like 'Safety Protocol', 'In-flight service', 'Emergency response'.
    Current Role: ${role}
    Points: ${points.join('; ')}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          optimizedPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["optimizedPoints"]
      }
    }
  });
  
  try {
    const text = response.text;
    if (!text) return points;
    const data = JSON.parse(text);
    return data.optimizedPoints || points;
  } catch (e) {
    console.error("AI Parse Error:", e);
    return points;
  }
};

export const generateSummary = async (data: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a professional 3-sentence summary for a Cabin Crew CV. 
    Applicant: ${data.personalInfo.fullName}
    Skills: ${data.skills.map((s: any) => s.name).join(', ')}
    Experience summary: ${data.experiences.map((e: any) => e.role).join(', ')}
    Target: Major international airline (Emirates, Qatar, Delta).
    Tone: Professional, safety-oriented, and customer-focused.`
  });
  return response.text || "";
};
