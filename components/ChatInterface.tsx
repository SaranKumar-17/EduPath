
import React, { useRef, useEffect } from 'react';
import { MessageRole, ChatMessage } from '../types';
import { Send, User, Bot, Volume2, Loader2, Brain } from 'lucide-react';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isGenerating: boolean;
  onGenerateQuiz: () => void;
  onGenerateAudio: (text: string) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  messages, 
  onSendMessage, 
  isGenerating,
  onGenerateQuiz,
  onGenerateAudio
}) => {
  const [inputValue, setInputValue] = React.useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isGenerating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isGenerating) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-100">
      {/* Chat Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 animate-bounce shadow-inner">
              <Brain className="w-10 h-10 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Welcome to EduPath AI</h3>
            <p className="text-slate-500 max-w-sm">
              Your personal mentor for quality education. Ask me anything, or select a module from the sidebar to get started.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {['Explain Quantum Physics simply', 'How to write a business essay?', 'Quiz me on world geography'].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={() => onSendMessage(suggestion)}
                  className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:bg-blue-50 hover:border-blue-200 transition-all"
                >
                  "{suggestion}"
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === MessageRole.USER ? 'flex-row-reverse' : ''}`}>
            <div className={`
              flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm
              ${msg.role === MessageRole.USER ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}
            `}>
              {msg.role === MessageRole.USER ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div className={`max-w-[85%] lg:max-w-[70%] space-y-2`}>
              <div className={`
                p-4 rounded-3xl shadow-sm text-sm leading-relaxed
                ${msg.role === MessageRole.USER 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100'}
              `}>
                <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                  {msg.content}
                </div>
              </div>
              <div className={`flex items-center gap-3 px-2 ${msg.role === MessageRole.USER ? 'justify-end' : ''}`}>
                <span className="text-[10px] text-slate-400 font-medium">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.role === MessageRole.MODEL && (
                  <button 
                    onClick={() => onGenerateAudio(msg.content)}
                    className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Listen to this explanation"
                  >
                    <Volume2 size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {isGenerating && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 animate-pulse">
              <Bot size={20} />
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-3xl rounded-tl-none shadow-sm flex items-center gap-3">
              <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
              <span className="text-sm text-slate-500 font-medium">EduPath AI is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions Bar */}
      <div className="px-6 py-2 bg-slate-50/50 border-t border-slate-100 flex gap-2">
         <button 
           onClick={onGenerateQuiz}
           disabled={messages.length < 2 || isGenerating}
           className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 disabled:opacity-50 disabled:bg-slate-100 disabled:text-slate-400 transition-colors"
         >
           <Brain size={14} />
           Take a Quiz
         </button>
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white">
        <form onSubmit={handleSubmit} className="relative flex items-center gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your question here (e.g. Help me understand cell biology)..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all pr-14"
            disabled={isGenerating}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isGenerating}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 disabled:bg-slate-300 disabled:shadow-none transition-all active:scale-95"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="mt-4 text-center text-[10px] text-slate-400 font-medium">
          Powered by Gemini AI • Advancing Quality Education for All (SDG 4)
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
