"use client";

import { memo } from "react";
import equal from "fast-deep-equal";
import { motion } from "framer-motion";
import { cn, sanitizeText } from "@/lib/utils";
import type { Message } from "@/lib/types";
import { SparklesIcon } from "./icons";

interface PreviewMessageProps {
  message: Message;
  isLoading: boolean;
  isReadonly: boolean;
  requiresScrollPadding: boolean;
}

const PurePreviewMessage = ({
  message,
  isLoading,
  requiresScrollPadding,
}: PreviewMessageProps) => {
  return (
    <motion.div
      animate={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      className="group/message w-full"
      data-role={message.role}
    >
      <div
        className={cn("flex w-full items-start gap-2 md:gap-3", {
          "justify-end": message.role === "user",
          "justify-start": message.role === "assistant",
        })}
      >
        <div
          className={cn("flex flex-col", {
            "min-h-96": message.role === "assistant" && requiresScrollPadding,
            "max-w-[80%] break-words rounded-2xl px-3 py-2": true,
            "self-end bg-blue-600 text-white dark:bg-blue-500":
              message.role === "user",
            "self-start bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100":
              message.role === "assistant",
          })}
        >
          {sanitizeText(message.text)}
          {isLoading && message.role === "assistant" && (
            <span className="ml-2 text-sm text-muted-foreground">...</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const PreviewMessage = memo(PurePreviewMessage, (prev, next) => {
  if (prev.isLoading !== next.isLoading) return false;
  if (prev.message.id !== next.message.id) return false;
  if (!equal(prev.message, next.message)) return false;
  if (prev.requiresScrollPadding !== next.requiresScrollPadding) return false;
  return true;
});

export const ThinkingMessage = () => {
  const role = "assistant";

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="group/message w-full"
      data-role={role}
      data-testid="message-assistant-loading"
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      initial={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-start gap-3">
        <div className="-mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-background ring-1 ring-border">
          <SparklesIcon size={14} />
        </div>

        <div className="flex w-full flex-col gap-2 md:gap-4">
          <div className="p-0 text-muted-foreground text-sm">Thinking...</div>
        </div>
      </div>
    </motion.div>
  );
};
