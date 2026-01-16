
import React, { useState } from 'react';
import { CVData, Experience, Education, Skill } from '../types';
import { optimizeExperience } from '../services/geminiService';

interface CVFormProps {
  data: CVData;
  onChange: (newData: CVData) => void;
}

const CVForm: React.FC<CVFormProps> = ({ data, onChange }) => {
  const [activeTab, setActiveTab] = useState<'personal' | 'experience' | 'education' | 'skills'>('personal');
  const [loading, setLoading] = useState(false);

  const updatePersonal = (field: string, value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonal('photo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: window.crypto.randomUUID(),
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ['']
    };
    onChange({ ...data, experiences: [newExp, ...data.experiences] });
  };

  const updateExperience = (id: string, updates: Partial<Experience>) => {
    onChange({
      ...data,
      experiences: data.experiences.map(e => e.id === id ? { ...e, ...updates } : e)
    });
  };

  const handleOptimizeExperience = async (id: string) => {
    const exp = data.experiences.find(e => e.id === id);
    if (!exp || !exp.role || exp.description.length === 0) return;
    setLoading(true);
    try {
      const optimized = await optimizeExperience(exp.role, exp.description);
      updateExperience(id, { description: optimized });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-900 placeholder-slate-400 bg-white transition-all font-medium text-sm";
  const labelClass = "block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5";

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="flex bg-slate-50 border-b border-slate-200 overflow-x-auto no-scrollbar">
        {(['personal', 'experience', 'education', 'skills'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-[110px] py-4 text-[10px] font-black uppercase tracking-tighter transition-all ${
              activeTab === tab ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6">
        {activeTab === 'personal' && (
          <div className="space-y-5">
            <div className="flex gap-5 items-center p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="relative group w-24 h-32 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
                {data.personalInfo.photo ? (
                  <img src={data.personalInfo.photo} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400 italic">
                    <i className="fa-solid fa-camera-retro text-2xl mb-1"></i>
                    <span className="text-[8px] font-black">UPLOAD PHOTO</span>
                  </div>
                )}
                <input type="file" onChange={handlePhotoUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <label className={labelClass}>Nationality</label>
                  <input value={data.personalInfo.nationality || ''} onChange={e => updatePersonal('nationality', e.target.value)} className={inputClass} placeholder="e.g. Cameroonian" />
                </div>
                <div>
                  <label className={labelClass}>Current Location</label>
                  <input value={data.personalInfo.location || ''} onChange={e => updatePersonal('location', e.target.value)} className={inputClass} placeholder="e.g. Douala, Cameroon" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name</label>
                <input value={data.personalInfo.fullName} onChange={e => updatePersonal('fullName', e.target.value)} className={inputClass} placeholder="First Last" />
              </div>
              <div>
                <label className={labelClass}>Phone Number</label>
                <input type="tel" value={data.personalInfo.phone} onChange={e => updatePersonal('phone', e.target.value)} className={inputClass} placeholder="+237 ..." />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Date of Birth</label>
                <input type="date" value={data.personalInfo.dob || ''} onChange={e => updatePersonal('dob', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Gender</label>
                <select value={data.personalInfo.gender || ''} onChange={e => updatePersonal('gender', e.target.value)} className={inputClass}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other / Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Email Address</label>
              <input type="email" value={data.personalInfo.email} onChange={e => updatePersonal('email', e.target.value)} className={inputClass} placeholder="jane.doe@example.com" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Height (cm)</label>
                <input type="number" value={data.personalInfo.height} onChange={e => updatePersonal('height', e.target.value)} className={inputClass} placeholder="e.g. 170" />
              </div>
              <div>
                <label className={labelClass}>Arm Reach (cm)</label>
                <input type="number" value={data.personalInfo.reach} onChange={e => updatePersonal('reach', e.target.value)} className={inputClass} placeholder="e.g. 212" />
              </div>
            </div>

            <div>
              <label className={labelClass}>Professional Summary</label>
              <textarea value={data.personalInfo.summary} onChange={e => updatePersonal('summary', e.target.value)} rows={3} className={inputClass} placeholder="Focus on safety, cultural awareness, and guest service..." />
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-6">
            <button onClick={addExperience} className="w-full py-3 bg-blue-50 text-blue-600 rounded-xl border-2 border-dashed border-blue-200 hover:bg-blue-100 transition-colors font-black text-[10px] uppercase">
              + Add Work History
            </button>
            {data.experiences.map((exp) => (
              <div key={exp.id} className="p-5 border border-slate-200 rounded-2xl relative bg-white shadow-sm hover:border-blue-300 transition-colors">
                <button onClick={() => onChange({...data, experiences: data.experiences.filter(e => e.id !== exp.id)})} className="absolute top-3 right-3 text-slate-300 hover:text-red-500 p-1">
                  <i className="fa-solid fa-circle-xmark"></i>
                </button>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <input placeholder="Airline/Company" className={inputClass} value={exp.company} onChange={e => updateExperience(exp.id, { company: e.target.value })} />
                  <input placeholder="Job Title" className={inputClass} value={exp.role} onChange={e => updateExperience(exp.id, { role: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <input placeholder="Start (e.g. Jan 2020)" className={inputClass} value={exp.startDate} onChange={e => updateExperience(exp.id, { startDate: e.target.value })} />
                  <input placeholder="End (or 'Present')" className={inputClass} value={exp.endDate} onChange={e => updateExperience(exp.id, { endDate: e.target.value })} />
                </div>
                <textarea
                  placeholder="Responsibilities (One bullet per line)..."
                  className={`${inputClass} h-28 mb-3`}
                  value={exp.description.join('\n')}
                  onChange={e => updateExperience(exp.id, { description: e.target.value.split('\n') })}
                />
                <button 
                  onClick={() => handleOptimizeExperience(exp.id)} 
                  disabled={loading || !exp.role} 
                  className="flex items-center gap-2 text-[10px] bg-slate-900 text-white px-4 py-2 rounded-lg font-black uppercase hover:bg-blue-600 disabled:opacity-30 transition-all"
                >
                  {loading ? <i className="fa-solid fa-spinner animate-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
                  Optimize for ATS
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
           <div className="space-y-4">
             <button onClick={() => onChange({ ...data, education: [{ id: window.crypto.randomUUID(), institution: '', degree: '', location: '', graduationDate: '' }, ...data.education] })} className="w-full py-3 bg-slate-50 text-slate-600 rounded-xl border-2 border-dashed border-slate-200 font-black text-[10px] uppercase">
              + Add Qualification
            </button>
            {data.education.map((edu) => (
              <div key={edu.id} className="p-5 border border-slate-200 rounded-2xl bg-white shadow-sm">
                <input placeholder="School/University" className={`${inputClass} mb-3`} value={edu.institution} onChange={e => onChange({ ...data, education: data.education.map(ed => ed.id === edu.id ? { ...ed, institution: e.target.value } : ed) })} />
                <input placeholder="Field of Study / Degree" className={inputClass} value={edu.degree} onChange={e => onChange({ ...data, education: data.education.map(ed => ed.id === edu.id ? { ...ed, degree: e.target.value } : ed) })} />
              </div>
            ))}
           </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>Core Aviation Skills</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {data.skills.map(skill => (
                  <span key={skill.id} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase border border-blue-100 flex items-center gap-2">
                    {skill.name}
                    <button onClick={() => onChange({...data, skills: data.skills.filter(s => s.id !== skill.id)})} className="hover:text-red-500">×</button>
                  </span>
                ))}
              </div>
              <input 
                placeholder="Type and press Enter (e.g. CPR, VIP Service)..."
                className={inputClass}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    const target = e.target as HTMLInputElement;
                    if (target.value.trim()) {
                      onChange({...data, skills: [...data.skills, { id: window.crypto.randomUUID(), name: target.value.trim(), category: 'Hard' }]});
                      target.value = '';
                    }
                  }
                }}
              />
            </div>
            <div>
              <label className={labelClass}>Languages</label>
              {data.languages.map((lang, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                   <input className={inputClass} value={lang.name} onChange={e => {
                      const newLangs = [...data.languages];
                      newLangs[idx].name = e.target.value;
                      onChange({...data, languages: newLangs});
                    }} placeholder="Language" />
                   <select className={`${inputClass} w-40`} value={lang.proficiency} onChange={e => {
                      const newLangs = [...data.languages];
                      newLangs[idx].proficiency = e.target.value;
                      onChange({...data, languages: newLangs});
                    }}>
                     <option>Native</option>
                     <option>Fluent (C2)</option>
                     <option>Advanced (C1)</option>
                     <option>Intermediate (B2)</option>
                     <option>Basic (A1)</option>
                   </select>
                </div>
              ))}
              <button onClick={() => onChange({...data, languages: [...data.languages, { name: '', proficiency: 'Fluent' }]})} className="text-[10px] text-blue-600 font-black uppercase tracking-wider">+ Add Another Language</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CVForm;
