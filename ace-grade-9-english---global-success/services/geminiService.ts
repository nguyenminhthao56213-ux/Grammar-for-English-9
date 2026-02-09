
import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('VITE_GEMINI_API_KEY is not configured. Please add it to .env.local');
  }
  return new GoogleGenAI({ apiKey });
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: Error | null = null;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < maxRetries - 1) {
        const delayTime = baseDelay * Math.pow(2, i);
        await delay(delayTime);
      }
    }
  }

  throw lastError;
}

export const askTutor = async (question: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await retryWithBackoff(async () => {
      return await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Bạn là một trợ lý giảng dạy Tiếng Anh lớp 9 chuyên nghiệp tại Việt Nam. 
        Hãy giải thích ngữ pháp sau một cách dễ hiểu, có ví dụ và lời khuyên: ${question}`,
        config: {
          temperature: 0.7,
          systemInstruction: "Trả lời bằng Tiếng Việt. Sử dụng Markdown để định dạng câu trả lời rõ ràng."
        }
      });
    });
    return response.text || "Xin lỗi, mình không nhận được câu trả lời.";
  } catch (error) {
    console.error('Error in askTutor:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return `Xin lỗi, có lỗi xảy ra: ${errorMessage}. Vui lòng thử lại sau.`;
  }
};

export const generatePractice = async (topic: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await retryWithBackoff(async () => {
      return await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Tạo 5 câu bài tập trắc nghiệm tiếng Anh lớp 9 về chủ đề: ${topic}. 
        Yêu cầu: Có 4 đáp án A, B, C, D cho mỗi câu, kèm theo đáp án đúng và giải thích chi tiết bằng tiếng Việt.`,
        config: {
          temperature: 0.8,
        }
      });
    });
    return response.text || "";
  } catch (error) {
    console.error('Error in generatePractice:', error);
    throw new Error('Không thể tạo bài tập. Vui lòng kiểm tra kết nối và thử lại.');
  }
};

export const checkSentence = async (sentence: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await retryWithBackoff(async () => {
      return await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Kiểm tra lỗi ngữ pháp và từ vựng cho câu sau: "${sentence}". 
        Nếu có lỗi, hãy sửa lại cho đúng và giải thích tại sao. Nếu đúng, hãy khen ngợi và gợi ý cách diễn đạt hay hơn.`,
      });
    });
    return response.text || "";
  } catch (error) {
    console.error('Error in checkSentence:', error);
    throw new Error('Không thể kiểm tra câu. Vui lòng thử lại sau.');
  }
};
