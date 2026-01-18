
import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import QuizModule from './components/QuizModule';
import { AppState, MessageRole, ChatMessage, LearningModule, QuizQuestion } from './types';
import { generateTutorResponse, generateQuiz, generateSpeech } from './services/geminiService';
import { Menu, Lightbulb, GraduationCap, X } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    isSidebarOpen: false,
    messages: [],
    isGenerating: false,
    currentModule: null,
    quiz: null
  });

  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);

  const handleSendMessage = useCallback(async (text: string) => {
    const newUserMessage: ChatMessage = {
      role: MessageRole.USER,
      content: text,
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, newUserMessage],
      isGenerating: true,
      quiz: null // Close quiz when chatting
    }));

    try {
      const history = state.messages.concat(newUserMessage).map(m => ({
        role: m.role === MessageRole.USER ? 'user' : 'model' as 'user' | 'model',
        parts: [{ text: m.content }]
      }));

      const response = await generateTutorResponse(history);
      
      const assistantMessage: ChatMessage = {
        role: MessageRole.MODEL,
        content: response || "I'm sorry, I couldn't generate a response. Please try again.",
        timestamp: Date.now()
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        isGenerating: false
      }));
    } catch (error) {
      console.error(error);
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  }, [state.messages]);

  const handleSelectModule = (module: LearningModule) => {
    setState(prev => ({ ...prev, currentModule: module }));
    handleSendMessage(module.prompt);
  };

  const handleGenerateQuiz = async () => {
    if (state.messages.length < 2) return;
    
    setState(prev => ({ ...prev, isGenerating: true }));
    const lastTopic = state.messages[state.messages.length - 1].content;
    const quiz = await generateQuiz(lastTopic);
    
    setState(prev => ({
      ...prev,
      quiz,
      isGenerating: false
    }));
  };

  const handleGenerateAudio = async (text: string) => {
    const base64Audio = await generateSpeech(text);
    if (!base64Audio) return;

    try {
      const ctx = audioContext || new (window.AudioContext || (window as any).webkitAudioContext)();
      if (!audioContext) setAudioContext(ctx);

      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // Convert PCM 16-bit to Float32
      const dataInt16 = new Int16Array(bytes.buffer);
      const audioBuffer = ctx.createBuffer(1, dataInt16.length, 24000);
      const channelData = audioBuffer.getChannelData(0);
      for (let i = 0; i < dataInt16.length; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
      }

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
    } catch (e) {
      console.error("Audio playback error", e);
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar 
        isOpen={state.isSidebarOpen} 
        onClose={() => setState(prev => ({ ...prev, isSidebarOpen: false }))}
        onSelectModule={handleSelectModule}
        activeModuleId={state.currentModule?.id}
      />

      <main className="flex-1 flex flex-col min-w-0 h-full relative p-4 md:p-6 lg:p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-6 lg:hidden">
          <div className="flex items-center gap-3">
             <button 
              onClick={() => setState(prev => ({ ...prev, isSidebarOpen: true }))}
              className="p-2 text-slate-600 bg-white rounded-xl shadow-sm border border-slate-100"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h1 className="text-lg font-bold text-slate-800">EduPath AI</h1>
          </div>
        </header>

        {/* Dynamic Area: Chat or Quiz */}
        <div className="flex-1 min-h-0">
          {state.quiz ? (
            <div className="h-full bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 overflow-y-auto">
              <div className="sticky top-0 right-0 p-4 flex justify-end z-10">
                <button 
                  onClick={() => setState(prev => ({ ...prev, quiz: null }))}
                  className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <QuizModule 
                questions={state.quiz} 
                onClose={() => setState(prev => ({ ...prev, quiz: null }))}
              />
            </div>
          ) : (
            <ChatInterface 
              messages={state.messages}
              onSendMessage={handleSendMessage}
              isGenerating={state.isGenerating}
              onGenerateQuiz={handleGenerateQuiz}
              onGenerateAudio={handleGenerateAudio}
            />
          )}
        </div>

        {/* Impact Message - Floating bottom right */}
        <div className="hidden xl:flex fixed bottom-10 right-10 items-center gap-4 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/40 shadow-sm pointer-events-none">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <img 
                key={i} 
                src={`https://picsum.photos/seed/${i + 40}/32/32`} 
                className="w-8 h-8 rounded-full border-2 border-white" 
                alt="user"
              />
            ))}
          </div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Joining millions learning with AI for SDG 4
          </span>
        </div>
      </main>
    </div>
  );
};

export default App;
