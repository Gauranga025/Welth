"use client";

import { useRef, useEffect } from "react";
import { Camera, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";
import { scanReceipt } from "@/actions/transaction"; // Should extract raw text from image

export function ReceiptScanner({ onScanComplete }) {
  const fileInputRef = useRef(null);

  const {
    loading: scanReceiptLoading,
    fn: scanReceiptFn,
    data: scannedText,
  } = useFetch(scanReceipt); // scannedText is OCR text

  // 🔥 Use Gemini AI to parse structured data from raw text
  async function parseWithAI(text) {
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    Extract structured data from this receipt text:
    ----
    ${text}
    ----

    Respond only with JSON in this format:
    {
      "amount": number,
      "date": "ISO string",
      "description": "string",
      "merchantName": "string",
      "category": "string"
    }`;

    const result = await model.generateContent(prompt);
    const raw = result.response.text().replace(/```(json)?/g, "").trim();

    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error("AI failed:", raw);
      throw new Error("AI could not parse structured receipt info.");
    }
  }

  const handleReceiptScan = async (file) => {
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size should be less than 5MB");
      return;
    }

    const result = await scanReceiptFn(file);

    if (!result) return;

    try {
      const structured = await parseWithAI(result);
      toast.success("Receipt scanned successfully");
      onScanComplete(structured); // Auto-fill form
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        capture="environment"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleReceiptScan(file);
        }}
      />
      <Button
        type="button"
        variant="outline"
        className="w-full h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 animate-gradient hover:opacity-90 transition-opacity text-white hover:text-white"
        onClick={() => fileInputRef.current?.click()}
        disabled={scanReceiptLoading}
      >
        {scanReceiptLoading ? (
          <>
            <Loader2 className="mr-2 animate-spin" />
            <span>Scanning Receipt...</span>
          </>
        ) : (
          <>
            <Camera className="mr-2" />
            <span>Scan Receipt with AI</span>
          </>
        )}
      </Button>
    </div>
  );
}
