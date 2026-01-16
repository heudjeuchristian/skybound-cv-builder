
import React, { useState, useEffect } from 'react';
import CVForm from './components/CVForm';
import CVPreview from './components/CVPreview';
import { CVData } from './types';
import { generateSummary } from './services/geminiService';

const INITIAL_DATA: CVData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: 'Douala, Cameroon',
    linkedin: '',
    summary: '',
    height: '',
    reach: '',
    nationality: 'Cameroonian',
    tattoos: 'None'
  },
  experiences: [],
  education: [],
  skills: [
    { id: '1', name: 'Safety Procedures', category: 'Hard' },
    { id: '2', name: 'Crisis Management', category: 'Hard' },
    { id: '3', name: 'Conflict Resolution', category: 'Soft' },
    { id: '4', name: 'Cultural Awareness', category: 'Soft' },
    { id: '5', name: 'First Aid', category: 'Hard' }
  ],
  languages: [
    { name: 'English', proficiency: 'Fluent' },
    { name: 'French', proficiency: 'Fluent' }
  ]
};

const App: React.FC = () => {
  const [cvData, setCvData] = useState<CVData>(INITIAL_DATA);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  useEffect(() => {
    const name = cvData.personalInfo.fullName || 'Candidate';
    document.title = `${name} - Cabin Crew CV - SkyBound`;
  }, [cvData.personalInfo.fullName]);

  const handlePrint = () => {
    window.print();
  };

  const handleAISummary = async () => {
    if (!cvData.personalInfo.fullName) {
      alert("Please enter your name first!");
      return;
    }
    setIsGeneratingSummary(true);
    try {
      const summary = await generateSummary(cvData);
      setCvData({
        ...cvData,
        personalInfo: { ...cvData.personalInfo, summary }
      });
    } catch (e) {
      console.error(e);
      alert("AI summary generation failed.");
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-100">
      <header className="bg-slate-900 text-white py-6 no-print shadow-xl sticky top-0 z-40">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
              <i className="fa-solid fa-plane-up text-2xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight leading-none mb-1">SkyBound</h1>
              <p className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em]">Premium CV Architect</p>
            </div>
          </div>
          <div className="flex gap-3">
             <button 
              onClick={handleAISummary}
              disabled={isGeneratingSummary}
              className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all text-xs font-bold disabled:opacity-50"
            >
              {isGeneratingSummary ? <i className="fa-solid fa-spinner animate-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles text-blue-300"></i>}
              <span className="hidden sm:inline">AI WRITER</span>
            </button>
            <button 
              onClick={handlePrint}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-xl flex items-center gap-2 transition-all text-xs font-black shadow-lg shadow-blue-500/20"
            >
              <i className="fa-solid fa-cloud-arrow-down"></i>
              EXPORT CV
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Side */}
          <div className="lg:col-span-5 no-print">
            <div className="space-y-6">
              <div className="bg-blue-900 text-white p-5 rounded-2xl shadow-lg flex items-start gap-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <i className="fa-solid fa-info text-xs"></i>
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider mb-1 text-blue-200">Pro Tip</h4>
                  <p className="text-xs text-blue-50/80 leading-relaxed">
                    Airlines love candidates with high <strong>situational awareness</strong>. Use the AI Optimizer on your work experience to highlight safety and guest satisfaction.
                  </p>
                </div>
              </div>
              <CVForm data={cvData} onChange={setCvData} />
            </div>
          </div>

          {/* Preview Side */}
          <div className="lg:col-span-7 flex justify-center">
             <div className="w-full max-w-[210mm] cv-container-shadow rounded-sm overflow-hidden sticky top-32">
                <CVPreview data={cvData} />
             </div>
          </div>
        </div>
      </main>

      <div className="lg:hidden fixed bottom-6 left-6 right-6 no-print z-50">
         <button 
          onClick={handlePrint}
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 shadow-2xl active:scale-95 transition-transform"
        >
          <i className="fa-solid fa-file-pdf"></i>
          DOWNLOAD PDF
        </button>
      </div>
    </div>
  );
};

export default App;
