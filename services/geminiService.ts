
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, FormulaConversion } from "../types";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const analyzeExcelMigration = async (workbookDescription: string): Promise<AnalysisResult> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze this Excel workbook description for Power BI migration: ${workbookDescription}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          complexity: { type: Type.STRING, description: "Migration complexity: Low, Medium, or High" },
          recommendations: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of architectural recommendations" 
          },
          suggestedSchema: {
            type: Type.OBJECT,
            properties: {
              factTables: { type: Type.ARRAY, items: { type: Type.STRING } },
              dimensionTables: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["factTables", "dimensionTables"]
          },
          powerQuerySteps: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Suggested Power Query transformations"
          }
        },
        required: ["complexity", "recommendations", "suggestedSchema", "powerQuerySteps"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const convertFormula = async (excelFormula: string): Promise<FormulaConversion> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Convert this Excel formula to Power BI DAX: ${excelFormula}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          excel: { type: Type.STRING },
          dax: { type: Type.STRING },
          explanation: { type: Type.STRING }
        },
        required: ["excel", "dax", "explanation"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const chatWithAssistant = async (history: { role: 'user' | 'model', parts: { text: string }[] }[], message: string) => {
  const ai = getAIClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are an expert Power BI Consultant specializing in migrating Excel workbooks. Provide clear, technical, yet accessible advice on Power Query, DAX, Data Modeling (Star Schema), and Visualization best practices.",
    }
  });

  // Simple implementation using generateContent for history-like behavior
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      ...history.map(h => ({ role: h.role, parts: h.parts })),
      { role: 'user', parts: [{ text: message }] }
    ]
  });

  return response.text;
};
