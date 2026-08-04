import React from 'react';
import { Activity, ShieldAlert, Sparkles, FileCode2, GitBranch, Radio, Play, Pause, FastForward } from 'lucide-react';
import { SystemStats, EmergencyAlert } from '../types';

interface HeaderProps {
  stats: SystemStats;
  latestAlert?: EmergencyAlert;
  isStreaming: boolean;
  onToggleStreaming: () => void;
  simulationSpeed: number;
  onSetSimulationSpeed: (speed: number) => void;
  onOpenDiagramModal: () => void;
  onOpenArchSpecModal: () => void;
  onTriggerDisasterScenario: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  stats,
  latestAlert,
  isStreaming,
  onToggleStreaming,
  simulationSpeed,
  onSetSimulationSpeed,
  onOpenDiagramModal,
  onOpenArchSpecModal,
  onTriggerDisasterScenario
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 shadow-xl">
      {/* Top Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Title & Brand */}
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-600 to-rose-700 flex items-center justify-center text-white shadow-lg shadow-rose-900/50 border border-rose-500">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <h1 className="text-xl font-bold tracking-tight text-white">
                نظام المراقبة والاستجابة الطبية <span className="text-rose-500 text-sm font-mono dir-ltr font-normal">(GIS Medical)</span>
              </h1>
              <span className="bg-rose-950/80 text-rose-300 text-[10px] px-2 py-0.5 rounded-full border border-rose-800 font-mono">
                Rev 1.0.2
              </span>
            </div>
            <p className="text-xs text-slate-400">
              إدارة الموارد الطبية وسيارات الإسعاف بالوقت الفعلي في المحافظات السورية
            </p>
          </div>
        </div>

        {/* Action Controls & Spec Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* AI Disaster Simulation Button */}
          <button
            onClick={onTriggerDisasterScenario}
            className="flex items-center space-x-1.5 space-x-reverse px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white text-xs font-semibold shadow-md transition-all border border-indigo-400/30"
            title="توليد سيناريو طوارئ عشوائي بالذكاء الاصطناعي"
          >
            <Sparkles className="w-4 h-4 text-purple-200 animate-spin" style={{ animationDuration: '4s' }} />
            <span>محاكاة سيناريو طوارئ (AI)</span>
          </button>

          {/* Routing Algorithm Diagram Button */}
          <button
            onClick={onOpenDiagramModal}
            className="flex items-center space-x-1.5 space-x-reverse px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
          >
            <GitBranch className="w-4 h-4 text-amber-400" />
            <span>مخطط خوارزمية التوجيه</span>
          </button>

          {/* Architectural Decisions & Specs Button */}
          <button
            onClick={onOpenArchSpecModal}
            className="flex items-center space-x-1.5 space-x-reverse px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-medium border border-cyan-800/60 transition-colors"
          >
            <FileCode2 className="w-4 h-4 text-cyan-400" />
            <span>القرارات الهندسية (README)</span>
          </button>
        </div>
      </div>

      {/* Ticker & Streaming Toolbar */}
      <div className="bg-slate-950 border-t border-slate-800/80 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          {/* Live Alert Ticker */}
          <div className="flex items-center space-x-2 space-x-reverse w-full md:w-auto overflow-hidden">
            <span className="flex items-center space-x-1 space-x-reverse text-rose-400 font-bold shrink-0 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-900">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>أحدث تنبيه:</span>
            </span>
            <div className="text-slate-300 truncate font-sans">
              {latestAlert ? (
                <span className="text-rose-200">
                  [{latestAlert.timestamp}] {latestAlert.message}
                </span>
              ) : (
                <span className="text-slate-500">جميع المستشفيات والنقاط الطبية تعمل ضمن السعة الطبيعية.</span>
              )}
            </div>
          </div>

          {/* Realtime Streamer Status & Speed Controls */}
          <div className="flex items-center space-x-3 space-x-reverse shrink-0">
            {/* Socket Streamer Connection Indicator */}
            <div className="flex items-center space-x-1.5 space-x-reverse bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
              <Radio className={`w-3.5 h-3.5 ${isStreaming ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
              <span className="text-slate-400 text-[11px]">
                البث اللحظي: <strong className={isStreaming ? 'text-emerald-400' : 'text-slate-500'}>{isStreaming ? 'متصل (2.1 Stream)' : 'متوقف'}</strong>
              </span>
            </div>

            {/* Play/Pause Streaming Toggle */}
            <button
              onClick={onToggleStreaming}
              className={`p-1 rounded border ${
                isStreaming
                  ? 'bg-amber-950/60 border-amber-800 text-amber-300 hover:bg-amber-900/60'
                  : 'bg-emerald-950/60 border-emerald-800 text-emerald-300 hover:bg-emerald-900/60'
              }`}
              title={isStreaming ? 'إيقاف البث مؤقتاً' : 'تشغيل البث اللحظي'}
            >
              {isStreaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            {/* Simulation Speed Control */}
            <div className="flex items-center space-x-1 space-x-reverse bg-slate-900 p-0.5 rounded border border-slate-800">
              <FastForward className="w-3 h-3 text-slate-400 ml-1" />
              {[1, 2, 5].map((speed) => (
                <button
                  key={speed}
                  onClick={() => onSetSimulationSpeed(speed)}
                  className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                    simulationSpeed === speed
                      ? 'bg-cyan-600 text-white font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
