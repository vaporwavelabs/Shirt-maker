/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  ShirtBrand,
  GarmentSpec,
  GarmentColor,
  GarmentView,
  DesignElement,
  SavedDesign,
} from './types';
import { GARMENT_SPECS } from './data/garments';
import { CLIPART_LIBRARY } from './data/clipart';
import { DesignCanvas } from './components/DesignCanvas';
import { GarmentSelector } from './components/GarmentSelector';
import { ArtworkPanel } from './components/ArtworkPanel';
import { TextPanel } from './components/TextPanel';
import { ElementInspector } from './components/ElementInspector';
import { SavedDesignsModal } from './components/SavedDesignsModal';
import { ExportModal } from './components/ExportModal';
import confetti from 'canvas-confetti';
import {
  Shirt,
  Image as ImageIcon,
  Type,
  Layers,
  FolderHeart,
  Download,
  RotateCcw,
  Sparkles,
  Eye,
  Sliders,
  Grid,
  Plus,
  Trash2,
  Undo2,
  Redo2,
  Check,
} from 'lucide-react';

type StudioTab = 'garment' | 'artwork' | 'text' | 'layers';

const SAVED_DESIGNS_STORAGE_KEY = 'custom_shirt_studio_saved_designs';
const ACTIVE_WORKSPACE_STORAGE_KEY = 'custom_shirt_studio_active_workspace';

