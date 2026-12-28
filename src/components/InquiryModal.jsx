import React, { useState } from "react";
import { X, Send, Mail, MapPin, Check, Copy } from "lucide-react";
import { personalData } from "../data/content";
import Dialog from "./Dialog";

const TOPICS = [
  "Bilingual AI / RAG",
  "Computer Vision",
  "Backend / Data",
  "Research / Role",
];

export default function InquiryModal({ open, onClose }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] Inquiry from ${name || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Sovandeth,\n\nTopic: ${topic}\nFrom: ${name || "Visitor"} (${email || "no email provided"})\n\n${message || "I would love to connect regarding an AI engineering opportunity."}`
    );
    window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Dialog
      label="Start a conversation"
      onClose={onClose}
      backdropClassName="z-[80] items-center bg-black/80 p-4"
      className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#111114] text-zinc-100 shadow-2xl overflow-hidden"
    >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white z-10"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Intro Column */}
          <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between bg-[#0D0D10]">
            <div className="space-y-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-400">
                DIRECT INQUIRY
              </p>
              <h3 className="font-serif italic text-3xl sm:text-4xl text-white leading-tight">
                Start a conversation.
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Share a brief note about your AI project, research collaboration,
                or engineering role. It opens directly in your email client or
                you can copy my address below.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 pt-5 border-t border-white/[0.08] font-mono text-[12px] text-zinc-400">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left hover:border-white/25 transition-colors"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                  <span className="truncate">{personalData.email}</span>
                </span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                )}
              </button>
              <div className="flex items-center gap-2 px-1 text-zinc-400">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{personalData.location}</span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <form onSubmit={handleSubmit} className="md:col-span-7 p-6 sm:p-7 space-y-4">
            <div>
              <label className="block font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400 mb-2">
                PROJECT / TOPIC
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      topic === t
                        ? "bg-white text-zinc-950"
                        : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="inquiry-name" className="block font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400 mb-1.5">
                  YOUR NAME
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Chen"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-base sm:text-sm text-white placeholder:text-zinc-400 focus:border-white/30 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="inquiry-email" className="block font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400 mb-1.5">
                  EMAIL ADDRESS
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-base sm:text-sm text-white placeholder:text-zinc-400 focus:border-white/30 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-message" className="block font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400 mb-1.5">
                MESSAGE
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a bit about what you're building or the role..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-400 focus:border-white/30 focus:outline-none"
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-white text-zinc-950 px-5 py-2 text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Inquiry</span>
              </button>
            </div>
          </form>
        </div>
    </Dialog>
  );
}
