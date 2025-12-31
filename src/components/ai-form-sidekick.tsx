"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Bot, Loader2 } from "lucide-react";

interface AIFormSidekickProps {
  context: "signup" | "login";
  focusedField: string | null;
}

export function AIFormSidekick({ context, focusedField }: AIFormSidekickProps) {
  const { messages, append, isLoading } = useChat();
  const [lastPromptedField, setLastPromptedField] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (focusedField && focusedField !== lastPromptedField) {
      const prompt =
        context === "signup"
          ? `User focused on "${focusedField}" in the signup form. Give a short, motivational tip.`
          : `User focused on "${focusedField}" in the login form. Give a quick reminder or welcome sentence.`;

      append({
        role: "user",
        content: prompt,
      }).catch((err) => console.error("AI Assistant Error:", err));
      setLastPromptedField(focusedField);
    }
  }, [focusedField, context, append, lastPromptedField]);

  // Show only the latest assistant message
  const aiMessages = messages.filter((m) => m.role === "assistant");
  const lastMessage = aiMessages[aiMessages.length - 1];

  return (
    <div className="relative h-full flex flex-col justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={lastMessage?.id || "initial"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-xl shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute -right-2 -bottom-2 opacity-5 group-hover:opacity-10 transition-opacity">
            <Bot size={80} />
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="h-8 w-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 border border-blue-500/20 shadow-inner">
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
            </div>
            <div>
              <p className="text-xs font-bold text-white tracking-wide uppercase">
                AI Sidekick
              </p>
              <div className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[9px] text-zinc-500 font-medium tracking-widest uppercase">
                  Live
                </span>
              </div>
            </div>
          </div>

          <div className="min-h-[50px]">
            {lastMessage ? (
              <p className="text-zinc-300 text-sm leading-relaxed font-medium italic">
                "{lastMessage.content}"
              </p>
            ) : (
              <p className="text-zinc-500 text-sm leading-relaxed italic">
                "I'm here to guide you. Start interacting with the form..."
              </p>
            )}
          </div>

          {isLoading && (
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              className="absolute bottom-0 left-0 h-1 bg-linear-to-r from-blue-500 to-indigo-500"
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 w-8 h-[2px] bg-linear-to-r from-white/10 to-transparent" />
    </div>
  );
}
