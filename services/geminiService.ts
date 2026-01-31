
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIRecommendation = async (sensorData: any, treeInfo: any) => {
  const prompt = `
    Act as an Expert Arborist and IoT Data Analyst.
    Tree Species: ${treeInfo.species}
    Current Data:
    - Soil Moisture: ${sensorData.soilMoisture}%
    - Soil Temp: ${sensorData.soilTemp}°C
    - Tilt Angle: ${sensorData.tiltAngle}°
    - Bird Activity: ${sensorData.birdCount} detected today.

    Analyze these parameters and provide a structured JSON recommendation for campus maintenance.
    Consider thresholds: Moisture < 30% needs watering. Tilt > 15° is dangerous. 
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            action: { type: Type.STRING },
            reason: { type: Type.STRING },
            urgency: { type: Type.STRING, enum: ['Immediate', 'Scheduled', 'Monitoring'] },
            ecologicalInsight: { type: Type.STRING }
          },
          required: ['action', 'reason', 'urgency', 'ecologicalInsight']
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Error:", error);
    return null;
  }
};
