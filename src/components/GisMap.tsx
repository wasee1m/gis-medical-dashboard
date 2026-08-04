import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Facility, Ambulance, DispatchEvent } from '../types';
import { Hospital, Activity, Navigation, Phone, User, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface GisMapProps {
  facilities: Facility[];
  ambulances: Ambulance[];
  dispatchLogs: DispatchEvent[];
  selectedFacility: Facility | null;
  onSelectFacility: (facility: Facility | null) => void;
  onDispatchAmbulance: (facilityId: string, ambulanceId: string) => void;
}

export const GisMap: React.FC<GisMapProps> = ({
  facilities,
  ambulances,
  dispatchLogs,
  selectedFacility,
  onSelectFacility,
  onDispatchAmbulance
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routesLayerRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Center coordinates for Syria [Latitude: 35.0, Longitude: 38.0]
    const map = L.map(mapContainerRef.current, {
      center: [34.9, 37.8],
      zoom: 7,
      minZoom: 6,
      maxZoom: 14,
      zoomControl: false
    });

    // Add zoom control to top-left
    L.control.zoom({ position: 'topleft' }).addTo(map);

    // Dark canvas tile layer suitable for GIS command center
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    routesLayerRef.current = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers and Dispatch Polylines whenever state changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !markersLayerRef.current || !routesLayerRef.current) return;

    markersLayerRef.current.clearLayers();
    routesLayerRef.current.clearLayers();

    // 1. Render Medical Facilities (Hospitals, Clinics, Field Points)
    facilities.forEach((fac) => {
      const isRed = fac.status === 'RED';
      const occupancyPercentage = Math.round(fac.occupancyRatio * 100);

      // Create Custom Dynamic SVG Marker Icon
      const markerHtml = `
        <div class="relative group cursor-pointer">
          <div class="${isRed ? 'marker-pulse-red' : ''} w-9 h-9 rounded-full flex items-center justify-center ${
            isRed
              ? 'bg-rose-600/90 text-white shadow-lg shadow-rose-600/50 border-2 border-rose-400'
              : 'bg-emerald-600/90 text-white shadow-lg shadow-emerald-600/40 border-2 border-emerald-400'
          }">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 6v12M6 12h12"/>
            </svg>
          </div>
          <div class="absolute -top-2 -right-2 px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
            isRed ? 'bg-rose-950 text-rose-200 border border-rose-600' : 'bg-emerald-950 text-emerald-200 border border-emerald-600'
          }">
            ${occupancyPercentage}%
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-hospital-marker',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -20]
      });

      const marker = L.marker(fac.coordinates, { icon: customIcon });

      // Build rich Popup HTML content in Arabic
      const typeLabel =
        fac.type === 'hospital' ? 'مشفى مركزي' : fac.type === 'clinic' ? 'مستوصف صحي' : 'نقطة طبية ميدانية';

      const popupContent = `
        <div class="p-3 text-right space-y-2 text-slate-100 font-sans min-w-[240px]">
          <div class="flex items-center justify-between border-b border-slate-700 pb-2">
            <span class="px-2 py-0.5 text-xs font-semibold rounded ${
              isRed ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }">
              ${isRed ? 'كود أحمر - إشغال مرتفع' : 'حالة مستقرة'}
            </span>
            <span class="text-xs text-slate-400 font-medium">${fac.governorate}</span>
          </div>

          <div>
            <h4 class="font-bold text-base text-white">${fac.name}</h4>
            <p class="text-xs text-slate-400">${typeLabel} • مدير المنشأة: ${fac.director}</p>
          </div>

          <div class="grid grid-cols-3 gap-2 bg-slate-800/80 p-2 rounded-lg text-center text-xs border border-slate-700">
            <div>
              <div class="text-slate-400 text-[10px]">إجمالي الأسرة</div>
              <div class="font-bold text-slate-200">${fac.totalBeds}</div>
            </div>
            <div>
              <div class="text-slate-400 text-[10px]">الأسرة المشغولة</div>
              <div class="font-bold ${isRed ? 'text-rose-400' : 'text-emerald-400'}">${fac.occupiedBeds}</div>
            </div>
            <div>
              <div class="text-slate-400 text-[10px]">الأسرة المتاحة</div>
              <div class="font-bold text-cyan-400">${fac.availableBeds}</div>
            </div>
          </div>

          <div class="space-y-1">
            <div class="flex justify-between text-xs text-slate-300 font-medium">
              <span>نسبة الإشغال الكلية</span>
              <span class="${isRed ? 'text-rose-400 font-bold' : 'text-emerald-400'}">${occupancyPercentage}%</span>
            </div>
            <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div class="h-full ${isRed ? 'bg-rose-500' : 'bg-emerald-500'}" style="width: ${Math.min(100, occupancyPercentage)}%"></div>
            </div>
          </div>

          <div class="pt-1 text-xs text-slate-400 flex items-center justify-between">
            <span>هاتف: ${fac.phone}</span>
            <span class="text-[10px] text-slate-500">آخر تحديث: ${fac.lastUpdated}</span>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
      marker.on('click', () => {
        onSelectFacility(fac);
      });

      markersLayerRef.current?.addLayer(marker);
    });

    // 2. Render Ambulances
    ambulances.forEach((amb) => {
      const isDispatched = amb.status === 'dispatched';

      const ambMarkerHtml = `
        <div class="relative cursor-pointer">
          <div class="w-8 h-8 rounded-full flex items-center justify-center ${
            isDispatched
              ? 'bg-amber-500 text-slate-950 border-2 border-amber-300 shadow-md shadow-amber-500/50 animate-bounce'
              : 'bg-cyan-600 text-white border-2 border-cyan-300 shadow-md shadow-cyan-500/40'
          }">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="1" y="3" width="15" height="13" rx="2"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
          </div>
        </div>
      `;

      const ambIcon = L.divIcon({
        html: ambMarkerHtml,
        className: 'custom-ambulance-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
      });

      const ambMarker = L.marker(amb.coordinates, { icon: ambIcon });

      const ambPopup = `
        <div class="p-3 text-right space-y-2 text-slate-100 font-sans min-w-[220px]">
          <div class="flex items-center justify-between border-b border-slate-700 pb-1.5">
            <span class="font-bold text-amber-400 text-sm">${amb.callsign}</span>
            <span class="px-2 py-0.5 text-[10px] rounded font-semibold ${
              isDispatched ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
            }">
              ${isDispatched ? 'في مهمة طوارئ' : 'جاهزة للاستجابة'}
            </span>
          </div>

          <div class="text-xs space-y-1 text-slate-300">
            <div>المحافظة: <span class="text-white font-medium">${amb.governorate}</span></div>
            <div>السائق: <span class="text-slate-200">${amb.driverName}</span></div>
            <div>المسعف: <span class="text-slate-200">${amb.paramedicName}</span></div>
            <div>السرعة: <span class="text-cyan-400 font-medium">${amb.speedKmh} كم/ساعة</span></div>
            ${
              isDispatched && amb.targetFacilityName
                ? `<div class="bg-amber-950/60 p-2 rounded border border-amber-800/50 mt-1">
                    <div class="text-amber-200 text-[11px] font-bold">الوجهة المستهدفة:</div>
                    <div class="text-amber-300 font-medium text-xs">${amb.targetFacilityName}</div>
                    <div class="text-amber-400 text-[11px]">الزمن التقديري للوصول: ${amb.etaMinutes || 5} دقائق</div>
                  </div>`
                : ''
            }
          </div>
        </div>
      `;

      ambMarker.bindPopup(ambPopup);
      markersLayerRef.current?.addLayer(ambMarker);
    });

    // 3. Render Active Route Polylines for Dispatched Ambulances
    dispatchLogs
      .filter((log) => log.status === 'en_route' && log.routeCoordinates)
      .forEach((log) => {
        if (log.routeCoordinates && log.routeCoordinates.length >= 2) {
          const polyline = L.polyline(log.routeCoordinates, {
            color: '#f59e0b', // Amber line
            weight: 3.5,
            opacity: 0.8,
            dashArray: '8, 8'
          });
          routesLayerRef.current?.addLayer(polyline);
        }
      });
  }, [facilities, ambulances, dispatchLogs, onSelectFacility]);

  // Pan map when selected facility changes
  useEffect(() => {
    if (selectedFacility && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(selectedFacility.coordinates, 11, {
        duration: 1.2
      });
    }
  }, [selectedFacility]);

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Map Overlay Key Legend */}
      <div className="absolute bottom-4 right-4 z-[10] bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-xl shadow-xl text-xs space-y-2 text-slate-200 max-w-xs">
        <div className="font-bold text-slate-100 flex items-center justify-between border-b border-slate-800 pb-1.5">
          <span>دليل خريطة الاستجابة الطبية</span>
          <span className="text-[10px] text-cyan-400 font-mono">GIS SR-1.0</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="flex items-center space-x-1.5 space-x-reverse">
            <span className="w-3 h-3 rounded-full bg-rose-500 border border-rose-300 shadow-sm shadow-rose-500/50"></span>
            <span>مشفى كود أحمر (&gt;90%)</span>
          </div>

          <div className="flex items-center space-x-1.5 space-x-reverse">
            <span className="w-3 h-3 rounded-full bg-emerald-500 border border-emerald-300 shadow-sm shadow-emerald-500/40"></span>
            <span>مشفى كود أخضر (آمن)</span>
          </div>

          <div className="flex items-center space-x-1.5 space-x-reverse">
            <span className="w-3 h-3 rounded-full bg-cyan-500 border border-cyan-300"></span>
            <span>سيارة إسعاف متاحة</span>
          </div>

          <div className="flex items-center space-x-1.5 space-x-reverse">
            <span className="w-3 h-3 rounded-full bg-amber-500 border border-amber-300 animate-pulse"></span>
            <span>إسعاف في مهمة</span>
          </div>
        </div>

        <div className="pt-1 text-[10px] text-slate-400 border-t border-slate-800 flex justify-between">
          <span>المجال الجغرافي: الجمهوربة العربية السورية</span>
          <span>ST_Distance Active</span>
        </div>
      </div>
    </div>
  );
};
