"use client";

import { useCallback, useState } from "react";
import { fetchClassification } from "@/lib/api";

export function useEmailClassifier({
  apiUrl,
  chatId,
}: {
  apiUrl: string;
  chatId: string;
}) {
  const [emailText, setEmailText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<{
    categoria: string;
    resposta: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const classify = useCallback(async () => {
    if (!emailText.trim() && !file) return;

    setLoading(true);
    setResult(null);

    const response = await fetchClassification(apiUrl, chatId, emailText);

    if (response.ok) {
      // successful classification
      setResult({
        categoria: response.categoria,
        resposta: response.resposta,
      });
    } else {
      // handled API error
      setResult({
        categoria: "Erro",
        resposta: response.error,
      });
    }

    setLoading(false);
  }, [emailText, file, apiUrl, chatId]);

  return {
    emailText,
    setEmailText,
    file,
    setFile,
    loading,
    result,
    classify,
  };
}