export default function App() {
  // --- 1. Garment State ---
  const [selectedGarment, setSelectedGarment] = useState<GarmentSpec>(GARMENT_SPECS[0]); // Bella + Canvas 3001 default
  const [selectedColor, setSelectedColor] = useState<GarmentColor>(GARMENT_SPECS[0].availableColors[3]); // Heather Dust default
  const [currentView, setCurrentView] = useState<GarmentView>('front');
  const [textureIntensity, setTextureIntensity] = useState<number>(0.35);
  const [blendMode, setBlendMode] = useState<'normal' | 'multiply'>('multiply');
  const [showPrintBoundary, setShowPrintBoundary] = useState<boolean>(true);

  // --- 2. Design Elements State (Front & Back) ---
  const [frontElements, setFrontElements] = useState<DesignElement[]>(() => [
    // Pre-loaded starter design
    {
      id: 'starter-svg-mountain',
      type: 'svg',
      x: 50,
      y: 52,
      width: 48,
      height: 48,
      rotation: 0,
      opacity: 1,
      zIndex: 1,
      svgContent: CLIPART_LIBRARY[0].svg,
      color: '#1E342B',
    },
    {
      id: 'starter-text-curve',
      type: 'text',
      x: 50,
      y: 22,
      width: 65,
      height: 25,
      rotation: 0,
      opacity: 1,
      zIndex: 2,
      text: 'PACIFIC NORTHWEST',
      fontFamily: "'Bebas Neue', 'Impact', sans-serif",
      fontSize: 26,
      textColor: '#1E342B',
      letterSpacing: 2,
      textCurvature: 40,
    },
    {
      id: 'starter-text-sub',
      type: 'text',
      x: 50,
      y: 84,
      width: 50,
      height: 15,
      rotation: 0,
      opacity: 1,
      zIndex: 3,
      text: 'EST. 1984 · WILD & FREE',
      fontFamily: "'Montserrat', sans-serif",
      fontSize: 14,
      textColor: '#4B5320',
      letterSpacing: 3,
      textTransform: 'uppercase',
    }
  ]);

  const [backElements, setBackElements] = useState<DesignElement[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

  // --- 3. UI Navigation & Modals ---
  const [activeTab, setActiveTab] = useState<StudioTab>('garment');
  const [isSavedModalOpen, setIsSavedModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // --- 4. History for Undo/Redo ---
  const [history, setHistory] = useState<{ front: DesignElement[]; back: DesignElement[] }[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  // Current active elements array based on view
  const currentElements = currentView === 'front' ? frontElements : backElements;
  const selectedElement = currentElements.find((el) => el.id === selectedElementId) || null;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Load saved designs from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SAVED_DESIGNS_STORAGE_KEY);
      if (stored) {
        setSavedDesigns(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved designs', e);
    }
  }, []);

  // Update elements for current view and push to history
  const updateCurrentElements = useCallback(
    (newElements: DesignElement[], pushHistory = true) => {
      if (currentView === 'front') {
        setFrontElements(newElements);
      } else {
        setBackElements(newElements);
      }

      if (pushHistory) {
        setHistory((prev) => {
          const updatedFront = currentView === 'front' ? newElements : frontElements;
          const updatedBack = currentView === 'back' ? newElements : backElements;
          const newHistory = prev.slice(0, historyIndex + 1);
          return [...newHistory, { front: updatedFront, back: updatedBack }];
        });
        setHistoryIndex((prev) => prev + 1);
      }
    },
    [currentView, frontElements, backElements, historyIndex]
  );

  // --- Element Handlers ---
  const handleUpdateElement = (updated: DesignElement) => {
    const next = currentElements.map((el) => (el.id === updated.id ? updated : el));
    updateCurrentElements(next, true);
  };

  const handleDeleteElement = (id: string) => {
    const next = currentElements.filter((el) => el.id !== id);
    updateCurrentElements(next, true);
    if (selectedElementId === id) {
      setSelectedElementId(null);
    }
    showToast('Layer removed');
  };

  const handleDuplicateElement = (id: string) => {
    const target = currentElements.find((el) => el.id === id);
    if (!target) return;
    const duplicated: DesignElement = {
      ...target,
      id: `elem_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      x: Math.min(85, target.x + 5),
      y: Math.min(85, target.y + 5),
      zIndex: currentElements.length + 1,
    };
    const next = [...currentElements, duplicated];
    updateCurrentElements(next, true);
    setSelectedElementId(duplicated.id);
    showToast('Layer duplicated');
  };

  // Add new SVG from library or upload
  const handleAddSvgElement = (svgContent: string, name?: string) => {
    const newElement: DesignElement = {
      id: `svg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type: 'svg',
      x: 50,
      y: 50,
      width: 45,
      height: 45,
      rotation: 0,
      opacity: 1,
      zIndex: currentElements.length + 1,
      svgContent,
      color: selectedColor.isDark ? '#FFFFFF' : '#111827',
    };
    updateCurrentElements([...currentElements, newElement], true);
    setSelectedElementId(newElement.id);
    setActiveTab('artwork');
    showToast(name ? `Added ${name}` : 'Vector graphic added');
  };

  // Add uploaded image element
  const handleAddImageElement = (imageUrl: string, name?: string) => {
    const newElement: DesignElement = {
      id: `img_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type: 'image',
      x: 50,
      y: 50,
      width: 45,
      height: 45,
      rotation: 0,
      opacity: 1,
      zIndex: currentElements.length + 1,
      imageUrl,
    };
    updateCurrentElements([...currentElements, newElement], true);
    setSelectedElementId(newElement.id);
    setActiveTab('layers');
    showToast(name ? `Added ${name}` : 'Image graphic added');
  };

  // Add new Text layer
  const handleAddTextElement = (initialText: string = 'YOUR TEXT', preset?: Partial<DesignElement>) => {
    const newElement: DesignElement = {
      id: `txt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type: 'text',
      x: 50,
      y: currentElements.length === 0 ? 50 : 30,
      width: 55,
      height: 20,
      rotation: 0,
      opacity: 1,
      zIndex: currentElements.length + 1,
      text: initialText,
      fontFamily: preset?.fontFamily || "'Bebas Neue', 'Impact', sans-serif",
      fontSize: preset?.fontSize || 28,
      textColor: preset?.textColor || (selectedColor.isDark ? '#FFFFFF' : '#111827'),
      textAlign: 'center',
      letterSpacing: preset?.letterSpacing || 1,
      textCurvature: preset?.textCurvature || 0,
      strokeColor: preset?.strokeColor,
      strokeWidth: preset?.strokeWidth || 0,
    };
    updateCurrentElements([...currentElements, newElement], true);
    setSelectedElementId(newElement.id);
    setActiveTab('text');
    showToast('Text layer added');
  };

  // Quick Chest Placement Preset
  const handleApplyPlacementPreset = (preset: 'center' | 'left_chest' | 'pocket') => {
    if (!selectedElement) return;
    if (preset === 'center') {
      handleUpdateElement({ ...selectedElement, x: 50, y: 50, width: 45, height: 45 });
    } else if (preset === 'left_chest' || preset === 'pocket') {
      handleUpdateElement({ ...selectedElement, x: 26, y: 32, width: 22, height: 22 });
      showToast('Placed on Left Chest / Pocket zone');
    }
  };

  // Clear workspace
  const handleClearCurrentView = () => {
    if (window.confirm(`Clear all design elements on the ${currentView} view?`)) {
      updateCurrentElements([], true);
      setSelectedElementId(null);
      showToast('Cleared view');
    }
  };

  // Save current design project to localStorage
  const handleSaveCurrentDesign = (title: string) => {
    const newDesign: SavedDesign = {
      id: `design_${Date.now()}`,
      title,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      shirtBrand: selectedGarment.id,
      garmentColor: selectedColor,
      view: currentView,
      frontElements: [...frontElements],
      backElements: [...backElements],
    };

    const updated = [newDesign, ...savedDesigns];
    setSavedDesigns(updated);
    try {
      localStorage.setItem(SAVED_DESIGNS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }

    confetti({ particleCount: 50, spread: 60 });
    showToast(`"${title}" saved to your designs!`);
  };

  // Load a saved design project
  const handleLoadDesign = (design: SavedDesign) => {
    const spec = GARMENT_SPECS.find((g) => g.id === design.shirtBrand) || GARMENT_SPECS[0];
    setSelectedGarment(spec);
    setSelectedColor(design.garmentColor);
    setCurrentView(design.view || 'front');
    setFrontElements(design.frontElements || []);
    setBackElements(design.backElements || []);
    setSelectedElementId(null);
    showToast(`Loaded "${design.title}"`);
  };

  // Delete a saved design
  const handleDeleteSavedDesign = (id: string) => {
    const updated = savedDesigns.filter((d) => d.id !== id);
    setSavedDesigns(updated);
    try {
      localStorage.setItem(SAVED_DESIGNS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update localStorage', e);
    }
    showToast('Design project deleted');
  };

  // Duplicate a saved design
  const handleDuplicateSavedDesign = (design: SavedDesign) => {
    const duplicated: SavedDesign = {
      ...design,
      id: `design_${Date.now()}`,
      title: `${design.title} (Copy)`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updated = [duplicated, ...savedDesigns];
    setSavedDesigns(updated);
    try {
      localStorage.setItem(SAVED_DESIGNS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update localStorage', e);
    }
    showToast('Design project duplicated');
  };

  return (
    <div
      id="custom-shirt-studio-root"
      className="min-h-screen text-slate-800 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white"
      style={{
        background: 'radial-gradient(at 0% 0%, #d1e1f5 0px, transparent 50%), radial-gradient(at 100% 0%, #f7d6e0 0px, transparent 50%), radial-gradient(at 100% 100%, #e1d5f2 0px, transparent 50%), radial-gradient(at 0% 100%, #fdf5e6 0px, transparent 50%)',
        backgroundColor: '#eef2f3',
      }}
    >
      {/* --- TOP FROSTED GLASS HEADER NAVIGATION --- */}
      <header className="sticky top-0 z-40 bg-white/40 backdrop-blur-md border-b border-white/50 px-4 sm:px-8 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/20">
            <Shirt className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-900">
                Custom Shirt Studio
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 bg-white/60 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/80 shadow-2xs">
                <Sparkles className="w-3 h-3 text-indigo-500" /> Frosted Mockup Lab
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden md:block">
              {selectedGarment.brand} · {selectedGarment.name} · {selectedColor.name}
            </p>
          </div>
        </div>

        {/* Action Controls in Header */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Saved Designs Modal Button */}
          <button
            id="header-saved-designs-btn"
            type="button"
            onClick={() => setIsSavedModalOpen(true)}
            className="px-3.5 py-1.5 bg-white/60 hover:bg-white/80 text-slate-700 backdrop-blur-md border border-white/80 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all shadow-2xs"
          >
            <FolderHeart className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Saved Designs</span>
            {savedDesigns.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                {savedDesigns.length}
              </span>
            )}
          </button>

          {/* Quick Save Current Button */}
          <button
            id="header-save-now-btn"
            type="button"
            onClick={() => setIsSavedModalOpen(true)}
            className="px-3.5 py-1.5 bg-white/60 hover:bg-white/80 text-slate-700 backdrop-blur-md border border-white/80 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all shadow-2xs"
            title="Save Project"
          >
            <Plus className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Save</span>
          </button>

          {/* Export Mockup / Print File Button */}
          <button
            id="header-export-btn"
            type="button"
            onClick={() => setIsExportModalOpen(true)}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer transition-all shadow-lg shadow-indigo-600/25"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Design</span>
          </button>
        </div>
      </header>

      {/* --- TOAST ALERT NOTIFICATION --- */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900/90 backdrop-blur-xl text-white text-xs font-semibold rounded-full shadow-xl border border-white/20 flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-150">
          <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
          {toastMessage}
        </div>
      )}

      {/* --- MAIN STUDIO WORKSPACE --- */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* LEFT / CENTER: MOCKUP CANVAS & INTERACTIVE STAGE (7 cols on lg)           */}
        {/* ========================================================================= */}
        <section className="lg:col-span-7 bg-white/20 backdrop-blur-sm rounded-[36px] border border-white/40 p-4 sm:p-6 shadow-inner flex flex-col items-center space-y-4 w-full">
          {/* Top Canvas Bar (View Toggle & Print Guideline Controls) */}
          <div className="w-full max-w-[540px] flex items-center justify-between bg-white/50 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/80 shadow-xs">
            {/* View Switcher Pills */}
            <div className="flex items-center gap-1.5 bg-white/40 backdrop-blur-sm p-1 rounded-full border border-white/60">
              <button
                id="canvas-view-front-btn"
                type="button"
                onClick={() => setCurrentView('front')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  currentView === 'front'
                    ? 'bg-white text-slate-900 shadow-xs border border-white/80'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Front View
              </button>
              <button
                id="canvas-view-back-btn"
                type="button"
                onClick={() => setCurrentView('back')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  currentView === 'back'
                    ? 'bg-white text-slate-900 shadow-xs border border-white/80'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Back View
              </button>
            </div>

            {/* Print Guide Toggle & Quick Placement */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPrintBoundary(!showPrintBoundary)}
                title="Toggle Print Boundary Outline"
                className={`px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-all flex items-center gap-1.5 shadow-2xs ${
                  showPrintBoundary
                    ? 'bg-indigo-50/90 backdrop-blur-sm border-indigo-200 text-indigo-700'
                    : 'bg-white/60 backdrop-blur-sm border-white/80 text-slate-500 hover:bg-white/90'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[11px] font-semibold">Print Guide</span>
              </button>

              {/* Clear Canvas */}
              {currentElements.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearCurrentView}
                  title="Clear All on Current View"
                  className="p-2 rounded-full border border-white/80 bg-white/60 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-400 cursor-pointer shadow-2xs transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Shirt Mockup Canvas Stage */}
          <div className="w-full flex justify-center">
            <DesignCanvas
              garment={selectedGarment}
              color={selectedColor}
              view={currentView}
              elements={currentElements}
              selectedElementId={selectedElementId}
              onSelectElement={setSelectedElementId}
              onUpdateElement={handleUpdateElement}
              onDeleteElement={handleDeleteElement}
              onDuplicateElement={handleDuplicateElement}
              showPrintBoundary={showPrintBoundary}
              blendMode={blendMode}
              textureIntensity={textureIntensity}
            />
          </div>

          {/* Quick Chest Placement Chips (when element selected) */}
          <div className="w-full max-w-[540px] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 px-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-600 text-[11px] uppercase tracking-wider">Placement:</span>
              <button
                type="button"
                onClick={() => handleApplyPlacementPreset('center')}
                disabled={!selectedElement}
                className="px-3 py-1 rounded-full bg-white/60 hover:bg-white backdrop-blur-sm border border-white/80 hover:border-indigo-400 disabled:opacity-40 cursor-pointer text-[11px] font-semibold text-slate-700 shadow-2xs transition-all"
              >
                Center Chest
              </button>
              <button
                type="button"
                onClick={() => handleApplyPlacementPreset('left_chest')}
                disabled={!selectedElement}
                className="px-3 py-1 rounded-full bg-white/60 hover:bg-white backdrop-blur-sm border border-white/80 hover:border-indigo-400 disabled:opacity-40 cursor-pointer text-[11px] font-semibold text-slate-700 shadow-2xs transition-all"
              >
                Left Pocket / Crest
              </button>
            </div>

            <div className="text-[11px] font-mono text-slate-500 bg-white/50 px-2.5 py-0.5 rounded-full border border-white/80">
              {currentElements.length} {currentElements.length === 1 ? 'layer' : 'layers'} · {currentView}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* RIGHT: CONTROL STUDIO / DESIGN PANELS (5 cols on lg)                      */}
        {/* ========================================================================= */}
        <section className="lg:col-span-5 bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl shadow-xl p-5 sm:p-6 flex flex-col space-y-5">
          {/* Main Studio Navigation Tabs */}
          <nav className="grid grid-cols-4 gap-1.5 bg-white/40 backdrop-blur-md p-1.5 rounded-2xl border border-white/60 shadow-2xs">
            <button
              id="tab-btn-garment"
              type="button"
              onClick={() => setActiveTab('garment')}
              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                activeTab === 'garment'
                  ? 'bg-white text-indigo-700 shadow-sm border border-white/80'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              <span>Garment</span>
            </button>

            <button
              id="tab-btn-artwork"
              type="button"
              onClick={() => setActiveTab('artwork')}
              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                activeTab === 'artwork'
                  ? 'bg-white text-indigo-700 shadow-sm border border-white/80'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Artwork</span>
            </button>

            <button
              id="tab-btn-text"
              type="button"
              onClick={() => setActiveTab('text')}
              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                activeTab === 'text'
                  ? 'bg-white text-indigo-700 shadow-sm border border-white/80'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>Text</span>
            </button>

            <button
              id="tab-btn-layers"
              type="button"
              onClick={() => setActiveTab('layers')}
              className={`py-2 px-1 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 relative ${
                activeTab === 'layers'
                  ? 'bg-white text-indigo-700 shadow-sm border border-white/80'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Layers</span>
              {currentElements.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-white text-indigo-600 text-[9px] font-black flex items-center justify-center border border-indigo-200">
                  {currentElements.length}
                </span>
              )}
            </button>
          </nav>

          {/* Active Tab Panel Content */}
          <div className="flex-1 min-h-[360px]">
            {activeTab === 'garment' && (
              <GarmentSelector
                selectedGarment={selectedGarment}
                selectedColor={selectedColor}
                currentView={currentView}
                onSelectGarment={(g) => {
                  setSelectedGarment(g);
                  // Ensure current color exists on new model or fallback to first available
                  const match = g.availableColors.find((c) => c.id === selectedColor.id);
                  setSelectedColor(match || g.availableColors[0]);
                  showToast(`Switched to ${g.brand} ${g.name}`);
                }}
                onSelectColor={(c) => {
                  setSelectedColor(c);
                  showToast(`Color changed to ${c.name}`);
                }}
                onSelectView={setCurrentView}
                textureIntensity={textureIntensity}
                onChangeTextureIntensity={setTextureIntensity}
                blendMode={blendMode}
                onChangeBlendMode={setBlendMode}
              />
            )}

            {activeTab === 'artwork' && (
              <ArtworkPanel
                onAddSvgElement={handleAddSvgElement}
                onAddImageElement={handleAddImageElement}
                selectedElement={selectedElement}
                onUpdateElement={handleUpdateElement}
              />
            )}

            {activeTab === 'text' && (
              <TextPanel
                onAddText={handleAddTextElement}
                selectedElement={selectedElement}
                onUpdateElement={handleUpdateElement}
              />
            )}

            {activeTab === 'layers' && (
              <ElementInspector
                element={selectedElement}
                elements={currentElements}
                onUpdateElement={handleUpdateElement}
                onDeleteElement={handleDeleteElement}
                onDuplicateElement={handleDuplicateElement}
                onReorderElements={(reordered) => updateCurrentElements(reordered, true)}
                onSelectElement={setSelectedElementId}
              />
            )}
          </div>
        </section>
      </main>

      {/* --- FROSTED GLASS FOOTER STATUS & DETAILS --- */}
      <footer className="bg-white/30 backdrop-blur-md border-t border-white/40 px-6 py-4 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">Custom Shirt Studio</span>
            <span className="text-slate-400">·</span>
            <span>Vector SVG Printing & Realistic Mockups</span>
          </div>
          <div className="flex items-center gap-3 text-slate-500 text-[11px]">
            <span className="bg-white/50 px-2.5 py-0.5 rounded-full border border-white/80">12"×16" DTG Print Zone</span>
            <span className="bg-white/50 px-2.5 py-0.5 rounded-full border border-white/80">Bella+Canvas & Gildan Certified</span>
            <span className="bg-white/50 px-2.5 py-0.5 rounded-full border border-white/80">Frosted Glass Studio</span>
          </div>
        </div>
      </footer>

      {/* --- MODALS --- */}
      {/* Saved Projects Library Modal */}
      <SavedDesignsModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        savedDesigns={savedDesigns}
        onLoadDesign={handleLoadDesign}
        onDeleteDesign={handleDeleteSavedDesign}
        onDuplicateDesign={handleDuplicateSavedDesign}
        onSaveCurrentDesign={handleSaveCurrentDesign}
        currentGarment={selectedGarment}
      />

      {/* Export Mockup & Print File Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        garment={selectedGarment}
        color={selectedColor}
        view={currentView}
        frontElements={frontElements}
        backElements={backElements}
        currentElements={currentElements}
      />
    </div>
  );
}
