import React from 'react';
import { Truck, Navigation, CheckCircle, Clock } from 'lucide-react';
import { DispatchEvent, Ambulance } from '../types';

interface DispatchLogPanelProps {
  dispatchLogs: DispatchEvent[];
  ambulances: Ambulance[];
}

export const DispatchLogPanel: React.FC<DispatchLogPanelProps> = ({ dispatchLogs, ambulances }) => {
  const activeDispatches = dispatchLogs.filter((d) => d.status === 'en_route');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-3 flex flex-col h-full max-h-[420px]">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 shrink-0">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Truck className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold text-slate-100">سجل توجيه الإسعاف المسند (ST_Distance Dispatch)</h3>
        </div>
        <span className="bg-amber-950 text-amber-300 text-[10px] px-2 py-0.5 rounded-full border border-amber-800 font-mono font-bold">
          {activeDispatches.length} مهمة نشطة
        </span>
      </div>

      {dispatchLogs.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-2">
          <Navigation className="w-8 h-8 opacity-40 text-slate-400" />
          <p className="text-xs">لا توجد عمليات توجيه إسعاف مسجلة حالياً.</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {dispatchLogs.map((log, idx) => {
            const currentAmb = ambulances.find((a) => a.id === log.ambulanceId);
            return (
              <div
                key={`${log.id}-${idx}`}
                className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 hover:border-amber-600/60 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-400 flex items-center space-x-1 space-x-reverse">
                    <Truck className="w-3.5 h-3.5" />
                    <span>{log.ambulanceCallsign}</span>
                  </span>
                  <span className="px-2 py-0.5 text-[9px] rounded font-semibold bg-amber-950 text-amber-300 border border-amber-800">
                    {log.status === 'en_route' ? 'جاري الاستجابة' : 'مكتملة'}
                  </span>
                </div>

                <div className="text-[11px] text-slate-300">
                  الوجهة المستهدفة: <strong className="text-white">{log.facilityName}</strong> ({log.governorate})
                </div>

                <div className="grid grid-cols-3 gap-1.5 bg-slate-900 p-1.5 rounded text-[10px] text-slate-400">
                  <div>
                    المسافة المكانية: <strong className="text-cyan-300">{log.distanceKm} كم</strong>
                  </div>
                  <div>
                    الزمن التقديري: <strong className="text-amber-300">{currentAmb?.etaMinutes || 4} دقيقة</strong>
                  </div>
                  <div>
                    وقت التوجيه: <strong className="text-slate-300">{log.dispatchedAt}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
