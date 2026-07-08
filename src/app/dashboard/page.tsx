"use client";

import { useState, FormEvent } from "react";
import { scanImageAction } from "@/app/actions";

interface NutritionResult {
  foodName: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<NutritionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData(event.currentTarget);
    const response = await scanImageAction(formData, "NUTRITION");

    if (response.success) {
      setResult(response.data as NutritionResult);
    } else {
      setError(response.error);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">🍎 NutriScan AI</h1>
          <p className="mt-2 text-gray-500">
            Unggah foto makanan untuk menghitung perkiraan nilai gizinya.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <label
            htmlFor="image"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Foto Makanan
          </label>
          <input
            id="image"
            type="file"
            name="image"
            accept="image/*"
            required
            className="block w-full cursor-pointer rounded-lg border border-gray-300 text-sm text-gray-600 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-orange-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-orange-600 hover:file:bg-orange-100"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-orange-300"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Menghitung Gizi...
              </>
            ) : (
              <>🔍 Analisis Gizi</>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            ⚠️ {error}
          </div>
        )}

        {result && (
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">{result.foodName}</h2>
            <p className="mb-4 text-sm text-gray-500">
              Hasil perkiraan analisis gizi AI
            </p>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-xl bg-orange-50 p-4 text-center">
                <div className="text-2xl">🔥</div>
                <div className="mt-1 text-xl font-bold text-orange-600">
                  {result.calories}
                </div>
                <div className="text-xs font-medium text-orange-500">
                  Kalori (kcal)
                </div>
              </div>

              <div className="rounded-xl bg-red-50 p-4 text-center">
                <div className="text-2xl">🥩</div>
                <div className="mt-1 text-xl font-bold text-red-600">
                  {result.protein}g
                </div>
                <div className="text-xs font-medium text-red-500">Protein</div>
              </div>

              <div className="rounded-xl bg-yellow-50 p-4 text-center">
                <div className="text-2xl">🧈</div>
                <div className="mt-1 text-xl font-bold text-yellow-600">
                  {result.fat}g
                </div>
                <div className="text-xs font-medium text-yellow-600">Lemak</div>
              </div>

              <div className="rounded-xl bg-blue-50 p-4 text-center">
                <div className="text-2xl">🍞</div>
                <div className="mt-1 text-xl font-bold text-blue-600">
                  {result.carbs}g
                </div>
                <div className="text-xs font-medium text-blue-500">
                  Karbohidrat
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
