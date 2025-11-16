"use client";

import { useCallback, useRef, memo } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUpIcon, StopIcon } from "./icons";

import {
  PromptInput,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
  PromptInputSubmit,
} from "./components/prompt-input";

interface MultimodalInputProps {
  emailText: string;
  setEmailText: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  classify: () => void;
  file?: File | null;
  setFile?: (f: File | null) => void;
}

function PureMultimodalInput({
  emailText,
  setEmailText,
  loading,
  classify,
  file,
  setFile,
}: MultimodalInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setEmailText(e.target.value);
    },
    [setEmailText]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!emailText.trim() && !file) return;
      classify();
    },
    [emailText, file, classify]
  );

  return (
    <div className="relative flex w-full flex-col gap-3">
      <PromptInput
        className="rounded-xl border border-border bg-background p-3 shadow-xs transition-all duration-200"
        onSubmit={handleSubmit}
      >
        <PromptInputTextarea
          ref={textareaRef}
          value={emailText}
          onChange={handleInputChange}
          placeholder="Cole aqui o texto do e-mail ou envie um arquivo..."
          className="grow resize-none bg-transparent p-2 text-sm outline-none"
        />

        <PromptInputToolbar className="p-0 border-t-0 shadow-none">
          <PromptInputTools className="gap-0 sm:gap-1">
            {setFile && (
              <input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            )}
          </PromptInputTools>

          {loading ? (
            <Button
              type="button"
              className="size-8 rounded-full bg-foreground text-background"
            >
              <StopIcon size={14} />
            </Button>
          ) : (
            <PromptInputSubmit
              disabled={!emailText.trim() && !file}
              className="size-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <ArrowUpIcon size={14} />
            </PromptInputSubmit>
          )}
        </PromptInputToolbar>
      </PromptInput>
    </div>
  );
}

export const MultimodalInput = memo(PureMultimodalInput);
