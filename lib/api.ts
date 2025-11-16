export async function fetchClassification(
  apiUrl: string,
  chatId: string,
  emailText: string
): Promise<
  | { ok: true; categoria: string; resposta: string }
  | { ok: false; error: string }
> {
  if (!apiUrl) {
    return {
      ok: false,
      error: "API URL não configurada (NEXT_PUBLIC_API_URL).",
    };
  }

  try {
    const res = await fetch(`${apiUrl}/api/classify-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: chatId, message: emailText }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return {
        ok: false,
        error: `Erro ${res.status}: ${text || res.statusText}`,
      };
    }

    let json: any = null;
    try {
      json = await res.json();
    } catch {
      return { ok: false, error: "Resposta JSON inválida do servidor." };
    }

    return {
      ok: true,
      categoria: json.categoria ?? "Sem categoria",
      resposta: json.resposta ?? "",
    };
  } catch (err: any) {
    return {
      ok: false,
      error:
        err?.message ||
        "Falha ao conectar ao servidor. Verifique se o backend está rodando.",
    };
  }
}
