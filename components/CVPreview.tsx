
import React from 'react';
import { CVData } from '../types';

interface CVPreviewProps {
  data: CVData;
}

const CVPreview: React.FC<CVPreviewProps> = ({ data }) => {
  // Helper to format date as 05 Feb 2002
  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    const day = date.getDate().toString().padStart(2, '0');
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day} ${month} ${year}`;
  };

  return (
    <div className="cv-preview text-slate-800">
      {/* Header with Name and Photo */}
      <div className="flex justify-between items-start mb-6 border-b-2 border-slate-900 pb-5">
        <div className="flex-1 pr-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 uppercase mb-2 leading-none">
            {data.personalInfo.fullName || "Your Full Name"}
          </h1>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-slate-600 font-bold mb-4">
            {data.personalInfo.email && <span className="flex items-center"><i className="fa-solid fa-envelope mr-1.5 text-blue-600 text-[11px]"></i>{data.personalInfo.email}</span>}
            {data.personalInfo.phone && <span className="flex items-center"><i className="fa-solid fa-phone mr-1.5 text-blue-600 text-[11px]"></i>{data.personalInfo.phone}</span>}
            {data.personalInfo.location && <span className="flex items-center"><i className="fa-solid fa-location-dot mr-1.5 text-blue-600 text-[11px]"></i>{data.personalInfo.location}</span>}
          </div>
          
          {/* Industry Stats Grid - Slightly increased for legibility */}
          <div className="flex flex-wrap gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
            {data.personalInfo.nationality && <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">Nationality: {data.personalInfo.nationality}</span>}
            {data.personalInfo.dob && <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">DOB: {formatDate(data.personalInfo.dob)}</span>}
            {data.personalInfo.gender && <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">Gender: {data.personalInfo.gender}</span>}
            {data.personalInfo.height && <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">Height: {data.personalInfo.height}cm</span>}
            {data.personalInfo.reach && <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">Reach: {data.personalInfo.reach}cm</span>}
          </div>
        </div>
        
        {/* Photo Container */}
        <div className="relative flex-shrink-0">
          <div className="w-24 h-32 bg-slate-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
            {data.personalInfo.photo ? (
              <img src={data.personalInfo.photo} className="w-full h-full object-cover" alt="Profile" />
            ) : (
              <i className="fa-solid fa-user text-slate-300 text-4xl"></i>
            )}
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 border-t-2 border-r-2 border-blue-600 rounded-tr-sm"></div>
        </div>
      </div>

      {/* Summary Section - Optimized to 12px */}
      <section className="mb-6">
        <h2 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.3em] mb-2 pb-1">Professional Profile</h2>
        <p className="text-[12px] text-slate-700 leading-relaxed text-justify">
          {data.personalInfo.summary || "Bilingual hospitality professional dedicated to ensuring passenger safety and delivering world-class service. Expert in managing cabin safety protocols while maintaining a premium guest environment for international carriers."}
        </p>
      </section>

      {/* Work Experience Section */}
      <section className="mb-8">
        <h2 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.3em] mb-3 pb-1">Professional Experience</h2>
        <div className="space-y-5">
          {data.experiences.length > 0 ? data.experiences.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-slate-900 text-[13px] uppercase">{exp.role}</h3>
                <span className="text-[10px] text-slate-500 font-bold">{exp.startDate} — {exp.current ? 'PRESENT' : exp.endDate}</span>
              </div>
              <p className="text-[11px] font-bold text-blue-800/70 mb-2 italic uppercase tracking-tight">{exp.company}</p>
              <ul className="list-disc ml-4 text-[12px] text-slate-700 space-y-1.5">
                {exp.description.filter(p => p.trim() !== "").map((point, i) => (
                  <li key={i} className="pl-1 leading-snug">{point}</li>
                ))}
              </ul>
            </div>
          )) : (
            <div className="py-8 text-center border-2 border-dashed border-slate-100 rounded-lg">
              <p className="text-slate-300 text-[11px] font-bold uppercase tracking-widest italic">Experience details will appear here</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer Info Grid */}
      <div className="grid grid-cols-2 gap-12 border-t-2 border-slate-900 pt-6 mt-4">
        <div>
          <h2 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.3em] mb-3 pb-1">Core Skills</h2>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((skill) => (
              <span key={skill.id} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-1 rounded font-bold border border-slate-200 uppercase tracking-tighter">
                {skill.name}
              </span>
            ))}
          </div>
          
          <h2 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.3em] mt-6 mb-2">Languages</h2>
          <div className="space-y-1">
            {data.languages.map((lang, idx) => (
              <p key={idx} className="text-[11.5px] text-slate-800">
                <span className="font-extrabold uppercase text-[10px]">{lang.name}</span> 
                <span className="text-slate-300 mx-1.5">|</span> 
                {lang.proficiency}
              </p>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.3em] mb-3 pb-1">Education</h2>
          <div className="space-y-4">
            {data.education.length > 0 ? data.education.map((edu) => (
              <div key={edu.id}>
                <p className="text-[12px] font-extrabold text-slate-900 uppercase leading-tight">{edu.degree}</p>
                <p className="text-[10.5px] text-slate-500 font-bold italic">{edu.institution}</p>
              </div>
            )) : (
              <p className="text-[11px] text-slate-300 italic">No education history added yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVPreview;
