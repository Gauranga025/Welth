// File: app/actions/transaction.js
'use server';

import { createReadStream } from "fs";
import fs from "fs/promises";
import path from "path";
import { Readable } from "stream";

export async function scanReceipt(file) {
  try {
    // Convert the file to base64
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");

    // Send to OCR or Vision API
    const response = await fetch("https://api.ocr.space/parse/image", {
      method: "POST",
      headers: {
        apikey: process.env.OCR_SPACE_API_KEY, // Add this to .env
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        base64Image: `data:image/jpeg;base64,${base64}`,
        isOverlayRequired: "false",
        language: "eng",
      }),
    });

    const result = await response.json();

    const text = result?.ParsedResults?.[0]?.ParsedText;

    return {
      text: text || "No text found in image",
    };
  } catch (error) {
    console.error("Scan error:", error);
    throw new Error("Failed to scan receipt");
  }
}
