import React, { useState } from 'react';
import { LandingPageData, TemplateStyle } from '../types';
import { Sparkles, Plus, Trash2, Layout, LayoutTemplate, MonitorPlay, Zap, Cpu, Globe, BookOpen } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: LandingPageData) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<LandingPageData>({
    tutorName: 'Miss Sarah',
    courseTitle: 'DSE 英文科 5** 衝刺班',
    headline: '只需 3 個月，掌握取分關鍵，英文成績由 Level 3 衝上 5**',
    subheadline: '由前閱卷員親自任教，獨家拆解 2024 最新考試題型，助你輕鬆入讀心儀大學。',
    teachingPhilosophy: '我不相信死記硬背。我的教學法著重於邏輯拆解與思維訓練。我們會針對學生的常犯錯誤進行分析，並提供獨家「萬用句式庫」，讓你無論面對什麼題目都能揮灑自如。',
    courseIntro: '本課程專為希望在短期內大幅提升成績的學生設計。我們將深入淺出地講解試卷一至卷四的各項得分技巧，並配合大量模擬試題與實戰演練，確保你能熟悉考試節奏，在試場上發揮最佳水準。',
    syllabus: ['Paper 1: 閱讀理解長難句拆解', 'Paper 2: 5** 作文萬用框架與詞彙', 'Paper 3: 聆聽陷阱位分析與速記法', 'Paper 4: 小組討論思維擴展訓練'],
    achievements: ['超過 10 年教學經驗', '曾任 DSE 閱卷員', '90% 學生考獲 Level 5 或以上'],
    testimonials: [
      { id: '1', name: '王小明', text: '上完 Miss Sarah 的堂之後，我終於明白作文的邏輯，不再是亂寫一通！', score: 'DSE 5*' },
      { id: '2', name: '李美華', text: '原本我很怕英文聆聽，但在堂上學到的技巧真的很有用，現在信心大增。', score: 'Level 5' },
      { id: '3', name: '張偉傑', text: 'Miss Sarah 的筆記超級實用，命中了很多考試題目，絕對物超所值。', score: 'DSE 5' },
    ],
    price: '500',
    originalPrice: '1200',
    themeColor: 'blue',
    template: 'classic',
  });

  const [newAchievement, setNewAchievement] = useState('');
  const [newSyllabusItem, setNewSyllabusItem] = useState('');

  const handleAchievementAdd = () => {
    if (newAchievement.trim()) {
      setFormData({
        ...formData,
        achievements: [...formData.achievements, newAchievement.trim()],
      });
      setNewAchievement('');
    }
  };

  const handleAchievementDelete = (index: number) => {
    const newAchievements = formData.achievements.filter((_, i) => i !== index);
    setFormData({ ...formData, achievements: newAchievements });
  };

  const handleSyllabusAdd = () => {
    if (newSyllabusItem.trim()) {
      setFormData({
        ...formData,
        syllabus: [...formData.syllabus, newSyllabusItem.trim()],
      });
      setNewSyllabusItem('');
    }
  };

  const handleSyllabusDelete = (index: number) => {
    const newSyllabus = formData.syllabus.filter((_, i) => i !== index);
    setFormData({ ...formData, syllabus: newSyllabus });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const templates: { id: TemplateStyle; name: string; desc: string; icon: any }[] = [
    { id: 'classic', name: '專業穩重 (Classic)', desc: '經典佈局，適合大多數專業導師', icon: Layout },
    { id: 'modern', name: '現代活力 (Modern)', desc: '高對比度，深色背景，適合年輕市場', icon: MonitorPlay },
    { id: 'minimal', name: '簡約清新 (Minimal)', desc: '留白設計，強調內容，高雅大方', icon: LayoutTemplate },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 py-10 px-4 font-sans selection:bg-cyan-500 selection:text-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center p-3 bg-slate-900/50 rounded-2xl border border-slate-700 backdrop-blur-sm mb-6 shadow-lg shadow-cyan-900/20 max-w-full">
               <Cpu className="w-8 h-8 text-cyan-400 mr-2 flex-shrink-0" />
               <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight text-center">
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">27X7</span> 專為教育行業而設的銷售頁AI生成器
               </h1>
            </div>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              輸入課程關鍵資訊，AI 為你生成高轉化率銷售頁
            </p>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>
          
          <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-10">
            
            {/* Template Selection */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Globe size={18} />
                </div>
                <h2 className="text-xl font-bold text-white">1. 選擇設計風格</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, template: t.id })}
                    className={`group relative flex flex-col items-center p-6 border rounded-xl transition-all duration-300 ${
                      formData.template === t.id
                        ? 'bg-slate-800 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                        : 'bg-slate-900/50 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
                    }`}
                  >
                    <div className={`p-3 rounded-full mb-4 transition-colors ${
                      formData.template === t.id ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500 group-hover:text-slate-300'
                    }`}>
                      <t.icon size={28} />
                    </div>
                    <span className={`font-bold mb-2 ${formData.template === t.id ? 'text-white' : 'text-slate-300'}`}>{t.name}</span>
                    <span className="text-xs text-center text-slate-500">{t.desc}</span>
                    
                    {formData.template === t.id && (
                      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Basic Info */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                 <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <Zap size={18} />
                </div>
                <h2 className="text-xl font-bold text-white">2. 基本資訊</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">導師名稱</label>
                  <input
                    type="text"
                    value={formData.tutorName}
                    onChange={(e) => setFormData({ ...formData, tutorName: e.target.value })}
                    className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">課程名稱</label>
                  <input
                    type="text"
                    value={formData.courseTitle}
                    onChange={(e) => setFormData({ ...formData, courseTitle: e.target.value })}
                    className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">吸引人的標題 (Headline)</label>
                <input
                  type="text"
                  value={formData.headline}
                  onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                  className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                  placeholder="e.g. 30天內讓你的成績突飛猛進"
                  required
                />
              </div>

               <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">副標題 (Sub-headline)</label>
                <textarea
                  value={formData.subheadline}
                  onChange={(e) => setFormData({ ...formData, subheadline: e.target.value })}
                  className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                  rows={2}
                  required
                />
              </div>
            </section>

            {/* Content Info */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                 <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400">
                  <LayoutTemplate size={18} />
                </div>
                <h2 className="text-xl font-bold text-white">3. 導師與成就</h2>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">導師介紹 / 教學理念</label>
                <textarea
                  value={formData.teachingPhilosophy}
                  onChange={(e) => setFormData({ ...formData, teachingPhilosophy: e.target.value })}
                  className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                  rows={4}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">主要成就 (Achievements)</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newAchievement}
                    onChange={(e) => setNewAchievement(e.target.value)}
                    className="flex-1 p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                    placeholder="輸入成就後按新增..."
                  />
                  <button
                    type="button"
                    onClick={handleAchievementAdd}
                    className="px-6 py-2 bg-slate-700 text-slate-200 rounded-lg hover:bg-slate-600 border border-slate-600 transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <ul className="space-y-2">
                  {formData.achievements.map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <span className="text-slate-300">{item}</span>
                      <button type="button" onClick={() => handleAchievementDelete(idx)} className="text-slate-500 hover:text-red-400 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Course Intro Info (New Section) */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                 <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                  <BookOpen size={18} />
                </div>
                <h2 className="text-xl font-bold text-white">4. 課程介紹與大綱</h2>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">課程詳細介紹 (Course Intro)</label>
                <textarea
                  value={formData.courseIntro}
                  onChange={(e) => setFormData({ ...formData, courseIntro: e.target.value })}
                  className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                  rows={4}
                  placeholder="簡介課程內容、適合對象..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">課程大綱 / 重點 (Syllabus)</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSyllabusItem}
                    onChange={(e) => setNewSyllabusItem(e.target.value)}
                    className="flex-1 p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                    placeholder="輸入課程重點後按新增..."
                  />
                  <button
                    type="button"
                    onClick={handleSyllabusAdd}
                    className="px-6 py-2 bg-slate-700 text-slate-200 rounded-lg hover:bg-slate-600 border border-slate-600 transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <ul className="space-y-2">
                  {formData.syllabus.map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <span className="text-slate-300">{item}</span>
                      <button type="button" onClick={() => handleSyllabusDelete(idx)} className="text-slate-500 hover:text-red-400 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Pricing & Style */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                 <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400">
                  <Layout size={18} />
                </div>
                <h2 className="text-xl font-bold text-white">5. 試堂與主題色</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">試堂優惠價 ($)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">原價 ($)</label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-3">主題色系</label>
                <div className="flex gap-4">
                  {[
                    { value: 'blue', class: 'bg-blue-500' },
                    { value: 'emerald', class: 'bg-emerald-500' },
                    { value: 'rose', class: 'bg-rose-500' },
                    { value: 'violet', class: 'bg-violet-500' }
                  ].map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, themeColor: color.value as any })}
                      className={`w-12 h-12 rounded-full ${color.class} transition-all duration-300 ${
                        formData.themeColor === color.value 
                        ? 'ring-4 ring-offset-4 ring-offset-slate-900 ring-cyan-500 scale-110' 
                        : 'hover:scale-105 ring-0 ring-offset-0'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </section>

            <button
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-900/50 hover:shadow-cyan-900/50 hover:brightness-110 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-xl"
            >
              <Sparkles size={24} />
              立即 AI 生成頁面
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InputForm;