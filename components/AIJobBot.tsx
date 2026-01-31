
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageSquare, X, Send, Sparkles, User, Bot, Loader2, MinusCircle } from 'lucide-react';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const AIJobBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hi! I am your Overseas Specialist. Ask me about UK, UAE or Singapore jobs!' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const apiKey = (process.env.API_KEY as string) || "";
      const ai = new GoogleGenAI({ apiKey });
      
      const streamResponse = await ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: [...messages, { role: 'user', text: userMessage }].map(m => ({
          parts: [{ text: m.text }],
          role: m.role === 'user' ? 'user' : 'model'
        })),
        config: {
          systemInstruction: "You are the 'Placement Leadership Overseas Specialist'. You specialize in UK, UAE, Singapore jobs. Our office is in Poddar Court, Kolkata. Keep answers very short and direct.",
          temperature: 0.7,
        },
      });

      let botResponse = "";
      setMessages(prev => [...prev, { role: 'bot', text: '' }]);

      for await (const chunk of streamResponse) {
        const text = chunk.text;
        if (text) {
          botResponse += text;
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = botResponse;
            return newMessages;
          });
        }
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Error connecting. Visit our Poddar Court office!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[999] flex flex-col items-end">
      {/* Super Compact Mobile Window */}
      {isOpen && (
        <div className="mb-2 w-[80vw] sm:w-[260px] h-[320px] sm:h-[380px] bg-white rounded-[20px] shadow-2xl border border-neutral-200 overflow-hidden flex flex-col animate-slide-in-bottom">
          {/* Minimal Header */}
          <div className="bg-primary px-3 py-2 text-white flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-accent" />
              <h3 className="font-bold text-[9px] uppercase tracking-tighter">Overseas Desk</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-0.5 hover:bg-white/10 rounded">
              <MinusCircle className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Minimal Message List */}
          <div className="flex-grow overflow-y-auto p-2.5 space-y-2 bg-neutral-50/10">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-2 rounded-xl text-[10px] leading-snug font-medium shadow-sm max-w-[90%] ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-neutral-700 border border-neutral-100 rounded-tl-none'}`}>
                  {m.text || "..."}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Minimal Input */}
          <div className="p-2 bg-white border-t border-neutral-100">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Ask..."
                className="w-full pl-2.5 pr-8 py-1.5 rounded-lg bg-neutral-50 border border-neutral-100 focus:border-primary outline-none text-[10px]"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                disabled={isTyping || !input.trim()}
                className="absolute right-1 p-1 bg-primary text-white rounded hover:bg-primary/90 transition-all disabled:opacity-20"
              >
                <Send className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ultra Slim Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`bg-primary text-white p-2.5 rounded-full shadow-lg transition-all duration-300 ${isOpen ? 'rotate-90 !p-2 !rounded-lg' : 'hover:scale-110'}`}
      >
        {isOpen ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
      </button>
    </div>
  );
};

export default AIJobBot;
