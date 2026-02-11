
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectInputs, PlanningResult } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateConstructionPlan = async (inputs: ProjectInputs): Promise<PlanningResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const prompt = `Act as a senior civil engineer and construction project manager. 
  Generate a detailed construction plan for a project named "${inputs.projectName}" which is a ${inputs.type} project with an area of ${inputs.areaSize} sq ft. 
  The target budget is $${inputs.budget} and the desired timeline is ${inputs.deadlineMonths} months.
  Location context: ${inputs.location || "General"}.
  Additional details: ${inputs.notes || "None"}.

  Provide realistic estimates for materials, a phase-by-phase timeline, and a risk assessment. 
  The response must include the projectName exactly as provided.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          projectName: { type: Type.STRING },
          estimatedTotalCost: { type: Type.NUMBER },
          confidenceScore: { type: Type.NUMBER, description: "0 to 1 indicating accuracy level" },
          summary: { type: Type.STRING },
          materials: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                quantity: { type: Type.STRING },
                estimatedCost: { type: Type.NUMBER }
              },
              required: ["name", "quantity", "estimatedCost"]
            }
          },
          timeline: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phase: { type: Type.STRING },
                durationWeeks: { type: Type.NUMBER },
                description: { type: Type.STRING }
              },
              required: ["phase", "durationWeeks", "description"]
            }
          },
          risks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                severity: { type: Type.STRING, enum: ["low", "medium", "high"] },
                mitigation: { type: Type.STRING }
              },
              required: ["title", "severity", "mitigation"]
            }
          }
        },
        required: ["projectName", "estimatedTotalCost", "confidenceScore", "summary", "materials", "timeline", "risks"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as PlanningResult;
};
