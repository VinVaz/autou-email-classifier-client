"use client";

import { memo, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import equal from "fast-deep-equal";
import { ArrowDownIcon } from "lucide-react";

import { useMessages } from "../hooks/use-messages";
import {
  Conversation,
  ConversationContent,
} from "../components/components/conversation";
import { Greeting } from "../components/greeting";
import { ThinkingMessage, PreviewMessage } from "../components/message";

interface EmailResultsProps {
  result: { categoria: string; resposta: string } | null;
  loading: boolean;
}

function PureEmailResults({ result, loading }: EmailResultsProps) {
  const {
    containerRef: messagesContainerRef,
    endRef: messagesEndRef,
    isAtBottom,
    scrollToBottom,
  } = useMessages({ status: loading ? "submitting" : "idle" });

  const messages: any[] = [];

  // Show only final assistant message
  if (result) {
    messages.push({
      id: "result-message",
      role: "assistant",
      text: `Categoria: ${result.categoria}\n\n${result.resposta}`,
    });
  }

  // auto-scroll
  useEffect(() => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  }, [messages.length, loading, result]);

  return (
    <div
      ref={messagesContainerRef}
      className="overscroll-behavior-contain -webkit-overflow-scrolling-touch flex-1 touch-pan-y overflow-y-scroll"
      style={{ overflowAnchor: "none" }}
    >
      <Conversation className="mx-auto flex min-w-0 max-w-4xl flex-col gap-4 md:gap-6">
        <ConversationContent className="flex flex-col gap-4 px-2 py-4 md:gap-6 md:px-4">
          {/* Greeting when nothing submitted yet */}
          {!result && !loading && <Greeting />}

          {messages.map((msg, index) => (
            <PreviewMessage
              key={msg.id}
              message={msg}
              isReadonly
              isLoading={false}
              requiresScrollPadding={index === messages.length - 1}
            />
          ))}

          {/* thinking bubble */}
          <AnimatePresence mode="wait">
            {loading && <ThinkingMessage key="thinking" />}
          </AnimatePresence>

          <div
            className="min-h-[24px] min-w-[24px] shrink-0"
            ref={messagesEndRef}
          />
        </ConversationContent>
      </Conversation>

      {!isAtBottom && (
        <button
          aria-label="Scroll to bottom"
          className="-translate-x-1/2 absolute bottom-40 left-1/2 z-10 rounded-full border bg-background p-2 shadow-lg hover:bg-muted"
          onClick={() => scrollToBottom("smooth")}
          type="button"
        >
          <ArrowDownIcon className="size-4" />
        </button>
      )}
    </div>
  );
}

export const EmailResults = memo(PureEmailResults, (prev, next) =>
  equal(prev, next)
);
