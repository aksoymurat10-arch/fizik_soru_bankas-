
import { GoogleGenAI } from "@google/genai";
import { GenerationConfig, QuestionData, QuestionType } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePhysicsQuestion = async (config: GenerationConfig): Promise<QuestionData> => {
  const isMC = config.type === QuestionType.MULTIPLE_CHOICE;
  const subTopicQuery = config.subTopic ? `"${config.subTopic}"` : "";

  // Define the prompt to guide the model specifically for Turkish Education System (MEB/ÖSYM)
  // asking it to use Search to find real examples.
  const prompt = `
    Sen Türkiye MEB müfredatına hakim uzman bir Fizik öğretmenisin.

    GÖREV:
    1. Google Arama aracını kullanarak şu konuyu araştır: "${config.grade} Fizik ${config.topic} ${subTopicQuery} kazanım testleri ve çıkmış soru örnekleri site:meb.gov.tr OR site:osym.gov.tr OR site:eba.gov.tr".
    2. Özellikle "eba.gov.tr", "ogmmateryal.eba.gov.tr", "meb.gov.tr" ve "osym.gov.tr" sitelerindeki soru tarzlarını, akademik dili ve soru kalıplarını incele.
    3. Bu kaynaklardaki sorulara benzer mantıkta ancak birebir aynı olmayan (telif hakkı sorunu yaratmayacak özgünlükte) bir fizik sorusu hazırla.
    
    SORU ÖZELLİKLERİ:
    - Konu: ${config.topic}
    - Odaklanılacak Alt Başlık/Kazanım: ${config.subTopic || "Genel"}
    - Zorluk: ${config.difficulty}
    - Sınıf: ${config.grade}
    - Tip: ${isMC ? 'Çoktan Seçmeli (5 şıklı: A,B,C,D,E)' : 'Açık Uçlu Klasik Soru'}
    
    ÖNEMLİ:
    - Yanıtını sadece saf bir JSON formatında ver. 
    - Markdown etiketi (\`\`\`json) kullanma, sadece { ile başla ve } ile bitir.
    - JSON yapısı tam olarak aşağıdaki gibi olmalıdır:

    {
      "questionText": "Soru metni buraya. (Matematiksel ifadeleri anlaşılır metin olarak yaz)",
      "options": ["A şıkkı metni", "B şıkkı metni", "C şıkkı metni", "D şıkkı metni", "E şıkkı metni"], 
      "correctAnswer": "Doğru cevabın metni",
      "correctOptionIndex": 0, 
      "explanation": "Detaylı çözüm ve açıklama. Bu kısımda öğrenciye konuyu öğretecek şekilde adım adım anlat.",
      "topic": "Konu başlığı"
    }

    Not: Eğer soru açık uçlu ise "options" boş dizi [], "correctOptionIndex" -1 olmalıdır.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }], // Enable Grounding specifically requested
        temperature: 0.4, // Lower temperature for more academic/rigorous output
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Yapay zeka yanıt veremedi.");
    }

    // Extract JSON from text (model might wrap in markdown or add chatter)
    let jsonString = text.trim();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonString = jsonMatch[0];
    }

    let data: QuestionData;
    try {
      data = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError, "Raw Text:", text);
      throw new Error("Soru verisi işlenirken format hatası oluştu.");
    }

    // Extract grounding sources if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = groundingChunks
      ?.filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri
      })) || [];
    
    // Deduplicate sources based on URI
    const uniqueSources = Array.from(new Map(sources.map((s: any) => [s.uri, s])).values());

    return {
      ...data,
      sources: uniqueSources as any[]
    };

  } catch (error) {
    console.error("Error generating question:", error);
    throw new Error("Soru oluşturulurken bir hata oluştu. Lütfen bağlantınızı kontrol edip tekrar deneyin.");
  }
};
