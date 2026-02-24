import { GoogleGenAI, Type } from "@google/genai";

// Diagnostic generation function for ISP consultancy
export const generateDiagnostic = async (userInput: string) => {
  // Use process.env.API_KEY directly as required by guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userInput,
    config: {
      systemInstruction: `Você é um consultor sênior especialista em Governança Operacional e Auditoria Técnica para Provedores de Internet (ISPs).
      Analise o problema relatado pelo usuário e forneça um diagnóstico preliminar estruturado.
      Foque no framework G.O.R.A (Governança, Operação, Risco, Analytics).
      O retorno deve ser em formato JSON.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "Resumo executivo do problema e impacto financeiro estimado." },
          recommendations: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Lista de 3 a 4 ações imediatas baseadas no framework G.O.R.A." 
          },
          riskLevel: { 
            type: Type.STRING, 
            description: "Nível de risco da operação: Baixo, Médio, Alto ou Crítico." 
          }
        },
        required: ["summary", "recommendations", "riskLevel"]
      }
    },
  });

  // Extracting text property directly as per Google GenAI SDK rules
  return JSON.parse(response.text || "{}");
};