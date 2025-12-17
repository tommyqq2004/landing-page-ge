import React, { useEffect, useState } from 'react';
import { Loader2, Wand2 } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    "正在分析課程賣點...",
    "AI 正在撰寫高轉化率文案...",
    "優化版面設計與排版...",
    "生成學生見證區塊...",
    "即將完成！"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 800);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-75"></div>
        <div className="relative bg-white p-4 rounded-full shadow-xl border border-blue-100">
           <Wand2 className="w-12 h-12 text-blue-600 animate-pulse" />
        </div>
      </div>
      
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Loader2 className="animate-spin" />
        AI 生成中
      </h2>
      
      <div className="w-64 h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
        <div 
          className="h-full bg-blue-600 transition-all duration-500 ease-out"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>
      
      <p className="text-gray-500 font-medium animate-fade-in text-center h-6">
        {steps[step]}
      </p>
    </div>
  );
};

export default LoadingScreen;