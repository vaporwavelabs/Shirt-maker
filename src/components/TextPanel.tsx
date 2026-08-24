import React from 'react';
import { DesignElement } from '../types';
import { FONT_OPTIONS, ensureGoogleFontLoaded } from '../data/fonts';
import { Type, AlignLeft, AlignCenter, AlignRight, Sliders, Palette, Plus, Sparkles, Check } from 'lucide-react';

interface TextPanelProps {
  onAddText: (initialText?: string, preset?: Partial<DesignElement>) => void;
  selectedElement: DesignElement | null;
  onUpdateElement: (updated: DesignElement) => void;
}

const TEXT_PRESETS = [
  {
    title: 'Vintage Curved Arch',
    text: 'PACIFIC COAST',
    fontId: 'lobster',
    curvature: 45,
    fontSize: 26,
    color: '#D97706',
  },
  {
    title: 'Athletic Varsity Block',
    text: 'BROOKLYN 92',
    fontId: 'impact_sans',
    curvature: 0,
    fontSize: 32,
    color: '#1E3A8A',
    strokeColor: '#FFFFFF',
    strokeWidth: 1,
  },
  {
    title: 'Modern Minimalist',
    text: 'COLLECTIVE',
    fontId: 'montserrat',
    curvature: 0,
    fontSize: 20,
    letterSpacing: 6,
    color: '#111827',
  },
  {
    title: 'Street Graffiti',
    text: 'WILD & FREE',
    fontId: 'permanent_marker',
    curvature: -15,
    fontSize: 28,
    color: '#DC2626',
  },
];

const TEXT_COLORS = [
  '#111827', '#FFFFFF', '#FDFBF7', '#DC2626', '#F97316', '#F59E0B',
  '#059669', '#1E3A8A', '#2563EB', '#7C3AED', '#DB2777', '#475569'
];

