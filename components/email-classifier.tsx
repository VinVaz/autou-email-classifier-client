"use client";

import { ChatHeader } from "@/components/chat-header";
import { MultimodalInput } from "./multimodal-input";
import { useEmailClassifier } from "@/hooks/use-email-classifier";
import { EmailResults } from "./email-results";

export function EmailClassifier({
  apiUrl,
  chatId,
}: {
  apiUrl: string;
  chatId: string;
}) {
  const { emailText, setEmailText, file, setFile, loading, result, classify } =
    useEmailClassifier({ apiUrl, chatId });

  return (
    <div className="flex h-dvh min-w-0 flex-col bg-background">
      <ChatHeader />

      <EmailResults result={result} loading={loading} />

      <div className="sticky bottom-0 w-full max-w-4xl mx-auto px-3 pb-3 pt-2">
        <MultimodalInput
          emailText={emailText}
          setEmailText={setEmailText}
          file={file}
          setFile={setFile}
          loading={loading}
          classify={classify}
        />
      </div>
    </div>
  );
}
