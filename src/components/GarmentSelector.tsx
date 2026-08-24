import React from 'react';
import { ShirtBrand, GarmentSpec, GarmentColor, GarmentView } from '../types';
import { GARMENT_SPECS } from '../data/garments';
import { Shirt, Sparkles, Check } from 'lucide-react';

interface GarmentSelectorProps {
  selectedGarment: GarmentSpec;
  selectedColor: GarmentColor;
  currentView: GarmentView;
  onSelectGarment: (garment: GarmentSpec) => void;
  onSelectColor: (color: GarmentColor) => void;
  onSelectView: (view: GarmentView) => void;
  textureIntensity: number;
  onChangeTextureIntensity: (val: number) => void;
  blendMode: 'normal' | 'multiply';
  onChangeBlendMode: (mode: 'normal' | 'multiply') => void;
}

export const GarmentSelector: React.FC<GarmentSelectorProps> = ({
  selectedGarment,
  selectedColor,
  currentView,
  onSelectGarment,
  onSelectColor,
  onSelectView,
  textureIntensity,
  onChangeTextureIntensity,
  blendMode,
  onChangeBlendMode,
}) => {
  return (
    <div id="garment-selector-panel" className="space-y-5">
      {/* --- APPAREL STYLE CAROUSEL / SELECTOR --- */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Garment Model & Brand
          </label>
          <span className="text-xs font-semibold px-3 py-1 bg-white/60 backdrop-blur-md text-indigo-700 rounded-full border border-white/80 shadow-2xs">
            {selectedGarment.category}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {GARMENT_SPECS.map((spec) => {
            const isSelected = spec.id === selectedGarment.id;
            return (
              <button
                key={spec.id}
                id={`garment-card-${spec.id}`}
                type="button"
                onClick={() => onSelectGarment(spec)}
                className={`text-left p-3 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between backdrop-blur-md shadow-2xs ${
                  isSelected
                    ? 'border-indigo-400 bg-white/90 shadow-md ring-2 ring-indigo-500/20'
                    : 'border-white/80 bg-white/50 hover:bg-white/80 hover:border-indigo-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      {spec.brand}
                    </span>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-0.5 line-clamp-1">
                    {spec.name.split(' ')[0]} {spec.name.split(' ')[1]}
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                    {spec.fit}
                  </p>
                </div>
                <div className="mt-2 pt-2 border-t border-slate-200/50 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{spec.availableColors.length} colors</span>
                  <span className="font-semibold text-slate-700">{spec.basePrice}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* --- VIEW SWITCHER (FRONT / BACK) --- */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
          Garment Placement View
        </label>
        <div className="grid grid-cols-2 gap-2 bg-white/40 backdrop-blur-md p-1.5 rounded-2xl border border-white/60">
          <button
            id="view-toggle-front"
            type="button"
            onClick={() => onSelectView('front')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              currentView === 'front'
                ? 'bg-white text-slate-900 shadow-sm border border-white/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
            }`}
          >
            <Shirt className="w-3.5 h-3.5" />
            Front View
          </button>
          <button
            id="view-toggle-back"
            type="button"
            onClick={() => onSelectView('back')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              currentView === 'back'
                ? 'bg-white text-slate-900 shadow-sm border border-white/80'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
            }`}
          >
            <Shirt className="w-3.5 h-3.5 rotate-180" />
            Back View
          </button>
        </div>
      </div>

      {/* --- GARMENT COLOR PALETTE --- */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Garment Fabric Color
          </label>
          <span className="text-xs font-semibold text-slate-800 bg-white/50 px-2.5 py-0.5 rounded-full border border-white/80">
            {selectedColor.name}
          </span>
        </div>

        {/* Color Swatch Grid */}
        <div className="grid grid-cols-6 sm:grid-cols-8 gap-2 bg-white/50 backdrop-blur-md p-3 rounded-2xl border border-white/80 shadow-2xs">
          {selectedGarment.availableColors.map((col) => {
            const isColSelected = col.id === selectedColor.id;
            return (
              <button
                key={col.id}
                id={`color-swatch-${col.id}`}
                type="button"
                onClick={() => onSelectColor(col)}
                title={col.name}
                style={{ backgroundColor: col.hex }}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all hover:scale-105 cursor-pointer relative shadow-xs ${
                  isColSelected
                    ? 'ring-2 ring-indigo-600 ring-offset-2 scale-105 border-transparent'
                    : 'border-white/60 hover:border-slate-300'
                }`}
              >
                {isColSelected && (
                  <Check
                    className={`w-4 h-4 stroke-[3] ${
                      col.isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  />
                )}
              </button>
            );
          })}

          {/* Custom Hex Color Picker */}
          <label
            title="Pick custom garment color"
            className="w-9 h-9 rounded-xl border border-dashed border-indigo-300 bg-white/70 hover:bg-white flex items-center justify-center cursor-pointer relative transition-transform hover:scale-105 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <input
              id="custom-garment-hex-input"
              type="color"
              value={selectedColor.hex}
              onChange={(e) => {
                const hex = e.target.value;
                // Calculate brightness to determine if dark
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                const brightness = (r * 299 + g * 587 + b * 114) / 1000;
                onSelectColor({
                  id: 'custom',
                  name: `Custom (${hex.toUpperCase()})`,
                  hex,
                  isDark: brightness < 128,
                });
              }}
              className="sr-only"
            />
          </label>
        </div>
      </div>

      {/* --- MOCKUP REALISM CONTROLS --- */}
      <div className="bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white/80 shadow-2xs space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-800">
          <span>Realistic Fabric Creases & Shading</span>
          <span className="text-indigo-600 font-mono bg-white/70 px-2 py-0.5 rounded-full border border-white/80">{Math.round(textureIntensity * 100)}%</span>
        </div>
        <input
          id="shading-intensity-slider"
          type="range"
          min="0"
          max="0.8"
          step="0.05"
          value={textureIntensity}
          onChange={(e) => onChangeTextureIntensity(parseFloat(e.target.value))}
          className="w-full h-2 bg-white/80 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />

        <div className="flex items-center justify-between pt-2 border-t border-slate-200/50">
          <span className="text-xs font-semibold text-slate-700">Ink Fabric Blend</span>
          <button
            type="button"
            onClick={() => onChangeBlendMode(blendMode === 'multiply' ? 'normal' : 'multiply')}
            className={`px-3 py-1.5 text-xs font-bold rounded-full cursor-pointer transition-all shadow-2xs ${
              blendMode === 'multiply'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'bg-white/70 text-slate-700 border border-white/80'
            }`}
          >
            {blendMode === 'multiply' ? 'Dye Sub / Blended' : 'Direct Opaque'}
          </button>
        </div>
      </div>

      {/* --- SPECS INFO BOX --- */}
      <div className="text-[11px] text-slate-600 bg-indigo-50/50 backdrop-blur-sm p-4 rounded-2xl border border-indigo-100/80 space-y-1 shadow-2xs">
        <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider mb-1">Garment Specifications</p>
        <div className="font-bold text-slate-800">{selectedGarment.brand} - {selectedGarment.name}</div>
        <div><span className="text-slate-400">Material:</span> {selectedGarment.material}</div>
        <div><span className="text-slate-400">Description:</span> {selectedGarment.description}</div>
      </div>
    </div>
  );
};
