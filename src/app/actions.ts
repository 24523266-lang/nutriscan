"use server";

import { analyzeFoodImage, ScanType } from "@/lib/gemini";
import { supabase } from "@/lib/supabase";

export async function scanImageAction(formData: FormData, scanType: ScanType) {
  try {
    const file = formData.get("image") as File;
    if (!file) {
      throw new Error("Tidak ada file gambar yang dikirim.");
    }

    const arrayBuffer = await file.arrayBuffer();
    const imageBase64 = Buffer.from(arrayBuffer).toString("base64");

    const aiResult = await analyzeFoodImage(imageBase64, scanType);

    try {
      const { error: dbError } = await supabase
        .from("scan_history")
        .insert({ result_data: aiResult });

      if (dbError) {
        console.error("Gagal menyimpan scan_history:", dbError.message);
      }
    } catch (dbError) {
      console.error("Gagal menyimpan scan_history:", dbError);
    }

    return { success: true, data: aiResult, error: null };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
