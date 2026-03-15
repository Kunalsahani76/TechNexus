import { useMemo, useState } from 'react';
import { Bot, Send, X } from 'lucide-react';

type ChatMessage = {
  id: number;
  role: 'bot' | 'user';
  text: string;
};

const suggestionQuestions = [
  'What are the best beginner courses?',
  'How do I track my progress?',
  'Can you suggest a web development path?',
];

const cannedResponses: Record<string, string> = {
  'what are the best beginner courses?':
    'You can start with HTML & CSS basics, JavaScript fundamentals, Intro to React, and UI design essentials.',
  'how do i track my progress?':
    'Open your dashboard to see course completion, streaks, certificates, and weekly learning activity in one place.',
  'can you suggest a web development path?':
    'A solid path is HTML, CSS, JavaScript, React, APIs, Git, then one backend stack like Node.js and databases.',
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'bot',
      text: 'Hello! How can I assist you today?',
    },
  ]);

  const nextId = useMemo(() => messages.length + 1, [messages.length]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();

    if (!trimmed) {
      return;
    }

    const userMessage: ChatMessage = {
      id: nextId,
      role: 'user',
      text: trimmed,
    };

    const lookupKey = trimmed.toLowerCase();
    const botReply: ChatMessage = {
      id: nextId + 1,
      role: 'bot',
      text:
        cannedResponses[lookupKey] ??
        'I can help with courses, learning paths, progress tracking, pricing, and platform navigation. Try one of the suggestions below.',
    };

    setMessages((current) => [...current, userMessage, botReply]);
    setDraft('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-[70] flex flex-col items-end gap-4">
      {isOpen && (
        <div className="w-[320px] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_80px_rgba(0,0,0,0.18)] dark:border-slate-700/70 dark:bg-[#161d2d] dark:shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 dark:border-slate-700/80">
            <div className="flex items-center gap-2 text-[#3b82f6]">
              <Bot className="h-5 w-5" />
              <span className="text-lg font-semibold">Robot Chat</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground transition-colors hover:text-foreground dark:hover:text-white"
              aria-label="Close chatbot"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="max-h-[360px] min-h-[230px] space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'bot' && (
                  <div className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[230px] rounded-xl px-4 py-3 text-sm leading-6 ${
                    message.role === 'user'
                      ? 'bg-[#2563eb] text-white'
                      : 'bg-muted text-foreground dark:bg-slate-600/70 dark:text-white'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Suggested Questions
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestionQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-border bg-background px-3 py-2 text-left text-xs text-foreground/85 transition-colors hover:border-[#2563eb] hover:text-foreground dark:border-slate-600 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:text-white"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border p-3 dark:border-slate-700/80">
            <div className="flex overflow-hidden rounded-lg border border-border bg-background dark:border-slate-500 dark:bg-slate-700/30">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    sendMessage(draft);
                  }
                }}
                type="text"
                placeholder="Type your message..."
                className="h-11 flex-1 bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none dark:text-white dark:placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => sendMessage(draft)}
                className="inline-flex items-center gap-2 bg-[#2563eb] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Send
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-[0_12px_30px_rgba(37,99,235,0.45)] transition-transform hover:scale-105 hover:bg-[#1d4ed8]"
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
      >
        <Bot className="h-7 w-7" />
      </button>
    </div>
  );
}
