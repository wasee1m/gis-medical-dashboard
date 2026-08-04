import React from 'react';
import { X, ArrowDown, GitBranch, AlertOctagon, CheckCircle2, Navigation, RefreshCw, Calculator } from 'lucide-react';

interface RoutingDiagramModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoutingDiagramModal: React.FC<RoutingDiagramModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950 sticky top-0 z-10">
          <div className="flex items-center space-x-2 space-x-reverse">
            <GitBranch className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-base font-bold text-white">مخطط خوارزمية توجيه الإسعاف وحساب السعة</h2>
              <p className="text-xs text-slate-400">تفريغ وتحويل برمي `routing_algorithm_diagram.png` (Rev 1.0.2)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Flowchart Visualizer */}
        <div className="p-6 space-y-6 text-right">
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-6 relative overflow-hidden">
            {/* Step 1: Calculation Box */}
            <div className="max-w-md mx-auto bg-slate-900 border-2 border-cyan-500/60 p-4 rounded-xl shadow-lg flex items-center space-x-3 space-x-reverse">
              <div className="w-10 h-10 rounded-lg bg-cyan-950 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-800">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-cyan-400 font-bold uppercase">1. Calculate Step</div>
                <div className="text-sm font-bold text-white">Available Beds = Total - Occupied</div>
                <div className="text-xs text-slate-400">حساب عدد الأسرة المتاحة ونسبة الإشغال الكلية</div>
              </div>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-6 h-6 text-slate-500 animate-bounce" />
            </div>

            {/* Step 2: Decision Box (Diamond) */}
            <div className="max-w-sm mx-auto bg-amber-950/60 border-2 border-amber-500 p-5 rounded-2xl shadow-xl text-center space-y-2">
              <div className="text-xs font-mono text-amber-400 font-bold uppercase">2. Decision Box</div>
              <div className="text-base font-bold text-amber-200 dir-ltr font-mono">Occupancy &gt; 90% ?</div>
              <div className="text-xs text-amber-300/80">هل تجاوزت نسبة الإشغال العتبة الحرجة 90%؟</div>
            </div>

            {/* Branches */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Branch YES (RED Path) */}
              <div className="bg-rose-950/40 border-2 border-rose-600/80 p-4 rounded-xl space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-rose-400 border-b border-rose-900/60 pb-2">
                  <span className="flex items-center space-x-1 space-x-reverse">
                    <AlertOctagon className="w-4 h-4" />
                    <span>المسار الأحمر (YES - تجاوز 90%)</span>
                  </span>
                  <span className="bg-rose-900 px-2 py-0.5 rounded text-[10px] text-rose-200">حرج</span>
                </div>

                <div className="bg-rose-900/40 p-3 rounded-lg border border-rose-800 text-xs text-rose-200 space-y-1">
                  <div className="font-bold text-rose-300">Set Status: RED & Trigger Alert</div>
                  <p className="text-[11px] text-rose-200/80">تغيير حالة المنشأة إلى كود أحمر وإرسال إشعار فوري لغرفة السيطرة.</p>
                </div>

                <div className="flex justify-center">
                  <ArrowDown className="w-4 h-4 text-rose-400" />
                </div>

                <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 text-xs text-slate-200 space-y-1">
                  <div className="font-bold text-cyan-300 font-mono">Find Nearest Ambulance via ST_Distance()</div>
                  <p className="text-[11px] text-slate-400">
                    استعلام PostGIS مكاني لإيجاد أقرب سيارة إسعاف متاحة جغرافياً.
                  </p>
                </div>

                <div className="flex justify-center">
                  <ArrowDown className="w-4 h-4 text-rose-400" />
                </div>

                <div className="bg-amber-950 p-3 rounded-lg border border-amber-600 text-xs text-amber-200 space-y-1">
                  <div className="font-bold text-amber-300 flex items-center space-x-1 space-x-reverse">
                    <Navigation className="w-4 h-4" />
                    <span>Assign Route & Dispatch</span>
                  </div>
                  <p className="text-[11px] text-amber-200/80">تحديد المسار وجدولة المهمة لسيارة الإسعاف لتخفيف العبء.</p>
                </div>
              </div>

              {/* Branch NO (GREEN Path) */}
              <div className="bg-emerald-950/40 border-2 border-emerald-600/80 p-4 rounded-xl space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-400 border-b border-emerald-900/60 pb-2">
                    <span className="flex items-center space-x-1 space-x-reverse">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>المسار الأزرق (NO - تحت 90%)</span>
                    </span>
                    <span className="bg-emerald-900 px-2 py-0.5 rounded text-[10px] text-emerald-200">آمن</span>
                  </div>

                  <div className="bg-emerald-900/40 p-4 rounded-lg border border-emerald-800 text-xs text-emerald-200 space-y-1 mt-4">
                    <div className="font-bold text-emerald-300">Set Status: GREEN</div>
                    <p className="text-[11px] text-emerald-200/80">
                      المنشأة تعمل في النطاق الآمن. لا يتطلب الأمر إرسال توجيه إسعاف آلي.
                    </p>
                  </div>
                </div>

                {/* Explanation of Feedback Loop */}
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs text-slate-400 space-y-1">
                  <div className="font-bold text-slate-200 flex items-center space-x-1 space-x-reverse">
                    <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                    <span>حلقة التغذية الراجعة (Feedback Loop)</span>
                  </div>
                  <p className="text-[10px]">
                    يتم إعادة حساب السعة دورياً كل 30 ثانية أو عند ورود حدث جديد، وتعود الحلقة تلقائياً إلى صندوق Calculate باليد اليسرى.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Ambiguity Resolution Explanations */}
          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-2 text-xs">
            <h4 className="font-bold text-amber-400 text-sm">تفسيرات الغموض والتناقضات المعتمدة (القسم 8 و 10):</h4>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li>
                <strong>علامة X الملغاة:</strong> مسار GREEN المستقل لا يستدعي التوجيه المباشر بل يكتفي بالعودة للحلقة الدورية العامة.
              </li>
              <li>
                <strong>توجيه الإسعاف:</strong> عملية <span className="text-amber-300 font-mono">Assign Route & Dispatch</span> تُستدعى حصراً عند الكود الأحمر لحالات الطوارئ.
              </li>
              <li>
                <strong>حساب المسافة:</strong> يعتمد استعلام PostGIS دالة <span className="text-cyan-300 font-mono">ST_Distance()</span> حساب المسافة القوسية الدقيقة على سطح الأرض.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
