import React from 'react';
import { Search, Filter, Hospital, Activity, Truck, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Governorate, FacilityType, SystemStats } from '../types';
import { GOVERNORATES_LIST } from '../data/syrianMedicalData';

interface FilterBarProps {
  stats: SystemStats;
  selectedGovernorate: Governorate | 'ALL';
  onSelectGovernorate: (gov: Governorate | 'ALL') => void;
  selectedFacilityType: FacilityType | 'ALL';
  onSelectFacilityType: (type: FacilityType | 'ALL') => void;
  selectedStatus: 'RED' | 'GREEN' | 'ALL';
  onSelectStatus: (status: 'RED' | 'GREEN' | 'ALL') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  stats,
  selectedGovernorate,
  onSelectGovernorate,
  selectedFacilityType,
  onSelectFacilityType,
  selectedStatus,
  onSelectStatus,
  searchQuery,
  onSearchChange
}) => {
  return (
    <div className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 p-4 space-y-3">
      {/* Top Stat Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {/* Total Facilities Card */}
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-400 font-medium">إجمالي المنشآت الطبية</div>
            <div className="text-lg font-bold text-slate-100">{stats.totalFacilities}</div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
            <Hospital className="w-4 h-4" />
          </div>
        </div>

        {/* Code RED Card */}
        <div
          onClick={() => onSelectStatus(selectedStatus === 'RED' ? 'ALL' : 'RED')}
          className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
            selectedStatus === 'RED'
              ? 'bg-rose-950/80 border-rose-500 ring-2 ring-rose-500/30'
              : 'bg-slate-950 border-slate-800 hover:border-rose-900/60'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] text-rose-300 font-medium">حالة كود أحمر (&gt;90%)</div>
              <div className="text-lg font-bold text-rose-400">{stats.redFacilitiesCount}</div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-rose-950 flex items-center justify-center text-rose-400 border border-rose-800">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Code GREEN Card */}
        <div
          onClick={() => onSelectStatus(selectedStatus === 'GREEN' ? 'ALL' : 'GREEN')}
          className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
            selectedStatus === 'GREEN'
              ? 'bg-emerald-950/80 border-emerald-500 ring-2 ring-emerald-500/30'
              : 'bg-slate-950 border-slate-800 hover:border-emerald-900/60'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] text-emerald-300 font-medium">حالة مستقرة (أخضر)</div>
              <div className="text-lg font-bold text-emerald-400">{stats.greenFacilitiesCount}</div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-emerald-950 flex items-center justify-center text-emerald-400 border border-emerald-800">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Available Ambulances */}
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-400 font-medium">سيارات الإسعاف المتاحة</div>
            <div className="text-lg font-bold text-cyan-400">
              {stats.availableAmbulances} <span className="text-xs font-normal text-slate-500">/ {stats.totalAmbulances}</span>
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-cyan-950 flex items-center justify-center text-cyan-400 border border-cyan-800">
            <Truck className="w-4 h-4" />
          </div>
        </div>

        {/* Average Occupancy % */}
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between col-span-2 sm:col-span-1">
          <div>
            <div className="text-[11px] text-slate-400 font-medium">متوسط إشغال الأسرة</div>
            <div className="text-lg font-bold text-amber-400">{stats.averageOccupancy}%</div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-amber-950 flex items-center justify-center text-amber-400 border border-amber-800">
            <Activity className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Filter Options Controls */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute right-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="بحث عن مشفى، مدير، أو إسعاف..."
            className="w-full bg-slate-950 text-slate-100 pr-9 pl-3 py-1.5 rounded-lg border border-slate-800 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Governorate Dropdown */}
          <div className="flex items-center space-x-1 space-x-reverse bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
            <span className="text-slate-400">المحافظة:</span>
            <select
              value={selectedGovernorate}
              onChange={(e) => onSelectGovernorate(e.target.value as Governorate | 'ALL')}
              className="bg-transparent text-slate-100 font-medium focus:outline-none cursor-pointer pr-1"
            >
              <option value="ALL" className="bg-slate-900 text-slate-100">كل المحافظات (14)</option>
              {GOVERNORATES_LIST.map((gov) => (
                <option key={gov} value={gov} className="bg-slate-900 text-slate-100">
                  {gov}
                </option>
              ))}
            </select>
          </div>

          {/* Facility Type Dropdown */}
          <div className="flex items-center space-x-1 space-x-reverse bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-xs text-slate-300">
            <span className="text-slate-400">النوع:</span>
            <select
              value={selectedFacilityType}
              onChange={(e) => onSelectFacilityType(e.target.value as FacilityType | 'ALL')}
              className="bg-transparent text-slate-100 font-medium focus:outline-none cursor-pointer pr-1"
            >
              <option value="ALL" className="bg-slate-900 text-slate-100">جميع المنشآت</option>
              <option value="hospital" className="bg-slate-900 text-slate-100">مشفى مركزي</option>
              <option value="clinic" className="bg-slate-900 text-slate-100">مستوصف صحي</option>
              <option value="field_point" className="bg-slate-900 text-slate-100">نقطة ميدانية</option>
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center space-x-1 space-x-reverse bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-xs text-slate-300">
            <span className="text-slate-400">الحالة:</span>
            <select
              value={selectedStatus}
              onChange={(e) => onSelectStatus(e.target.value as 'RED' | 'GREEN' | 'ALL')}
              className="bg-transparent text-slate-100 font-medium focus:outline-none cursor-pointer pr-1"
            >
              <option value="ALL" className="bg-slate-900 text-slate-100">كل الحالات</option>
              <option value="RED" className="bg-slate-900 text-rose-300">كود أحمر (&gt;90%)</option>
              <option value="GREEN" className="bg-slate-900 text-emerald-300">كود أخضر (&lt;=90%)</option>
            </select>
          </div>

          {/* Reset Filters button */}
          {(selectedGovernorate !== 'ALL' || selectedFacilityType !== 'ALL' || selectedStatus !== 'ALL' || searchQuery !== '') && (
            <button
              onClick={() => {
                onSelectGovernorate('ALL');
                onSelectFacilityType('ALL');
                onSelectStatus('ALL');
                onSearchChange('');
              }}
              className="text-[11px] text-slate-400 hover:text-white underline px-1"
            >
              إعادة ضبط الفلاتر
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
