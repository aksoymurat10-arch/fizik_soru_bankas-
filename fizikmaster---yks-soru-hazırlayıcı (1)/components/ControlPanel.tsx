
import React from 'react';
import { Difficulty, GenerationConfig, GradeLevel, QuestionType } from '../types';
import { Settings, BookOpen, GraduationCap, BarChart, Search } from 'lucide-react';

interface ControlPanelProps {
  config: GenerationConfig;
  setConfig: React.Dispatch<React.SetStateAction<GenerationConfig>>;
  onGenerate: () => void;
  isGenerating: boolean;
}

const TOPICS = [
  "Fizik Bilimine Giriş",
  "Madde ve Özellikleri",
  "Hareket ve Kuvvet",
  "Enerji",
  "Isı ve Sıcaklık",
  "Elektrostatik",
  "Basınç ve Kaldırma Kuvveti",
  "Elektrik ve Manyetizma",
  "Optik",
  "Dalgalar",
  "Çembersel Hareket",
  "Basit Harmonik Hareket",
  "Modern Fizik",
  "Atom Fiziği",
];

export const ControlPanel: React.FC<ControlPanelProps> = ({ config, setConfig, onGenerate, isGenerating }) => {
  const handleChange = <K extends keyof GenerationConfig>(key: K, value: GenerationConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit sticky top-6">
      <div className="flex items-center gap-2 mb-6 text-indigo-700">
        <Settings className="w-5 h-5" />
        <h2 className="text-lg font-bold">Soru Ayarları</h2>
      </div>

      <div className="space-y-5">
        {/* Grade Level */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-slate-400" /> Sınıf Düzeyi
          </label>
          <select 
            value={config.grade} 
            onChange={(e) => handleChange('grade', e.target.value as GradeLevel)}
            className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            {Object.values(GradeLevel).map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        {/* Topic */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-slate-400" /> Konu
          </label>
          <select 
            value={config.topic} 
            onChange={(e) => handleChange('topic', e.target.value)}
            className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Sub Topic / Outcome Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400" /> Kazanım / Alt Başlık
          </label>
          <input
            type="text"
            value={config.subTopic || ''}
            onChange={(e) => handleChange('subTopic', e.target.value)}
            placeholder="Örn: Eğik Atış, Kirchoff Yasaları..."
            className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
             <BarChart className="w-4 h-4 text-slate-400" /> Zorluk
          </label>
          <div className="grid grid-cols-3 gap-2">
            {Object.values(Difficulty).map((d) => (
              <button
                key={d}
                onClick={() => handleChange('difficulty', d)}
                className={`py-2 text-xs font-medium rounded-md border transition-colors ${
                  config.difficulty === d 
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Soru Tipi</label>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => handleChange('type', QuestionType.MULTIPLE_CHOICE)}
              className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${
                config.type === QuestionType.MULTIPLE_CHOICE 
                  ? 'bg-white text-indigo-700 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Çoktan Seçmeli
            </button>
            <button
              onClick={() => handleChange('type', QuestionType.OPEN_ENDED)}
              className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${
                config.type === QuestionType.OPEN_ENDED 
                  ? 'bg-white text-indigo-700 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Açık Uçlu
            </button>
          </div>
        </div>

        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isGenerating ? 'Hazırlanıyor...' : 'Soru Oluştur'}
        </button>
      </div>
    </div>
  );
};
