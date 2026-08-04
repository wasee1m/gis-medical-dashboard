import React, { useState } from 'react';
import { X, Sparkles, AlertTriangle, Flame, ShieldAlert, ThermometerSun, Truck } from 'lucide-react';
import { Governorate } from '../types';
import { GOVERNORATES_LIST } from '../data/syrianMedicalData';

interface AiDisasterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerScenario: (governorate: Governorate, description: string) => void;
}

export const AiDisasterModal: React.FC<AiDisasterModalProps> = ({
  isOpen,
  onClose,
  onTriggerScenario
}) => {
  const [selectedGovernorate, setSelectedGovernorate] = useState<Governorate>('دمشق');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  if (!isOpen) return null;

  const presetScenarios = [
    {
      title: 'حادث سير جماعي على الطريق السريع',
      governorate: 'ريف دمشق' as Governorate,
      icon: Truck,
      description: 'تصادم تسلسلي لحافلات على طريق أوتستراد دمشق - حمص يتطلب استجابة طوارئ عاجلة ونقل 25 مصاب.'
    },
    {
      title: 'حالات اختناق وإجهاد حراري',
      governorate: 'دير الزور' as Governorate,
      icon: ThermometerSun,
      description: 'موجة حر قياسية في المحافظات الشرقية ترفع حالات التجفاف والإجهاد الحراري وتتسبب في إشغال كامل لأسرة الطوارئ.'
    },
    {
      title: 'استجابة حرائق الغابات والإنقاذ',
      governorate: 'اللاذقية' as Governorate,
      icon: Flame,
      description: 'حالة استنفار لمشفيات اللاذقية لاستقبال حالات الاختناق والحروق وتوجيه وحدات الإسعاف المتاحة.'
    },
    {
      title: 'ضغط إصابات مفاجئ واكتظاظ',
      governorate: 'حلب' as Governorate,
      icon: ShieldAlert,
      description: 'ارتفاع مفاجئ في مراجعي مشفى حلب الجامعي وتجاوز عتبة الإشغال الآمنة (كود أحمر 96%).'
    }
  ];

  const handleRunPreset = (gov: Governorate, desc: string) => {
    onTriggerScenario(gov, desc);
    onClose();
  };

  const handleRunCustom = () => {
    if (!customPrompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      onTriggerScenario(selectedGovernorate, customPrompt.trim());
      setIsGenerating(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950 sticky top-0 z-10">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <div>
              <h2 className="text-base font-bold text-white">محاكاة سيناريوهات الطوارئ والأزمات (AI Scenario Engine)</h2>
              <p className="text-xs text-slate-400">توليد أحداث طارئة عشوائية واختبار استجابة خوارزمية التوجيه الآلي</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-right text-xs">
          {/* Preset Scenarios */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200">اختر سيناريو طوارئ جاهز للتطبيق الفوري:</h4>
            <div className="grid grid-cols-1 gap-2.5">
              {presetScenarios.map((sc, idx) => {
                const IconComponent = sc.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => handleRunPreset(sc.governorate, sc.description)}
                    className="bg-slate-950 p-3 rounded-xl border border-slate-800 hover:border-purple-500/70 hover:bg-slate-900 cursor-pointer transition-all space-y-1 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 space-x-reverse font-bold text-purple-300 group-hover:text-purple-200">
                        <IconComponent className="w-4 h-4 text-purple-400" />
                        <span>{sc.title}</span>
                      </div>
                      <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                        محافظة {sc.governorate}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">{sc.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom Scenario Builder */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="font-bold text-purple-300 flex items-center space-x-1.5 space-x-reverse">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>توليد سيناريو مخصص عبر نموذج الذكاء الاصطناعي:</span>
            </h4>

            <div className="space-y-1">
              <label className="text-slate-400 text-[11px]">حدد المحافظة المستهدفة بالحدث:</label>
              <select
                value={selectedGovernorate}
                onChange={(e) => setSelectedGovernorate(e.target.value as Governorate)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 p-2 rounded-lg text-xs focus:outline-none focus:border-purple-500"
              >
                {GOVERNORATES_LIST.map((gov) => (
                  <option key={gov} value={gov}>
                    محافظة {gov}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 text-[11px]">وصف حادث الطوارئ:</label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="أدخل وصفاً للحدث الطارئ (مثال: ارتفاع عدد مراجعي قسم الإسعاف بمشفى المواساة بسبب انقطاع التيار والتلوث...)"
                rows={3}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 p-2.5 rounded-lg text-xs focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              onClick={handleRunCustom}
              disabled={isGenerating || !customPrompt.trim()}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center space-x-2 space-x-reverse transition-all shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGenerating ? 'جاري توليد سيناريو الأزمة وتطبيقه...' : 'تطبيق سيناريو الأزمة على المحافظة'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
