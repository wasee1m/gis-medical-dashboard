import React from 'react';
import { ShieldAlert, AlertTriangle, ArrowLeft, ExternalLink, MapPin } from 'lucide-react';
import { EmergencyAlert, Facility } from '../types';

interface AlertsPanelProps {
  alerts: EmergencyAlert[];
  onSelectFacilityById: (facilityId: string) => void;
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts, onSelectFacilityById }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-3 flex flex-col h-full max-h-[420px]">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 shrink-0">
        <div className="flex items-center space-x-2 space-x-reverse">
          <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
          <h3 className="text-xs font-bold text-slate-100">سجل إشعارات الطوارئ الحية</h3>
        </div>
        <span className="bg-rose-950 text-rose-300 text-[10px] px-2 py-0.5 rounded-full border border-rose-800 font-mono font-bold">
          {alerts.length} تنبيه
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-2">
          <AlertTriangle className="w-8 h-8 opacity-40 text-slate-400" />
          <p className="text-xs">لا توجد بلاغات طوارئ حرجة حالياً.</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {alerts.map((alert, idx) => (
            <div
              key={`${alert.id}-${idx}`}
              className="bg-slate-950 p-2.5 rounded-lg border border-rose-900/60 hover:border-rose-600 transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-rose-400">{alert.facilityName}</span>
                <span className="text-[10px] text-slate-400 font-mono">{alert.timestamp}</span>
              </div>

              <p className="text-[11px] text-slate-300 leading-snug">{alert.message}</p>

              <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-[10px]">
                <span className="text-slate-400">المحافظة: <strong className="text-slate-200">{alert.governorate}</strong></span>
                <button
                  onClick={() => onSelectFacilityById(alert.facilityId)}
                  className="flex items-center space-x-1 space-x-reverse text-cyan-400 hover:text-cyan-300 font-medium"
                >
                  <MapPin className="w-3 h-3" />
                  <span>تحديد على الخريطة</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
