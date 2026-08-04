import React from 'react';
import { History, Clock, Play, RotateCcw } from 'lucide-react';
import { HistoricalSnapshot } from '../types';

interface TimeMachineProps {
  snapshots: HistoricalSnapshot[];
  selectedIndex: number | null; // null = Live state
  onSelectSnapshot: (index: number | null) => void;
}

export const TimeMachine: React.FC<TimeMachineProps> = ({
  snapshots,
  selectedIndex,
  onSelectSnapshot
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-2 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 space-x-reverse">
          <History className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-bold text-slate-100">السجل الزمني التاريخي (Time-Machine)</h3>
        </div>

        {selectedIndex !== null ? (
          <button
            onClick={() => onSelectSnapshot(null)}
            className="flex items-center space-x-1 space-x-reverse px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold shadow transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>العودة للبث المباشر (الآن)</span>
          </button>
        ) : (
          <span className="flex items-center space-x-1 space-x-reverse text-[11px] text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>البث المباشر نشط</span>
          </span>
        )}
      </div>

      {/* Timeline selector pills */}
      <div className="flex items-center space-x-2 space-x-reverse overflow-x-auto pb-1 text-xs">
        <button
          onClick={() => onSelectSnapshot(null)}
          className={`px-3 py-1.5 rounded-lg border font-medium shrink-0 transition-all ${
            selectedIndex === null
              ? 'bg-cyan-600 text-white border-cyan-400 shadow-md shadow-cyan-600/30 font-bold'
              : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
          }`}
        >
          الآن (مباشر)
        </button>

        {snapshots.map((snap, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <button
              key={snap.id}
              onClick={() => onSelectSnapshot(idx)}
              className={`px-3 py-1.5 rounded-lg border shrink-0 transition-all text-right ${
                isSelected
                  ? 'bg-amber-600 text-slate-950 border-amber-300 font-bold shadow-md shadow-amber-600/30'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="text-[11px] font-bold">{snap.label}</div>
              <div className="text-[9px] opacity-80 dir-ltr">{snap.timestamp}</div>
            </button>
          );
        })}
      </div>

      {/* Historical banner indicator */}
      {selectedIndex !== null && (
        <div className="bg-amber-950/80 border border-amber-600/60 p-2 rounded-lg text-amber-200 text-xs flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Clock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              أنت تستعرض لقطة تاريخية من السجل الزمني ({snapshots[selectedIndex]?.label} - الساعة {snapshots[selectedIndex]?.timestamp}). متوسط إشغال السعة في تلك اللحظة: <strong>{snapshots[selectedIndex]?.overallOccupancyPercent}%</strong>.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
