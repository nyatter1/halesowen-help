
import React, { useState, useRef, useEffect } from 'react';
import { getAIResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

interface FormattedTextProps {
  content: string;
}

const FormattedText: React.FC<FormattedTextProps> = ({ content }) => {
  const [previewCode, setPreviewCode] = useState<string | null>(null);

  // Simple parser for markdown-like syntax
  const parseContent = (text: string) => {
    // Split into code blocks and normal text
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const match = part.match(/```(\w*)\n?([\s\S]*?)```/);
        const language = match?.[1] || 'code';
        const code = match?.[2] || '';

        const handleCopy = () => {
          navigator.clipboard.writeText(code);
          alert('Code copied to clipboard!');
        };

        const isWebCode = ['html', 'javascript', 'js', 'css', 'react'].includes(language.toLowerCase()) || 
                          (code.includes('<') && code.includes('>'));

        return (
          <div key={index} className="my-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 shadow-lg">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">{language}</span>
              <div className="flex gap-2">
                {isWebCode && (
                  <button 
                    onClick={() => setPreviewCode(previewCode === code ? null : code)}
                    className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white px-2 py-1 rounded transition-colors font-bold uppercase tracking-tighter"
                  >
                    {previewCode === code ? 'Close Preview' : 'Live Preview'}
                  </button>
                )}
                <button 
                  onClick={handleCopy}
                  className="text-[10px] bg-slate-700 hover:bg-slate-600 text-slate-300 px-2 py-1 rounded transition-colors font-bold uppercase tracking-tighter"
                >
                  Copy
                </button>
              </div>
            </div>
            <div className="p-4 overflow-x-auto">
              <pre className="text-sm font-mono text-indigo-300 leading-relaxed">
                <code>{code}</code>
              </pre>
            </div>
            {previewCode === code && (
              <div className="border-t border-slate-700 bg-white p-4 h-64 overflow-auto">
                <div className="text-[10px] text-slate-400 uppercase mb-2 font-bold">Rendered Output:</div>
                <div dangerouslySetInnerHTML={{ __html: code }} className="all-initial prose prose-sm max-w-none" />
              </div>
            )}
          </div>
        );
      }

      // Handle inline formatting: bold, italics, inline code
      // Order: Inline Code -> Bold -> Italics
      // Fix: Use React.ReactNode instead of JSX.Element to resolve namespace errors
      let formattedPart: (string | React.ReactNode)[] = [part];

      // Inline code `...`
      formattedPart = formattedPart.flatMap(p => {
        if (typeof p !== 'string') return p;
        const subParts = p.split(/(`[^`]+`)/g);
        return subParts.map((sp, i) => sp.startsWith('`') ? <code key={i} className="bg-slate-100 px-1 rounded text-rose-500 font-mono text-xs">{sp.slice(1, -1)}</code> : sp);
      });

      // Bold **...**
      formattedPart = formattedPart.flatMap(p => {
        if (typeof p !== 'string') return p;
        const subParts = p.split(/(\*\*[^*]+\*\*)/g);
        return subParts.map((sp, i) => sp.startsWith('**') ? <strong key={i} className="font-extrabold text-slate-900">{sp.slice(2, -2)}</strong> : sp);
      });

      // Italics *...*
      formattedPart = formattedPart.flatMap(p => {
        if (typeof p !== 'string') return p;
        const subParts = p.split(/(\*[^*]+\*)/g);
        return subParts.map((sp, i) => sp.startsWith('*') ? <em key={i} className="italic text-slate-700">{sp.slice(1, -1)}</em> : sp);
      });

      return <span key={index} className="whitespace-pre-wrap">{formattedPart}</span>;
    });
  };

  return <div>{parseContent(content)}</div>;
};

export const AIChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hi! I'm your Halesowen Help AI. I can now handle **bold**, *italics*, and `code blocks`. How can I assist with your studies today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [thinkingMessage, setThinkingMessage] = useState('Consulting my knowledge base...');
  const scrollRef = useRef<HTMLDivElement>(null);

  const thinkingPhrases = [
    "Consulting my knowledge base...",
    "Drafting a helpful response...",
    "Reviewing Halesowen specific context...",
    "Formatting your answer...",
    "Almost there...",
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    let interval: number;
    if (isLoading) {
      let i = 0;
      interval = window.setInterval(() => {
        i = (i + 1) % thinkingPhrases.length;
        setThinkingMessage(thinkingPhrases[i]);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await getAIResponse(userMsg);
      setMessages(prev => [...prev, { role: 'model', content: response || "I'm sorry, I couldn't process that right now." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Error: Could not reach the AI service." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedback = (index: number, type: 'positive' | 'negative') => {
    setMessages(prev => prev.map((msg, i) => i === index ? { ...msg, feedback: type } : msg));
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col h-[700px] animate-in zoom-in-95 duration-500">
      <div className="bg-indigo-600 p-6 text-white flex justify-between items-center shadow-md">
        <div>
          <h2 className="text-2xl font-black flex items-center gap-3">
            <span className="bg-white/20 p-2 rounded-xl">🤖</span> 
            <span>Halesowen Assistant</span>
          </h2>
          <p className="text-indigo-100 text-xs mt-1 font-medium tracking-wide uppercase">AI-Powered Student Support</p>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
          <span className="text-[10px] font-bold uppercase tracking-tighter">System Online</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`p-4 rounded-2xl shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                <div className="text-sm leading-relaxed">
                  <FormattedText content={msg.content} />
                </div>
              </div>
              
              {msg.role === 'model' && (
                <div className="flex items-center gap-3 mt-2 px-1">
                  {!msg.feedback ? (
                    <>
                      <button onClick={() => handleFeedback(idx, 'positive')} className="text-[11px] font-bold text-slate-400 hover:text-emerald-500 transition-colors flex items-center gap-1 bg-white px-2 py-1 rounded-full border border-slate-100 shadow-sm">👍 Useful</button>
                      <button onClick={() => handleFeedback(idx, 'negative')} className="text-[11px] font-bold text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1 bg-white px-2 py-1 rounded-full border border-slate-100 shadow-sm">👎 Poor</button>
                    </>
                  ) : (
                    <span className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${msg.feedback === 'positive' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      Feedback: {msg.feedback}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl rounded-tl-none shadow-md flex items-center gap-4 border-l-4 border-l-indigo-500 animate-in slide-in-from-left-4">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-0.5">Thinking</span>
                <span className="text-xs font-medium text-slate-500 italic">{thinkingMessage}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex gap-3 items-center bg-slate-50 p-1 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your academic question..."
            className="flex-1 bg-transparent px-5 py-3 text-sm focus:outline-none text-slate-700"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-3 font-medium uppercase tracking-tighter">AI responses are for guidance only. Verify critical facts with your tutors.</p>
      </div>
    </div>
  );
};
