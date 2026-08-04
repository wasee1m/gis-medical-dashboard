import React, { useState } from 'react';
import { useGeoMedStream } from './hooks/useGeoMedStream';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { GisMap } from './components/GisMap';
import { TimeMachine } from './components/TimeMachine';
import { AlertsPanel } from './components/AlertsPanel';
import { DispatchLogPanel } from './components/DispatchLogPanel';
import { FacilitiesListTable } from './components/FacilitiesListTable';
import { RoutingDiagramModal } from './components/RoutingDiagramModal';
import { ArchitecturalSpecModal } from './components/ArchitecturalSpecModal';
import { AiDisasterModal } from './components/AiDisasterModal';
import { Facility, Governorate } from './types';
import { Map, Table, AlertTriangle, Radio } from 'lucide-react';

export default function App() {
  const {
    facilities,
    allFacilities,
    ambulances,
    allAmbulances,
    dispatchLogs,
    alerts,
    isStreaming,
    setIsStreaming,
    simulationSpeed,
    setSimulationSpeed,
    historicalSnapshots,
    selectedSnapshotIndex,
    setSelectedSnapshotIndex,
    selectedGovernorate,
    setSelectedGovernorate,
    selectedFacilityType,
    setSelectedFacilityType,
    selectedStatus,
    setSelectedStatus,
    searchQuery,
    setSearchQuery,
    systemStats,
    dispatchAmbulanceManually,
    triggerDisasterScenario
  } = useGeoMedStream();

  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [activeTab, setActiveTab] = useState<'map' | 'table'>('map');

  // Modal states
  const [isDiagramModalOpen, setIsDiagramModalOpen] = useState<boolean>(false);
  const [isArchSpecModalOpen, setIsArchSpecModalOpen] = useState<boolean>(false);
  const [isAiDisasterModalOpen, setIsAiDisasterModalOpen] = useState<boolean>(false);

  const handleSelectFacilityById = (facilityId: string) => {
    const found = allFacilities.find((f) => f.id === facilityId);
    if (found) {
      setSelectedFacility(found);
      setActiveTab('map');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col dir-rtl text-right select-none">
      {/* 1. Header Navigation Bar */}
      <Header
        stats={systemStats}
        latestAlert={alerts[0]}
        isStreaming={isStreaming}
        onToggleStreaming={() => setIsStreaming(!isStreaming)}
        simulationSpeed={simulationSpeed}
        onSetSimulationSpeed={setSimulationSpeed}
        onOpenDiagramModal={() => setIsDiagramModalOpen(true)}
        onOpenArchSpecModal={() => setIsArchSpecModalOpen(true)}
        onTriggerDisasterScenario={() => setIsAiDisasterModalOpen(true)}
      />

      {/* 2. Filter Bar & KPI Summaries */}
      <FilterBar
        stats={systemStats}
        selectedGovernorate={selectedGovernorate}
        onSelectGovernorate={setSelectedGovernorate}
        selectedFacilityType={selectedFacilityType}
        onSelectFacilityType={setSelectedFacilityType}
        selectedStatus={selectedStatus}
        onSelectStatus={setSelectedStatus}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* 3. Main Dashboard Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 space-y-4">
        {/* Time Machine History Slider */}
        <TimeMachine
          snapshots={historicalSnapshots}
          selectedIndex={selectedSnapshotIndex}
          onSelectSnapshot={setSelectedSnapshotIndex}
        />

        {/* View Switcher Tabs (GIS Map vs Table View) */}
        <div className="flex items-center justify-between bg-slate-900 p-1.5 rounded-xl border border-slate-800">
          <div className="flex items-center space-x-1 space-x-reverse">
            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center space-x-1.5 space-x-reverse px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'map'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>خريطة GIS التفاعلية</span>
            </button>

            <button
              onClick={() => setActiveTab('table')}
              className={`flex items-center space-x-1.5 space-x-reverse px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'table'
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Table className="w-4 h-4" />
              <span>جدول المراقبة والسعة</span>
            </button>
          </div>

          <div className="text-xs text-slate-400 hidden sm:block">
            منطقة العمليات: <span className="text-slate-200 font-bold">{selectedGovernorate === 'ALL' ? 'الجمهورية العربية السورية (كل المحافظات)' : `محافظة ${selectedGovernorate}`}</span>
          </div>
        </div>

        {/* Primary View (Map or Table) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Display Area (Map or Table) - Spans 2 columns on large screens */}
          <div className="lg:col-span-2 h-[580px]">
            {activeTab === 'map' ? (
              <GisMap
                facilities={facilities}
                ambulances={ambulances}
                dispatchLogs={dispatchLogs}
                selectedFacility={selectedFacility}
                onSelectFacility={setSelectedFacility}
                onDispatchAmbulance={dispatchAmbulanceManually}
              />
            ) : (
              <FacilitiesListTable
                facilities={facilities}
                ambulances={ambulances}
                selectedFacility={selectedFacility}
                onSelectFacility={setSelectedFacility}
                onDispatchAmbulance={dispatchAmbulanceManually}
              />
            )}
          </div>

          {/* Side Operational Panels (Alerts & Dispatches) */}
          <div className="flex flex-col gap-4 h-[580px]">
            {/* Live Alerts Panel */}
            <div className="flex-1">
              <AlertsPanel
                alerts={alerts}
                onSelectFacilityById={handleSelectFacilityById}
              />
            </div>

            {/* Active Dispatch Log Panel */}
            <div className="flex-1">
              <DispatchLogPanel
                dispatchLogs={dispatchLogs}
                ambulances={allAmbulances}
              />
            </div>
          </div>
        </div>
      </main>

      {/* 4. Footer Information */}
      <footer className="bg-slate-900 border-t border-slate-800 py-3 px-4 text-slate-500 text-xs mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            نظام المراقبة والاستجابة الطبية - وزارة الصحة وغرف الطوارئ بالجمهورية العربية السورية
          </div>
          <div className="flex items-center space-x-3 space-x-reverse text-[11px]">
            <span className="text-emerald-400 font-mono">PostGIS ST_Distance Active</span>
            <span>•</span>
            <span className="text-cyan-400 font-mono">geo-med-react-streamer@2.1</span>
            <span>•</span>
            <span className="text-amber-400 font-mono">Rev 1.0.2</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <RoutingDiagramModal
        isOpen={isDiagramModalOpen}
        onClose={() => setIsDiagramModalOpen(false)}
      />

      <ArchitecturalSpecModal
        isOpen={isArchSpecModalOpen}
        onClose={() => setIsArchSpecModalOpen(false)}
      />

      <AiDisasterModal
        isOpen={isAiDisasterModalOpen}
        onClose={() => setIsAiDisasterModalOpen(false)}
        onTriggerScenario={triggerDisasterScenario}
      />
    </div>
  );
}
