import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, CornerDownLeft, Sparkles, Terminal, X } from 'lucide-react';
import type { CVProfile, Locale } from '../types/cv';
import { generateAiCvResponse, type TerminalResponse } from '../utils/aiResponder';

interface AiTerminalModalProps {
  isOpen: boolean;
  initialPrompt?: string;
  profile: CVProfile;
  locale: Locale;
  onClose: () => void;
}

interface LogEntry {
  id: number;
  query: string;
  response: TerminalResponse;
}

export function AiTerminalModal({
  isOpen,
  initialPrompt,
  profile,
  locale,
  onClose,
}: AiTerminalModalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const initializedOpenRef = useRef(false);

  const runQuery = useCallback(
    (rawQuery: string) => {
      const trimmed = rawQuery.trim();
      if (!trimmed) return;
      const response = generateAiCvResponse(trimmed, profile, locale);
      const id = nextIdRef.current++;
      setHistory((prev) => [...prev.slice(-5), { id, query: trimmed, response }]);
      setInput('');
    },
    [profile, locale],
  );

  useEffect(() => {
    if (!isOpen) {
      initializedOpenRef.current = false;
      return;
    }

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    if (!initializedOpenRef.current) {
      initializedOpenRef.current = true;
      runQuery(initialPrompt ?? '/summary');
    }

    return () => window.clearTimeout(timer);
  }, [isOpen, initialPrompt, runQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands = ['/summary', '/skills', '/experience', '/projects', '/education', '/contact'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-terminal-title"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-bg-base/80 p-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hud-panel w-full max-w-2xl overflow-hidden rounded-lg border border-border-accent shadow-2xl">
        <div className="flex items-center justify-between border-b border-border-subtle bg-bg-elevated px-4 py-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
            <h2
              id="ai-terminal-title"
              className="font-mono text-xs font-semibold tracking-wider text-text-primary uppercase"
            >
              {locale === 'vi'
                ? 'HARRYITC // TRỢ LÝ TRA CỨU HỒ SƠ AI'
                : 'HARRYITC // NEURAL CV TERMINAL'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'vi' ? 'Đóng cửa sổ lệnh' : 'Close terminal'}
            className="cursor-pointer rounded p-1 text-text-muted transition-colors hover:bg-bg-muted hover:text-text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 space-y-4 overflow-y-auto p-4 font-mono text-xs">
          {history.map((entry) => (
            <div key={entry.id} className="space-y-2">
              <div className="flex items-center gap-2 text-accent-cyan">
                <span>guest@harryitc:~$</span>
                <span className="font-semibold text-text-primary">{entry.query}</span>
              </div>
              <div className="rounded-md border border-border-subtle bg-bg-base/80 p-3 leading-relaxed whitespace-pre-line text-text-secondary">
                {entry.response.answer}
                {entry.response.sectionAnchor && (
                  <div className="mt-3 border-t border-border-subtle pt-2">
                    <a
                      href={entry.response.sectionAnchor}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-accent-emerald hover:underline"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{entry.response.sectionLabel}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle bg-bg-surface px-4 py-2">
          <Sparkles className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
          {commands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runQuery(cmd)}
              className="cursor-pointer rounded border border-border-subtle bg-bg-elevated px-2 py-0.5 font-mono text-[11px] text-text-secondary transition-colors hover:border-border-accent hover:text-accent-cyan"
            >
              {cmd}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runQuery(input);
          }}
          className="flex items-center gap-2 border-t border-border-subtle bg-bg-elevated px-4 py-3"
        >
          <label htmlFor="ai-terminal-input" className="font-mono text-xs text-accent-cyan">
            &gt;
          </label>
          <input
            ref={inputRef}
            id="ai-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              locale === 'vi'
                ? 'Nhập câu hỏi (VD: kỹ năng AI, kinh nghiệm, dự án, liên hệ)...'
                : 'Ask about skills, experience, shipped systems, contact...'
            }
            className="w-full bg-transparent font-mono text-xs text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded bg-accent-cyan px-2.5 py-1 font-mono text-xs font-semibold text-bg-base transition-colors hover:bg-accent-cyan-strong"
          >
            <span>{locale === 'vi' ? 'Gửi' : 'Run'}</span>
            <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
