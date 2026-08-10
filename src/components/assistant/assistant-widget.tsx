import { useEffect, useRef, useState } from "react";
import { MessageCircleIcon, SendIcon, XIcon } from "lucide-react";
import { useChat, fetchServerSentEvents } from "@tanstack/ai-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

/**
 * Floating assistant — shadcn chrome.
 * Talks to POST /api/chat (TanStack AI SSE).
 */
export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, isLoading, error } = useChat({
    connection: fetchServerSentEvents("/api/chat"),
  });

  useEffect(() => {
    if (open) {
      setPresent(true);
      return;
    }
    if (!present) return;
    const t = window.setTimeout(() => setPresent(false), 200);
    return () => window.clearTimeout(t);
  }, [open, present]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || isLoading) return;
    setDraft("");
    await sendMessage(text);
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
      {present ? (
        <div
          className={cn(
            "motion-panel panel-shadow flex h-[min(28rem,70vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground",
            "origin-bottom-right will-change-transform",
            "transition-[transform,opacity] duration-200 ease-[var(--ease-out)]",
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-[0.96] opacity-0",
          )}
        >
          <div className="flex items-center justify-between border-b border-border/80 px-4 py-3">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold">Assistant</p>
              <p className="text-xs text-muted-foreground">
                Asks about this site’s content
              </p>
            </div>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
            >
              <XIcon />
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-3 px-4 py-3">
              {messages.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Ask about features, pricing, or how the kit works.
                </p>
              ) : null}
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                    message.role === "user"
                      ? "ml-auto bg-primary text-primary-foreground"
                      : "bg-muted text-foreground",
                  )}
                >
                  {message.parts
                    .map((part) => (part.type === "text" ? part.content : ""))
                    .join("")}
                </div>
              ))}
              {error ? (
                <p className="text-sm text-destructive">
                  {error instanceof Error
                    ? error.message
                    : "Something went wrong"}
                </p>
              ) : null}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-border/80 p-3"
          >
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask a question…"
              disabled={isLoading}
              aria-label="Message"
              className="rounded-full"
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !draft.trim()}
              aria-label="Send"
            >
              {isLoading ? <Spinner /> : <SendIcon />}
            </Button>
          </form>
        </div>
      ) : null}

      <Button
        type="button"
        size="lg"
        className="rounded-full shadow-lg"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close assistant" : "Open assistant"}
      >
        <MessageCircleIcon data-icon="inline-start" />
        {!open ? <span className="hidden sm:inline">Ask us</span> : null}
      </Button>
    </div>
  );
}