export const TextPanel: React.FC<TextPanelProps> = ({
  onAddText,
  selectedElement,
  onUpdateElement,
}) => {
  const isTextSelected = selectedElement && selectedElement.type === 'text';

  const handleFontChange = (fontFamily: string, googleFont?: string) => {
    if (googleFont) {
      ensureGoogleFontLoaded(googleFont);
    }
    if (isTextSelected) {
      onUpdateElement({ ...selectedElement, fontFamily });
    }
  };

  return (
    <div id="text-panel" className="space-y-4">
      {/* --- ADD NEW TEXT BUTTON & PRESETS --- */}
      <div>
        <button
          id="btn-add-new-text"
          type="button"
          onClick={() => onAddText('YOUR TEXT HERE')}
          className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold rounded-2xl shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all text-xs"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Add Custom Text Layer
        </button>

        {/* Quick Style Presets */}
        <div className="mt-3">
          <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5 block">
            Typography Presets
          </label>
          <div className="grid grid-cols-2 gap-2">
            {TEXT_PRESETS.map((preset, idx) => {
              const font = FONT_OPTIONS.find((f) => f.id === preset.fontId);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (font?.googleFont) ensureGoogleFontLoaded(font.googleFont);
                    onAddText(preset.text, {
                      fontFamily: font?.family || 'inherit',
                      fontSize: preset.fontSize,
                      textColor: preset.color,
                      textCurvature: preset.curvature,
                      letterSpacing: preset.letterSpacing || 0,
                      strokeColor: preset.strokeColor,
                      strokeWidth: preset.strokeWidth || 0,
                    });
                  }}
                  className="p-2.5 border border-white/80 bg-white/50 hover:border-indigo-400 hover:bg-white/90 rounded-2xl text-left cursor-pointer transition-all shadow-2xs backdrop-blur-sm"
                >
                  <span className="text-[10px] font-bold text-slate-400 block mb-0.5">
                    {preset.title}
                  </span>
                  <span
                    style={{ fontFamily: font?.family || 'sans-serif', color: preset.color }}
                    className="text-xs font-bold block truncate"
                  >
                    {preset.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* --- ACTIVE TEXT CUSTOMIZER --- */}
      {isTextSelected ? (
        <div className="bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white/80 space-y-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-indigo-600" />
              Edit Selected Text
            </span>
            <span className="text-[10px] text-indigo-700 bg-white/80 px-2 py-0.5 rounded-full border border-white/90 font-mono">Live Sync</span>
          </div>

          {/* Text Input Field */}
          <div>
            <textarea
              id="selected-text-content-input"
              rows={2}
              value={selectedElement.text || ''}
              onChange={(e) => onUpdateElement({ ...selectedElement, text: e.target.value })}
              placeholder="Type your design text..."
              className="w-full p-2.5 bg-white/80 backdrop-blur-xs border border-white/90 rounded-xl text-xs font-medium focus:outline-indigo-600 transition-colors shadow-2xs placeholder:text-slate-400"
            />
          </div>

          {/* Font Family Selector */}
          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1.5">
              Font Family
            </label>
            <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto p-1.5 bg-white/40 backdrop-blur-xs rounded-xl border border-white/80">
              {FONT_OPTIONS.map((f) => {
                const isActive = selectedElement.fontFamily === f.family;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleFontChange(f.family, f.googleFont)}
                    style={{ fontFamily: f.family }}
                    className={`px-2.5 py-1.5 rounded-lg text-left text-xs truncate transition-all cursor-pointer ${
                      isActive ? 'bg-indigo-600 text-white font-bold shadow-xs' : 'hover:bg-white/80 text-slate-800'
                    }`}
                  >
                    {f.name.split(' (')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text Color Picker */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-bold text-slate-600">Text Ink Color</label>
              <span className="text-[10px] font-mono text-slate-500 bg-white/70 px-2 py-0.5 rounded-full border border-white/80">{selectedElement.textColor || '#111827'}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 items-center">
              {TEXT_COLORS.map((hex) => {
                const isColActive = (selectedElement.textColor || '#111827').toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onUpdateElement({ ...selectedElement, textColor: hex })}
                    style={{ backgroundColor: hex }}
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center cursor-pointer transition-transform hover:scale-110 shadow-2xs ${
                      isColActive ? 'ring-2 ring-indigo-600 ring-offset-1 border-transparent' : 'border-white/80'
                    }`}
                  >
                    {isColActive && (
                      <Check className={`w-3 h-3 stroke-[3] ${hex === '#FFFFFF' || hex === '#FDFBF7' ? 'text-slate-900' : 'text-white'}`} />
                    )}
                  </button>
                );
              })}
              {/* Custom color */}
              <label className="w-6 h-6 rounded-lg border border-dashed border-indigo-300 bg-white/70 hover:bg-white flex items-center justify-center cursor-pointer shadow-2xs">
                <Palette className="w-3 h-3 text-indigo-600" />
                <input
                  type="color"
                  value={selectedElement.textColor || '#111827'}
                  onChange={(e) => onUpdateElement({ ...selectedElement, textColor: e.target.value })}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Arc Curvature Slider */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
              <span>Text Arc Curvature</span>
              <span className="font-mono text-indigo-600 bg-white/70 px-1.5 py-0.2 rounded border border-white/80">{selectedElement.textCurvature || 0}°</span>
            </div>
            <input
              id="text-curvature-slider"
              type="range"
              min="-80"
              max="80"
              step="5"
              value={selectedElement.textCurvature || 0}
              onChange={(e) => onUpdateElement({ ...selectedElement, textCurvature: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/80 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          {/* Size and Spacing Sliders */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
                <span>Font Size</span>
                <span className="font-mono text-slate-500 bg-white/70 px-1 rounded">{selectedElement.fontSize || 28}px</span>
              </div>
              <input
                type="range"
                min="12"
                max="72"
                value={selectedElement.fontSize || 28}
                onChange={(e) => onUpdateElement({ ...selectedElement, fontSize: parseInt(e.target.value) })}
                className="w-full h-2 bg-white/80 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
                <span>Letter Spacing</span>
                <span className="font-mono text-slate-500 bg-white/70 px-1 rounded">{selectedElement.letterSpacing || 0}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={selectedElement.letterSpacing || 0}
                onChange={(e) => onUpdateElement({ ...selectedElement, letterSpacing: parseInt(e.target.value) })}
                className="w-full h-2 bg-white/80 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>

          {/* Stroke / Outline and Case Formats */}
          <div className="flex items-center justify-between pt-2.5 border-t border-slate-200/50">
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => onUpdateElement({
                  ...selectedElement,
                  textTransform: selectedElement.textTransform === 'uppercase' ? 'none' : 'uppercase'
                })}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-all shadow-2xs ${
                  selectedElement.textTransform === 'uppercase' ? 'bg-indigo-600 text-white' : 'bg-white/70 border border-white/80 text-slate-700'
                }`}
              >
                ALL CAPS
              </button>
            </div>

            {/* Stroke toggle */}
            <div className="flex items-center gap-1.5">
              <label className="text-[11px] font-semibold text-slate-600">Outline:</label>
              <input
                type="checkbox"
                checked={Boolean(selectedElement.strokeWidth && selectedElement.strokeWidth > 0)}
                onChange={(e) => {
                  onUpdateElement({
                    ...selectedElement,
                    strokeWidth: e.target.checked ? 1.5 : 0,
                    strokeColor: selectedElement.strokeColor || '#FFFFFF'
                  });
                }}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              {selectedElement.strokeWidth && selectedElement.strokeWidth > 0 ? (
                <input
                  type="color"
                  value={selectedElement.strokeColor || '#FFFFFF'}
                  onChange={(e) => onUpdateElement({ ...selectedElement, strokeColor: e.target.value })}
                  className="w-5 h-5 rounded cursor-pointer border border-white/80 shadow-2xs"
                />
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 px-4 bg-white/40 backdrop-blur-md rounded-2xl border border-dashed border-white/80 text-slate-400 shadow-2xs">
          <Type className="w-6 h-6 mx-auto mb-1.5 opacity-60 text-slate-400" />
          <p className="text-xs font-medium text-slate-500">Select a text layer on the shirt to edit its typography, font, curvature, and color.</p>
        </div>
      )}
    </div>
  );
};
