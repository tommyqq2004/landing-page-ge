import React from 'react';
import { LandingPageData, TemplateStyle } from '../types';
import { CheckCircle2, Star, Clock, ArrowRight, Quote, BookOpen, GraduationCap, MonitorPlay, List } from 'lucide-react';

interface GeneratedPageProps {
  data: LandingPageData;
  onEdit: () => void;
}

const GeneratedPage: React.FC<GeneratedPageProps> = ({ data, onEdit }) => {
  
  // Image Resources
  const IMAGES = {
    // Professional female teacher
    tutor: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop", 
    // Successful student jumping/happy
    success: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop",
    // Classroom/Teaching shots
    classroom: [
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop"
    ],
    avatars: [
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop"
    ]
  };

  const BOOKING_URL = "https://consultation.tunglamlee.com/trial-form";
  const CTA_TEXT = "立即填寫表格預約";

  // Theme Helpers
  const getThemeClasses = () => {
    switch(data.themeColor) {
      case 'emerald': return { bg: 'bg-emerald-600', text: 'text-emerald-600', light: 'bg-emerald-50', border: 'border-emerald-200', btn: 'bg-emerald-600 hover:bg-emerald-700' };
      case 'rose': return { bg: 'bg-rose-600', text: 'text-rose-600', light: 'bg-rose-50', border: 'border-rose-200', btn: 'bg-rose-600 hover:bg-rose-700' };
      case 'violet': return { bg: 'bg-violet-600', text: 'text-violet-600', light: 'bg-violet-50', border: 'border-violet-200', btn: 'bg-violet-600 hover:bg-violet-700' };
      default: return { bg: 'bg-blue-600', text: 'text-blue-600', light: 'bg-blue-50', border: 'border-blue-200', btn: 'bg-blue-600 hover:bg-blue-700' };
    }
  };

  const theme = getThemeClasses();

  // --- TEMPLATE COMPONENTS ---

  // 1. Classic Template (Original)
  const ClassicTemplate = () => (
    <>
      {/* Hero */}
      <header className="relative py-20 lg:py-32 overflow-hidden">
        <div className={`absolute inset-0 opacity-10 ${theme.bg} pointer-events-none`}></div>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.light} ${theme.text} text-sm font-bold tracking-wide`}>
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.bg}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${theme.bg}`}></span>
              </span>
              現在報名，即享試堂優惠
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {data.headline}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {data.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={`px-8 py-4 ${theme.btn} text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 transform hover:-translate-y-1 transition-all text-center flex items-center justify-center gap-2`}>
                {CTA_TEXT}
                <ArrowRight size={20} />
              </a>
              <div className="flex items-center gap-4 px-6 py-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex -space-x-2">
                   {IMAGES.avatars.slice(0, 4).map((src, i) => (
                     <img key={i} className="w-8 h-8 rounded-full border-2 border-white object-cover" src={src} alt="student" />
                   ))}
                </div>
                <div className="text-sm">
                    <div className="font-bold">500+ 學生信賴</div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative hidden md:block">
             <div className={`absolute top-0 right-0 w-72 h-72 ${theme.bg} rounded-full opacity-20 filter blur-3xl animate-pulse`}></div>
             <img 
               src={IMAGES.success} 
               alt="Successful Student" 
               className="relative rounded-3xl shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500 z-10 object-cover aspect-square w-full"
             />
             <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl z-20 flex items-center gap-3">
               <div className={`p-2 rounded-full ${theme.light} ${theme.text}`}>
                 <BookOpen size={24} />
               </div>
               <div>
                 <p className="text-xs text-gray-500 font-bold uppercase">課程</p>
                 <p className="font-bold text-gray-900">{data.courseTitle}</p>
               </div>
             </div>
          </div>
        </div>
      </header>

      {/* Tutor */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">由資深導師 {data.tutorName} 親自任教</h2>
            <div className={`h-1 w-20 ${theme.bg} mx-auto rounded-full`}></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 space-y-6">
               <h3 className="text-2xl font-bold text-gray-900">為什麼選擇這個課程？</h3>
               <p className="text-gray-600 leading-loose">
                 {data.teachingPhilosophy}
               </p>
               
               <div className="space-y-4 pt-4">
                 {data.achievements.map((item, idx) => (
                   <div key={idx} className="flex items-center gap-3">
                     <CheckCircle2 className={`${theme.text}`} size={24} />
                     <span className="font-medium text-gray-800">{item}</span>
                   </div>
                 ))}
               </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                <div className={`absolute inset-0 ${theme.bg} rounded-full opacity-10 transform translate-x-4 translate-y-4`}></div>
                <img 
                  src={IMAGES.tutor} 
                  alt="Tutor Portrait" 
                  className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-white shadow-xl relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Intro Section (Classic) */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="relative">
                <div className={`absolute -top-4 -left-4 w-full h-full ${theme.light} rounded-2xl`}></div>
                <img 
                  src={IMAGES.classroom[0]} 
                  alt="Classroom" 
                  className="rounded-2xl shadow-xl relative z-10 w-full object-cover h-[400px]"
                />
             </div>
             <div>
                <h2 className="text-3xl font-bold mb-6">課程詳細介紹</h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {data.courseIntro}
                </p>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                   <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                     <List size={20} className={theme.text} />
                     課程大綱
                   </h3>
                   <ul className="space-y-3">
                     {data.syllabus.map((item, i) => (
                       <li key={i} className="flex items-start gap-3">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${theme.bg} flex-shrink-0`}></span>
                          <span className="text-gray-700">{item}</span>
                       </li>
                     ))}
                   </ul>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">學生真實見證</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.testimonials.map((t, idx) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative">
                <Quote className={`absolute top-6 right-6 ${theme.text} opacity-20`} size={40} />
                <div className="flex gap-1 mb-4">
                   {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-gray-600 mb-6 relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-3 border-t pt-4">
                  <img src={IMAGES.avatars[idx % IMAGES.avatars.length]} className="w-10 h-10 rounded-full object-cover" alt={t.name} />
                  <div>
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className={`text-xs font-bold ${theme.text}`}>{t.score}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  // 2. Modern Template (Dark Mode Header, Sharp Cards)
  const ModernTemplate = () => (
    <>
      <header className={`relative py-24 ${theme.bg} text-white overflow-hidden`}>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="uppercase tracking-widest text-xs font-bold mb-4 opacity-80">{data.courseTitle}</div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">{data.headline}</h1>
            <p className="text-xl opacity-90 mb-8 border-l-4 border-white pl-4">{data.subheadline}</p>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="inline-block bg-white text-gray-900 font-bold px-10 py-4 text-lg hover:bg-gray-100 transition-colors shadow-2xl">
              {CTA_TEXT}
            </a>
          </div>
          <div className="relative">
             <div className="absolute -inset-4 border-2 border-white opacity-20 z-0"></div>
             {/* Removed grayscale here */}
             <img src={IMAGES.success} alt="Success" className="relative z-10 shadow-2xl w-full h-auto object-cover transition-all duration-700" />
          </div>
        </div>
      </header>

      <section className="py-24 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
           <div className="bg-white p-8 md:p-12 shadow-xl flex flex-col md:flex-row gap-12 items-center">
              {/* Removed grayscale here */}
              <img src={IMAGES.tutor} className="w-48 h-48 object-cover" alt="Tutor" />
              <div className="flex-1">
                 <h2 className="text-2xl font-bold uppercase tracking-wide mb-4 text-gray-400">Tutor</h2>
                 <h3 className="text-3xl font-bold mb-6">{data.tutorName}</h3>
                 <p className="text-gray-600 mb-6">{data.teachingPhilosophy}</p>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {data.achievements.map((item, i) => (
                      <div key={i} className="bg-gray-50 p-3 text-sm font-bold border-l-2 border-gray-900">{item}</div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Course Intro (Modern) */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
            <div>
               <h2 className="text-4xl font-extrabold mb-8 uppercase">Course Details</h2>
               <p className="text-lg text-gray-600 mb-8 font-light leading-relaxed border-l-4 border-black pl-6">
                  {data.courseIntro}
               </p>
               <div className="grid grid-cols-1 gap-4">
                  {data.syllabus.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 hover:bg-black hover:text-white transition-all group cursor-default">
                       <span className="font-bold text-2xl text-gray-300 group-hover:text-white">0{i+1}</span>
                       <span className="font-bold">{item}</span>
                    </div>
                  ))}
               </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src={IMAGES.classroom[0]} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" alt="Class 1" />
               <img src={IMAGES.classroom[1]} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 mt-8" alt="Class 2" />
            </div>
         </div>
      </section>

      <section className="py-24 bg-gray-50">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-extrabold mb-12 text-center uppercase">Success Stories</h2>
            <div className="grid md:grid-cols-3 gap-0 border border-gray-200 bg-white">
              {data.testimonials.map((t, idx) => (
                <div key={idx} className="p-10 border border-gray-100 hover:bg-gray-50 transition-colors">
                   <div className="flex items-center gap-4 mb-6">
                      {/* Removed grayscale here */}
                      <img src={IMAGES.avatars[idx % IMAGES.avatars.length]} className="w-12 h-12" alt={t.name} />
                      <div>
                        <div className="font-bold">{t.name}</div>
                        <div className="text-xs uppercase tracking-wide text-gray-500">{t.score}</div>
                      </div>
                   </div>
                   <p className="text-gray-600 italic">"{t.text}"</p>
                </div>
              ))}
            </div>
         </div>
      </section>
    </>
  );

  // 3. Minimal Template (Clean, Centered, Serif)
  const MinimalTemplate = () => (
    <>
      <header className="py-32 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
           <p className={`text-sm font-medium tracking-[0.2em] uppercase mb-6 ${theme.text}`}>{data.courseTitle}</p>
           <h1 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-8 leading-tight">{data.headline}</h1>
           <p className="text-lg text-gray-500 mb-10 font-light">{data.subheadline}</p>
           <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={`inline-block px-10 py-3 border ${theme.border} ${theme.text} hover:bg-gray-50 transition-colors rounded-full uppercase text-xs tracking-widest font-bold`}>
             {CTA_TEXT}
           </a>
        </div>
        <div className="mt-16 max-w-5xl mx-auto px-6">
           <img src={IMAGES.success} className="w-full h-[400px] object-cover rounded-2xl shadow-sm" alt="Hero" />
        </div>
      </header>

      <section className="py-24 bg-[#fafafa]">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <img src={IMAGES.tutor} className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-sm" alt="Tutor" />
            <h2 className="text-2xl font-serif mb-6">關於 {data.tutorName}</h2>
            <p className="text-gray-600 leading-8 font-light mb-10">{data.teachingPhilosophy}</p>
            <div className="flex flex-wrap justify-center gap-6">
               {data.achievements.map((item, i) => (
                 <span key={i} className="text-sm text-gray-400 font-medium px-4 py-2 bg-white rounded-full shadow-sm">{item}</span>
               ))}
            </div>
         </div>
      </section>

      {/* Course Intro (Minimal) */}
      <section className="py-24">
         <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-2xl font-serif mb-6">課程內容</h2>
               <div className="w-16 h-1 bg-gray-200 mx-auto"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-start">
               <div>
                  <p className="text-gray-600 leading-8 font-light mb-8 text-lg">
                     {data.courseIntro}
                  </p>
                  <ul className="space-y-4">
                     {data.syllabus.map((item, i) => (
                       <li key={i} className="flex gap-4 items-baseline pb-4 border-b border-gray-100">
                          <span className={`font-serif italic ${theme.text}`}>0{i+1}.</span>
                          <span className="text-gray-800">{item}</span>
                       </li>
                     ))}
                  </ul>
               </div>
               <div className="space-y-6">
                  <img src={IMAGES.classroom[1]} className="w-full aspect-video object-cover rounded-sm shadow-sm" alt="Class" />
               </div>
            </div>
         </div>
      </section>

      <section className="py-24 bg-[#fafafa]">
         <div className="max-w-4xl mx-auto px-6">
            <div className="space-y-12">
               {data.testimonials.map((t, idx) => (
                 <div key={idx} className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <img src={IMAGES.avatars[idx % IMAGES.avatars.length]} className="w-16 h-16 rounded-xl object-cover" alt="User" />
                    <div>
                       <p className="text-lg font-serif text-gray-800 mb-2">"{t.text}"</p>
                       <p className="text-sm text-gray-400">— {t.name}, {t.score}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 overflow-x-hidden">
      
      {/* Edit Mode Header */}
      <div className="bg-gray-900 text-white p-3 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <span className="text-sm font-medium opacity-80 flex items-center gap-2">
           <MonitorPlay size={16} /> 預覽模式: {data.template === 'modern' ? '現代活力' : data.template === 'minimal' ? '簡約清新' : '專業穩重'}
        </span>
        <button 
          onClick={onEdit}
          className="px-4 py-1.5 bg-white text-gray-900 text-sm font-bold rounded hover:bg-gray-200 transition-colors"
        >
          返回編輯
        </button>
      </div>

      {/* Render Template Body */}
      {data.template === 'classic' && <ClassicTemplate />}
      {data.template === 'modern' && <ModernTemplate />}
      {data.template === 'minimal' && <MinimalTemplate />}

      {/* Shared CTA Section (Adapted style per template) */}
      <section id="booking" className={`py-20 ${data.template === 'minimal' ? 'bg-white text-gray-900 border-t' : `${theme.bg} text-white`}`}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">準備好提升成績了嗎？</h2>
          <p className={`text-xl opacity-90 mb-10 max-w-2xl mx-auto ${data.template === 'minimal' ? 'text-gray-500' : ''}`}>
            名額有限，立即預約試堂，親身體驗高效學習法。
          </p>
          
          <div className={`${data.template === 'modern' ? 'bg-gray-900 text-white border border-gray-800' : 'bg-white text-gray-800'} rounded-2xl p-8 md:p-10 shadow-2xl max-w-lg mx-auto`}>
             <div className={`flex justify-between items-end mb-6 border-b pb-6 ${data.template === 'modern' ? 'border-gray-800' : 'border-gray-100'}`}>
                <div className="text-left">
                   <p className="text-gray-500 text-sm mb-1 line-through">原價 HK${data.originalPrice}</p>
                   <div className="flex items-baseline gap-1">
                     <span className="text-sm font-bold">HK$</span>
                     <span className={`text-4xl font-bold ${data.template === 'modern' ? 'text-white' : theme.text}`}>{data.price}</span>
                     <span className="text-gray-500 font-medium">/ 試堂</span>
                   </div>
                </div>
                <div className={`px-3 py-1 rounded-full ${data.template === 'modern' ? 'bg-white text-black' : `${theme.light} ${theme.text}`} text-xs font-bold`}>
                  限時優惠
                </div>
             </div>
             
             <ul className="space-y-3 mb-8 text-left">
               <li className="flex items-center gap-2 text-sm">
                 <CheckCircle2 size={16} className="text-green-500" />
                 包含 1 小時精華課堂
               </li>
               <li className="flex items-center gap-2 text-sm">
                 <CheckCircle2 size={16} className="text-green-500" />
                 獨家筆記一份
               </li>
               <li className="flex items-center gap-2 text-sm">
                 <CheckCircle2 size={16} className="text-green-500" />
                 個人能力評估
               </li>
             </ul>

             <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={`w-full py-4 ${data.template === 'modern' ? 'bg-white text-black hover:bg-gray-200' : `${theme.btn} text-white`} font-bold rounded-xl shadow-lg hover:brightness-110 transition-all flex justify-center items-center gap-2`}>
               {CTA_TEXT}
               <ArrowRight size={18} />
             </a>
             <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center gap-1">
               <Clock size={12} />
               通常在 1 小時內回覆
             </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} {data.tutorName} Education. All rights reserved.</p>
        <p className="mt-2 opacity-50">Generated by EduPage AI</p>
      </footer>

    </div>
  );
};

export default GeneratedPage;