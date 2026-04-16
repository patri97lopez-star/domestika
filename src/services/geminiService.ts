/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { MatrixRow, TradeOff } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface AutomationResult {
  criteria: MatrixRow[];
  tradeOffs: TradeOff[];
  pitch: string;
  welcomeEmail: string;
}

export async function automateDecision(context: string): Promise<AutomationResult> {
  const prompt = `Analiza el siguiente encargo de negocio para Domestika y genera:
  1. Una matriz de decisión entre Make y n8n.
  2. 3 trade-offs estratégicos.
  3. Un argumentario de defensa.
  4. Un email de bienvenida personalizado para los nuevos leads de Domestika.
  
  Encargo: ${context}
  
  Debes devolver un objeto JSON con la siguiente estructura:
  {
    "criteria": [
      { "id": "1", "name": "...", "description": "...", "weight": 1-10, "make": 1-5, "n8n": 1-5 },
      ... (genera 5 criterios relevantes)
    ],
    "tradeOffs": [
      { "id": "t1", "sacrifice": "...", "gain": "..." },
      ... (genera 3 trade-offs)
    ],
    "pitch": "...",
    "welcomeEmail": "..." (un email de bienvenida profesional y cálido)
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          criteria: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                weight: { type: Type.NUMBER },
                make: { type: Type.NUMBER },
                n8n: { type: Type.NUMBER },
              },
              required: ["id", "name", "description", "weight", "make", "n8n"],
            },
          },
          tradeOffs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                sacrifice: { type: Type.STRING },
                gain: { type: Type.STRING },
              },
              required: ["id", "sacrifice", "gain"],
            },
          },
          pitch: { type: Type.STRING },
          welcomeEmail: { type: Type.STRING },
        },
        required: ["criteria", "tradeOffs", "pitch", "welcomeEmail"],
      },
    },
  });

  return JSON.parse(response.text);
}
