
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment.
// Do not add your own key here.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development if the API_KEY is not set.
  // In a real deployment, the key should always be present.
  console.warn("Gemini API key not found. Activity Suggester will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const suggestActivity = async (): Promise<string> => {
  if (!API_KEY) {
    return "Функция предложений отключена, так как ключ API не настроен.";
  }
  try {
    const prompt = `Предложи одну интересную и оригинальную идею для совместного времяпрепровождения для небольшой группы людей в городе. Идея должна соответствовать концепции приложения PartnerUp, где люди ищут компанию для активностей. Ответ должен быть коротким, вдохновляющим и содержать только название и краткое описание активности. Например: "Фото-охота на городские детали: устройте соревнование, кто найдет и сфотографирует самые необычные архитектурные элементы в вашем районе."`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.9,
            thinkingConfig: { thinkingBudget: 0 }
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching activity suggestion from Gemini:", error);
    return "Не удалось получить идею. Попробуйте еще раз позже.";
  }
};
