import React from 'react';
import { Facility, Ambulance } from '../types';
import { Hospital, Phone, User, AlertOctagon, CheckCircle2, Navigation, MapPin } from 'lucide-react';

interface FacilitiesListTableProps {
  facilities: Facility[];
  ambulances: Ambulance[];
  selectedFacility: Facility | null;
  onSelectFacility: (fac: Facility) => void;
  onDispatchAmbulance: (facilityId: string, ambulanceId: string) => void;
}

export const FacilitiesListTable: React.FC<FacilitiesListTableProps> = ({
  facilities,
  ambulances,
  selectedFacility,
  onSelectFacility,
  onDispatchAmbulance
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col h-full">
      {/* Header */}
      <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Hospital className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-bold text-white">جدول مراقبة المنشآت الطبية والسعة</h3>
        </div>
        <span className="text-[11px] text-slate-400 font-mono font-medium">
          {facilities.length} منشأة
        </span>
      </div>

      {/* Table container */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-right text-xs">
          <thead className="bg-slate-950/80 text-slate-400 text-[11px] font-semibold border-b border-slate-800 sticky top-0 z-10">
            <tr>
              <th className="p-2.5 pr-3">المنشأة الطبية</th>
              <th className="p-2.5">المحافظة</th>
              <th className="p-2.5 text-center">الأسرة الكلية</th>
              <th className="p-2.5 text-center">المشغولة</th>
              <th className="p-2.5 text-center">المتاحة</th>
              <th className="p-2.5">نسبة الإشغال</th>
              <th className="p-2.5 text-center">الحالة</th>
              <th className="p-2.5 text-left pl-3">إجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-200">
            {facilities.map((fac) => {
              const isRed = fac.status === 'RED';
              const isSelected = selectedFacility?.id === fac.id;
              const occupancyPct = Math.round(fac.occupancyRatio * 100);

              const availableAmbsInGov = ambulances.filter(
                (a) => a.status === 'available' && a.governorate === fac.governorate
              );

              return (
                <tr
                  key={fac.id}
                  onClick={() => onSelectFacility(fac)}
                  className={`cursor-pointer transition-colors hover:bg-slate-800/50 ${
                    isSelected ? 'bg-cyan-950/40 font-medium' : ''
                  }`}
                >
                  <td className="p-2.5 pr-3">
                    <div className="font-bold text-slate-100">{fac.name}</div>
                    <div className="text-[10px] text-slate-400">
                      {fac.type === 'hospital' ? 'مشفى مركزي' : fac.type === 'clinic' ? 'مستوصف' : 'نقطة ميدانية'} • د. {fac.director}
                    </div>
                  </td>

                  <td className="p-2.5 text-slate-300 font-medium">{fac.governorate}</td>

                  <td className="p-2.5 text-center font-bold text-slate-200">{fac.totalBeds}</td>

                  <td className={`p-2.5 text-center font-bold ${isRed ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {fac.occupiedBeds}
                  </td>

                  <td className="p-2.5 text-center font-bold text-cyan-400">{fac.availableBeds}</td>

                  <td className="p-2.5 min-w-[120px]">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span className={isRed ? 'text-rose-400 font-bold' : 'text-emerald-400 font-medium'}>
                          {occupancyPct}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${isRed ? 'bg-rose-500' : 'bg-emerald-500'}`}
                          style={{ width: `${Math.min(100, occupancyPct)}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="p-2.5 text-center">
                    <span
                      className={`inline-flex items-center space-x-1 space-x-reverse px-2 py-0.5 rounded text-[10px] font-bold ${
                        isRed
                          ? 'bg-rose-950 text-rose-300 border border-rose-800 animate-pulse'
                          : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      }`}
                    >
                      {isRed ? (
                        <>
                          <AlertOctagon className="w-3 h-3 text-rose-400" />
                          <span>كود أحمر (&gt;90%)</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>كود أخضر</span>
                        </>
                      )}
                    </span>
                  </td>

                  <td className="p-2.5 text-left pl-3">
                    {isRed && availableAmbsInGov.length > 0 ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDispatchAmbulance(fac.id, availableAmbsInGov[0].id);
                        }}
                        className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center space-x-1 space-x-reverse transition-colors shadow"
                        title="إرسال توجيه إسعاف يدوي مباشر"
                      >
                        <Navigation className="w-3 h-3" />
                        <span>إرسال إسعاف ({availableAmbsInGov[0].callsign})</span>
                      </button>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectFacility(fac);
                        }}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
                        title="عرض على الخريطة"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
