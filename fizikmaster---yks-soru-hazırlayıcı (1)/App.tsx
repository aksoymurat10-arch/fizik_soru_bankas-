
import React, { useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { QuestionDisplay } from './components/QuestionDisplay';
import { generatePhysicsQuestion } from './services/geminiService';
import { Difficulty, GenerationConfig, GradeLevel, QuestionType, QuestionData } from './types';
import { Atom } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<GenerationConfig>({
    topic: "Hareket ve Kuvvet",
    subTopic: "",
    difficulty: Difficulty.MEDIUM,
    type: QuestionType.MULTIPLE_CHOICE,
    grade: GradeLevel.G12,
  });

  const [question, setQuestion] = useState<QuestionData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setQuestion(null); // Clear previous question immediately
    try {
      const data = await generatePhysicsQuestion(config);
      setQuestion(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-indigo-200 shadow-md">
                <Atom className="text-white w-6 h-6" />
            </div>
            <div>
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">FizikMaster</h1>
                <p className="text-xs text-slate-500 font-medium">Yapay Zeka Destekli Soru Bankası</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600">
            <span>MEB Müfredatı</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>ÖSYM Tarzı</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>Güncel Kazanımlar</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Controls */}
          <div className="lg:col-span-4 xl:col-span-3">
            <ControlPanel 
              config={config} 
              setConfig={setConfig} 
              onGenerate={handleGenerate} 
              isGenerating={loading}
            />
            
            {/* Info Card */}
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
              <p className="font-semibold mb-1">💡 İpucu</p>
              Sorular Gemini AI tarafından güvenilir eğitim kaynakları taranarak anlık olarak üretilir. Her seferinde benzersiz içerik sunulur.
            </div>
          </div>

          {/* Question Area */}
          <div className="lg:col-span-8 xl:col-span-9">
            {error && (
                <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {error}
                </div>
            )}
            
            {loading ? (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 h-96 flex flex-col items-center justify-center">
                 <div className="relative w-20 h-20">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-100 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full animate-spin border-t-transparent"></div>
                 </div>
                 <h3 className="mt-6 text-lg font-semibold text-slate-700">Soru Hazırlanıyor...</h3>
                 <p className="text-slate-400 mt-2">MEB ve ÖSYM kaynakları taranıyor...</p>
              </div>
            ) : (
              <QuestionDisplay question={question} type={config.type} />
            )}
          </div>

        </div>
      </main>
      
      <footer className="bg-white border-t border-slate-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-6 text-center text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} FizikMaster. Lise Düzeyi Eğitim Amaçlıdır.
          </div>
      </footer>
    </div>
  );
};

export default App;
