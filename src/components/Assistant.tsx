import { useEffect, useId, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";
import { publicUrl } from "../lib/publicUrl";
import { answerQuestion } from "../lib/assistant";

type Message = {
  role: "assistant" | "visitor";
  text: string;
};

const suggestions = ["What is ChatUWM?", "Where do you work?", "How do I contact you?"];

export function Assistant() {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: `Hi. I can answer questions about ${portfolio.profile.name} from this portfolio.`,
    },
  ]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      { role: "visitor", text: trimmed },
      { role: "assistant", text: answerQuestion(trimmed, portfolio) },
    ]);
    setDraft("");
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
      {open ? (
        <section
          className="surface flex h-[min(32rem,70vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden"
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
        >
          <header className="flex items-center gap-3 border-b border-line px-4 py-3">
            <img
              src={publicUrl(portfolio.profile.portraitSrc)}
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-full object-cover object-top"
            />
            <div className="min-w-0">
              <h2 id={titleId} className="text-sm font-medium text-paper">
                Ask about Sandeep
              </h2>
              <p className="text-xs text-mist">Answers come from this portfolio.</p>
            </div>
            <button
              type="button"
              className="ml-auto rounded-full px-2 py-1 text-sm text-mist hover:text-paper"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.map((message, index) => (
              <p
                key={`${message.role}-${index}`}
                className={`max-w-[95%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  message.role === "visitor"
                    ? "ml-auto bg-blue text-white"
                    : "bg-[#eef4ff] text-paper"
                }`}
              >
                {message.text}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className="rounded-full border border-line bg-white px-3 py-1 text-xs text-body hover:border-blue"
                onClick={() => ask(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-line p-3"
            onSubmit={(event) => {
              event.preventDefault();
              ask(draft);
            }}
          >
            <label className="sr-only" htmlFor="assistant-question">
              Question
            </label>
            <input
              id="assistant-question"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about experience, projects, or contact"
              className="min-w-0 flex-1 rounded-full border border-line bg-white px-3 py-2 text-sm text-paper outline-none focus:border-blue"
            />
            <button type="submit" className="btn btn-primary px-4">
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full bg-blue px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <img
          src={publicUrl(portfolio.profile.portraitSrc)}
          alt=""
          width={28}
          height={28}
          className="size-7 rounded-full object-cover object-top"
        />
        Ask about me
      </button>
    </div>
  );
}
