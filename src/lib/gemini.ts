import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export type ScanType = "PANTRY" | "NUTRITION";

export interface PantryAnalysisResult {
  ingredients: string[];
}

export interface NutritionAnalysisResult {
  foodName: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

const PROMPTS: Record<ScanType, string> = {
  PANTRY:
    'Sebutkan daftar bahan makanan mentah yang ada di foto ini dalam bentuk array JSON: { "ingredients": [] }',
  NUTRITION:
    'Hitung perkiraan nutrisi makanan di foto ini. Berikan nama masakan dan jumlah kalori, protein, lemak, karbohidrat dalam format JSON murni: { "foodName": "", "calories": 0, "protein": 0, "fat": 0, "carbs": 0 }',
};

export async function analyzeFoodImage(
  imageBase64: string,
  scanType: "PANTRY"
): Promise<PantryAnalysisResult>;
export async function analyzeFoodImage(
  imageBase64: string,
  scanType: "NUTRITION"
): Promise<NutritionAnalysisResult>;
export async function analyzeFoodImage(
  imageBase64: string,
  scanType: ScanType
): Promise<PantryAnalysisResult | NutritionAnalysisResult>;
export async function analyzeFoodImage(
  imageBase64: string,
  scanType: ScanType
): Promise<PantryAnalysisResult | NutritionAnalysisResult> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" },
  });

  const result = await model.generateContent([
    { text: PROMPTS[scanType] },
    { inlineData: { mimeType: "image/jpeg", data: imageBase64 } },
  ]);

  return JSON.parse(result.response.text());
}
