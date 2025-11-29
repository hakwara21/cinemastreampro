import { GoogleGenAI } from "@google/genai";

// NOTE: In a real app, never expose API keys on the client side like this.
// This is strictly for the requested demo structure where no backend exists.
// We assume process.env.API_KEY is available or the user provides it.
// Since we can't easily inject env vars in this specific environment setup without a build step,
// We will check for the key gracefully.

const apiKey = process.env.API_KEY || ''; 

let ai: GoogleGenAI | null = null;

if (apiKey) {
    ai = new GoogleGenAI({ apiKey: apiKey });
}

export const generateDescription = async (title: string, type: 'movie' | 'series'): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key missing");
    return "الرجاء ضبط مفتاح API الخاص بـ Gemini في إعدادات البيئة لتفعيل التوليد التلقائي للوصف.";
  }

  try {
    const prompt = `
      اكتب وصفاً تشويقياً وقصيراً (لا يتجاوز 50 كلمة) باللغة العربية
      لـ ${type === 'movie' ? 'فيلم' : 'مسلسل'}: "${title}".
      اجعل الوصف جذاباً للمشاهد.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "لم يتم العثور على وصف.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء توليد الوصف. يرجى المحاولة يدوياً.";
  }
};
