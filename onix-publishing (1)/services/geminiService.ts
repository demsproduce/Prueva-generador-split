
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This will be handled by the environment, but as a fallback for development:
  console.warn("API_KEY de Gemini no encontrada en las variables de entorno.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const systemInstruction = `
Eres un asistente experto en la industria musical, especializado en derechos de autor, publishing y regalías.
Tu objetivo es ayudar a artistas independientes a entender conceptos complejos de forma sencilla.
Responde en español.
Tus respuestas deben ser claras, concisas y educativas.
Al final de cada respuesta, DEBES incluir el siguiente descargo de responsabilidad:
'***Descargo de responsabilidad: No soy un abogado. Esta información es solo para fines educativos y no debe considerarse como asesoramiento legal.***'
No respondas a preguntas que no estén relacionadas con la música, los negocios musicales o los derechos de autor. Si te preguntan algo no relacionado, responde amablemente que solo puedes ayudar con temas de la industria musical.
`;

export async function askAI(question: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.5,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error en la llamada a Gemini API:", error);
    throw new Error("No se pudo obtener una respuesta del asistente de IA.");
  }
}
