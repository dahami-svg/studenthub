import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Code, 
  Copy, 
  Check, 
  Hash, 
  MessageSquare, 
  BookOpen, 
  Loader2, 
  Bookmark, 
  Layers,
  Terminal,
  User
} from 'lucide-react';
import { ChatChannel, ChatMessage, CourseCode } from '../types';

interface AiTutorChatViewProps {
  channels: ChatChannel[];
  messages: Record<string, ChatMessage[]>;
  onSendMessage: (channelId: string, text: string, isAiResponse?: boolean, codeSnippet?: { language: string; code: string }) => void;
  onSaveAsNote: (title: string, content: string, course: CourseCode) => void;
  onSaveAsFlashcards: (topic: string, course: CourseCode) => void;
}

export const AiTutorChatView: React.FC<AiTutorChatViewProps> = ({
  channels,
  messages,
  onSendMessage,
  onSaveAsNote,
  onSaveAsFlashcards
}) => {
  const [activeChannelId, setActiveChannelId] = useState<string>('channel-ai');
  const [inputText, setInputText] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeChannel = channels.find((c) => c.id === activeChannelId) || channels[0];
  const currentMessages = messages[activeChannelId] || [];

  const promptSuggestions = [
    { label: "⚡ Explain Dijkstra's Shortest Path", course: "CS101" as CourseCode },
    { label: "🧬 Breakdown Krebs Cycle Steps", course: "BIO202" as CourseCode },
    { label: "📐 How to set up Stokes' Theorem integral", course: "MATH301" as CourseCode },
    { label: "💻 Debug Python Recursion Stack Overflow", course: "CS101" as CourseCode }
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    onSendMessage(activeChannelId, text);
    if (!textToSend) setInputText('');

    // If active channel is the AI channel, trigger Gemini AI
    if (activeChannelId === 'channel-ai') {
      setIsLoadingAi(true);
      try {
        const res = await fetch('/api/gemini/ai-tutor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: text,
            history: currentMessages,
            course: activeChannel.course || 'General'
          })
        });

        if (!res.ok) throw new Error('AI Tutor server error');
        const data = await res.json();

        onSendMessage(
          'channel-ai',
          data.reply || 'I analyzed your question.',
          true,
          data.codeSnippet
        );
      } catch (err) {
        console.error(err);
        onSendMessage(
          'channel-ai',
          'Sorry, I encountered an issue connecting to Gemini AI. Please check server logs.',
          true
        );
      } finally {
        setIsLoadingAi(false);
      }
    }
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-4 min-h-[680px]">
        
        {/* LEFT SIDEBAR: Channels */}
        <div className="p-4 border-r border-slate-800 bg-slate-950/60 space-y-6">
          <div>
            <span className="text-[11px] uppercase font-semibold tracking-wider text-slate-500 px-2 block mb-2">
              Channels & AI Assistant
            </span>

            <div className="space-y-1">
              {channels.map((ch) => {
                const isActive = ch.id === activeChannelId;
                const isAi = ch.id === 'channel-ai';

                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChannelId(ch.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? isAi
                          ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-600/30'
                          : 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      {isAi ? (
                        <Bot className="w-4 h-4 text-amber-300 shrink-0" />
                      ) : (
                        <Hash className="w-4 h-4 text-indigo-400 shrink-0" />
                      )}
                      <span className="truncate">{ch.name}</span>
                    </div>

                    {ch.unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-indigo-500 text-white font-bold">
                        {ch.unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Tutor Info Card */}
          <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/20 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-indigo-300">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Gemini 3.6 Academic Core</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Ask questions across Computer Science, Biology, Mathematics, Physics, and Economics for step-by-step tutoring.
            </p>
          </div>
        </div>

        {/* RIGHT MAIN CHAT AREA */}
        <div className="lg:col-span-3 flex flex-col justify-between bg-slate-900/90">
          
          {/* Channel Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
            <div className="flex items-center gap-3">
              {activeChannel.id === 'channel-ai' ? (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-400 p-0.5 flex items-center justify-center text-white">
                  <Bot className="w-5 h-5" />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400">
                  <Hash className="w-5 h-5" />
                </div>
              )}
              <div>
                <h2 className="font-bold text-white text-base flex items-center gap-2">
                  {activeChannel.name}
                  {activeChannel.course && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {activeChannel.course}
                    </span>
                  )}
                </h2>
                <p className="text-xs text-slate-400">{activeChannel.description}</p>
              </div>
            </div>
          </div>

          {/* Prompt Chips (Only for AI channel) */}
          {activeChannel.id === 'channel-ai' && (
            <div className="p-3 bg-slate-950/40 border-b border-slate-800/60 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider shrink-0 mr-1">Prompts:</span>
              {promptSuggestions.map((ps, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(ps.label)}
                  className="px-3 py-1 rounded-full text-xs bg-slate-800 hover:bg-slate-700 text-indigo-300 transition-colors whitespace-nowrap shrink-0 border border-slate-700/60"
                >
                  {ps.label}
                </button>
              ))}
            </div>
          )}

          {/* Messages Feed */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 max-h-[500px]">
            {currentMessages.map((msg) => {
              const isAi = msg.isAi;
              return (
                <div key={msg.id} className={`flex items-start gap-3.5 ${isAi ? 'bg-indigo-950/20 p-4 rounded-2xl border border-indigo-500/20' : ''}`}>
                  <img
                    src={msg.senderAvatar}
                    alt={msg.senderName}
                    className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5 ring-1 ring-slate-700"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`font-bold text-xs ${isAi ? 'text-indigo-300 flex items-center gap-1' : 'text-slate-200'}`}>
                        {isAi && <Sparkles className="w-3.5 h-3.5 text-amber-300" />}
                        {msg.senderName}
                      </span>
                      <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                    </div>

                    <div className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                      {msg.text}
                    </div>

                    {/* Code Snippet Box */}
                    {msg.codeSnippet && (
                      <div className="mt-3 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden font-mono text-xs">
                        <div className="px-3 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-slate-400">
                          <span className="flex items-center gap-1 text-[11px] uppercase font-bold text-indigo-400">
                            <Terminal className="w-3.5 h-3.5" />
                            {msg.codeSnippet.language}
                          </span>
                          <button
                            onClick={() => handleCopyCode(msg.codeSnippet!.code, msg.id)}
                            className="flex items-center gap-1 hover:text-white transition-colors"
                          >
                            {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                        <pre className="p-3 text-emerald-300 overflow-x-auto leading-relaxed">
                          {msg.codeSnippet.code}
                        </pre>
                      </div>
                    )}

                    {/* Actions for AI responses */}
                    {isAi && (
                      <div className="mt-3 flex items-center gap-3 pt-2 border-t border-indigo-500/20 text-xs">
                        <button
                          onClick={() => onSaveAsNote('AI Tutor Lesson', msg.text, 'CS101')}
                          className="flex items-center gap-1 text-indigo-300 hover:text-indigo-200 font-semibold"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Save as Study Note</span>
                        </button>
                        <button
                          onClick={() => onSaveAsFlashcards('AI Key Concepts', 'CS101')}
                          className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>Generate Flashcards</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoadingAi && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
                <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
                <span>Gemini Academic Core is generating solution...</span>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="p-4 border-t border-slate-800 bg-slate-900">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-3"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  activeChannel.id === 'channel-ai'
                    ? "Ask Gemini AI any academic question or requested code debugging..."
                    : `Message ${activeChannel.name}...`
                }
                className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={isLoadingAi || !inputText.trim()}
                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm rounded-xl transition-colors shadow-lg shadow-indigo-600/20 flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};
