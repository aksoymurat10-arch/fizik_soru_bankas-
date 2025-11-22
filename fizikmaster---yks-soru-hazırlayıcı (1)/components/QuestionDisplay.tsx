
import React, { useState, useEffect } from 'react';
import { QuestionData, QuestionType } from '../types';
import { Eye, CheckCircle, XCircle, HelpCircle, ExternalLink } from 'lucide-react';

interface QuestionDisplayProps {
  question: QuestionData | null;
  type: QuestionType;
}

export const QuestionDisplay: React.FC<QuestionDisplayProps> = ({ question, type }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Reset state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setShowAnswer(false);
    setIsCorrect(null);
  }, [question]);

  if (!question) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center flex flex-col items-center justify-center h-96">
        <div className="bg-indigo-50 p-4 rounded-full mb-4">
          <HelpCircle className="w-12 h-12 text-indigo-300" />
        </div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Soru Alanı Boş</h3>
        <p className="text-slate-500 max-w-md">
          Lütfen sol taraftaki panelden konu ve zorluk seçimi yaparak "Soru Oluştur" butonuna basınız.
        </p>
      </div>
    );
  }

  const handleCheckMC = (index: number) => {
    if (showAnswer) return; // Prevent changing after showing answer
    setSelectedOption(index);
    setShowAnswer(true);
    if (question.correctOptionIndex !== undefined) {
      setIsCorrect(index === question.correctOptionIndex);
    }
  };

  const handleToggleAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Badge */}
      <div className="flex items-center justify-between">
        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold border border-indigo-200">
          {question.topic}
        </span>
        {type === QuestionType.MULTIPLE_CHOICE ? (
            <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Çoktan Seçmeli</span>
        ) : (
            <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Klasik Soru</span>
        )}
      </div>

      {/* Question Body */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-lg text-slate-800 leading-relaxed whitespace-pre-wrap font-serif">
            {question.questionText}
        </p>
      </div>

      {/* Options for Multiple Choice */}
      {type === QuestionType.MULTIPLE_CHOICE && question.options && (
        <div className="grid gap-3">
          {question.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = question.correctOptionIndex === idx;
            
            let styleClass = "border-slate-200 hover:bg-slate-50 hover:border-indigo-300";
            let icon = null;

            if (showAnswer) {
               if (isCorrectOption) {
                   styleClass = "bg-green-50 border-green-500 text-green-900 ring-1 ring-green-500";
                   icon = <CheckCircle className="w-5 h-5 text-green-600" />;
               } else if (isSelected && !isCorrectOption) {
                   styleClass = "bg-red-50 border-red-500 text-red-900";
                   icon = <XCircle className="w-5 h-5 text-red-600" />;
               } else {
                   styleClass = "opacity-60 border-slate-100";
               }
            } else if (isSelected) {
                styleClass = "bg-indigo-50 border-indigo-500 text-indigo-900 ring-1 ring-indigo-500";
            }

            return (
              <button
                key={idx}
                onClick={() => handleCheckMC(idx)}
                disabled={showAnswer}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${styleClass}`}
              >
                <div className="flex items-center gap-4">
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    showAnswer && isCorrectOption ? 'bg-green-200 text-green-800' : 
                    isSelected ? 'bg-indigo-200 text-indigo-800' : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="font-medium">{option}</span>
                </div>
                {icon}
              </button>
            );
          })}
        </div>
      )}

      {/* Show Solution Button - Always available to force show answer */}
      <div className="flex justify-end">
          <button 
            onClick={handleToggleAnswer}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium hover:bg-indigo-100 transition-colors border border-indigo-200 shadow-sm"
          >
            {showAnswer ? <Eye className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAnswer ? "Çözümü Gizle" : "Çözümü Göster"}
          </button>
      </div>

      {/* Explanation / Solution Card */}
      {showAnswer && (
        <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 overflow-hidden relative animate-in fade-in slide-in-from-bottom-2 ring-1 ring-slate-100">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
          
          <div className="mb-4 flex items-center gap-2">
            <div className="p-1.5 bg-indigo-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-indigo-600" />
            </div>
            <h4 className="font-bold text-lg text-slate-900">Çözüm ve Açıklama</h4>
          </div>

          <div className="space-y-4">
             <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                <span className="text-xs uppercase text-slate-500 font-bold tracking-wider block mb-1">Doğru Cevap</span>
                <div className="text-green-700 font-mono font-medium text-lg">
                    {question.correctAnswer}
                </div>
             </div>

             <div className="prose prose-slate prose-sm max-w-none text-slate-700 leading-relaxed">
                {question.explanation.split('\n').map((line, i) => (
                    <p key={i} className="mb-2 last:mb-0">{line}</p>
                ))}
             </div>
          </div>
        </div>
      )}

      {/* Sources Section */}
      {question.sources && question.sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-slate-200">
          <h5 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            Referans Alınan Güvenilir Kaynaklar
          </h5>
          <div className="flex flex-wrap gap-2">
            {question.sources.map((source, idx) => (
              <a
                key={idx}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-600 hover:text-indigo-600 hover:border-indigo-300 transition-colors shadow-sm"
              >
                <span className="truncate max-w-[200px]">{source.title}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-2 italic">
            * Bu soru, yukarıdaki kaynaklardaki akademik standartlar, kazanımlar ve soru tipleri analiz edilerek yapay zeka tarafından üretilmiştir.
          </p>
        </div>
      )}
    </div>
  );
};
