
import React, { useState } from 'react';
import { QuizQuestion } from '../types';
// Fixed: Added missing Brain icon to the lucide-react imports
import { CheckCircle2, XCircle, ChevronRight, RefreshCw, Trophy, Brain } from 'lucide-react';

interface QuizModuleProps {
  questions: QuizQuestion[];
  onClose: () => void;
}

const QuizModule: React.FC<QuizModuleProps> = ({ questions, onClose }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIdx];

  const handleOptionSelect = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-yellow-600 shadow-inner">
          <Trophy className="w-10 h-10" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Quiz Completed!</h3>
          <p className="text-slate-500 mt-2">You scored {score} out of {questions.length}</p>
        </div>
        <div className="flex gap-3 justify-center">
          <button 
            onClick={onClose}
            className="px-6 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-medium transition-colors"
          >
            Go Back to Chat
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 space-y-8 animate-in fade-in zoom-in duration-300">
      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
          Quiz Progress: {currentIdx + 1} / {questions.length}
        </span>
        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-500"
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-800 leading-tight">
          {currentQuestion.question}
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((option, idx) => {
            let statusStyle = "border-slate-200 hover:border-blue-400 hover:bg-blue-50";
            if (selectedOption !== null) {
              if (idx === currentQuestion.correctAnswer) statusStyle = "bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm";
              else if (idx === selectedOption) statusStyle = "bg-rose-50 border-rose-500 text-rose-700 shadow-sm";
              else statusStyle = "opacity-50 border-slate-200";
            }

            return (
              <button
                key={idx}
                disabled={selectedOption !== null}
                onClick={() => handleOptionSelect(idx)}
                className={`
                  w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between group
                  ${statusStyle}
                `}
              >
                <span className="font-medium">{option}</span>
                {selectedOption !== null && idx === currentQuestion.correctAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {selectedOption !== null && idx === selectedOption && idx !== currentQuestion.correctAnswer && <XCircle className="w-5 h-5 text-rose-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {showExplanation && (
        <div className={`p-5 rounded-2xl animate-in slide-in-from-bottom-4 duration-300 ${selectedOption === currentQuestion.correctAnswer ? 'bg-emerald-50' : 'bg-rose-50'}`}>
          <div className="flex items-start gap-3">
            {/* Brain icon usage fixed by adding it to imports above */}
            <div className={`mt-1 ${selectedOption === currentQuestion.correctAnswer ? 'text-emerald-600' : 'text-rose-600'}`}>
              <Brain size={18} />
            </div>
            <p className="text-sm leading-relaxed text-slate-700 font-medium">
              <span className="block font-bold mb-1">{selectedOption === currentQuestion.correctAnswer ? 'Correct!' : 'Incorrect.'}</span>
              {currentQuestion.explanation}
            </p>
          </div>
        </div>
      )}

      {selectedOption !== null && (
        <div className="flex justify-end">
          <button 
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 font-bold transition-all active:scale-95"
          >
            {currentIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizModule;
