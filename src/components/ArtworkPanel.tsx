import React, { useState, useRef } from 'react';
import { ClipartItem, DesignElement } from '../types';
import { CLIPART_CATEGORIES, CLIPART_LIBRARY } from '../data/clipart';
import { Upload, Search, Palette, Plus, FileCode, Check } from 'lucide-react';

interface ArtworkPanelProps {
  onAddSvgElement: (svgString: string, name?: string) => void;
  onAddImageElement: (imageUrl: string, name?: string) => void;
  selectedElement: DesignElement | null;
  onUpdateElement: (updated: DesignElement) => void;
}

const POPULAR_INK_COLORS = [
  { name: 'Pitch Black', hex: '#111827' },
  { name: 'Crisp White', hex: '#FFFFFF' },
  { name: 'Vintage Cream', hex: '#FDFBF7' },
  { name: 'Crimson Red', hex: '#DC2626' },
  { name: 'Safety Orange', hex: '#F97316' },
  { name: 'Warm Amber', hex: '#F59E0B' },
  { name: 'Forest Emerald', hex: '#059669' },
  { name: 'Navy Blue', hex: '#1E3A8A' },
  { name: 'Sky Cyan', hex: '#06B6D4' },
  { name: 'Royal Purple', hex: '#7C3AED' },
  { name: 'Dusty Rose', hex: '#E11D48' },
  { name: 'Charcoal Slate', hex: '#475569' },
];

export const ArtworkPanel: React.FC<ArtworkPanelProps> = ({
  onAddSvgElement,
  onAddImageElement,
  selectedElement,
  onUpdateElement,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter clipart based on category and search query
  const filteredClipart = CLIPART_LIBRARY.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleFileUpload = (file: File) => {
    if (!file) return;

    if (file.type.includes('svg') || file.name.endsWith('.svg')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const svgContent = e.target?.result as string;
        if (svgContent) {
          onAddSvgElement(svgContent, file.name);
        }
      };
      reader.readAsText(file);
    } else if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        if (dataUrl) {
          onAddImageElement(dataUrl, file.name);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingFile(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div id="artwork-panel" className="space-y-4">
      {/* --- RECOLOR ACTIVE ELEMENT (IF SVG SELECTED) --- */}
      {selectedElement && selectedElement.type === 'svg' && (
        <div className="bg-white/60 backdrop-blur-md border border-white/80 p-4 rounded-2xl space-y-2.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-indigo-600" />
              Recolor Selected Graphic
            </span>
            <span className="text-[10px] font-mono text-indigo-700 bg-white px-2 py-0.5 rounded-full border border-indigo-200">
              {selectedElement.color || '#111827'}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 items-center">
            {POPULAR_INK_COLORS.map((ink) => {
              const isActive = (selectedElement.color || '#111827').toLowerCase() === ink.hex.toLowerCase();
              return (
                <button
                  key={ink.hex}
                  type="button"
                  onClick={() => onUpdateElement({ ...selectedElement, color: ink.hex })}
                  style={{ backgroundColor: ink.hex }}
                  title={ink.name}
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-transform hover:scale-110 cursor-pointer shadow-xs ${
                    isActive ? 'ring-2 ring-indigo-600 ring-offset-1 scale-105 border-transparent' : 'border-white/80'
                  }`}
                >
                  {isActive && (
                    <Check className={`w-3.5 h-3.5 stroke-[3] ${ink.hex === '#FFFFFF' || ink.hex === '#FDFBF7' ? 'text-slate-900' : 'text-white'}`} />
                  )}
                </button>
              );
            })}

            {/* Custom Color Input */}
            <label
              title="Custom Ink Color"
              className="w-7 h-7 rounded-lg border border-dashed border-indigo-300 bg-white/70 hover:bg-white flex items-center justify-center cursor-pointer transition-transform hover:scale-110 shadow-xs"
            >
              <Palette className="w-3.5 h-3.5 text-indigo-600" />
              <input
                type="color"
                value={selectedElement.color || '#111827'}
                onChange={(e) => onUpdateElement({ ...selectedElement, color: e.target.value })}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      )}

      {/* --- CUSTOM FILE UPLOAD ZONE --- */}
      <div
        id="svg-upload-dropzone"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFile(true);
        }}
        onDragLeave={() => setIsDraggingFile(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all backdrop-blur-md shadow-2xs ${
          isDraggingFile
            ? 'border-indigo-600 bg-indigo-50/80 scale-[1.01]'
            : 'border-white/80 bg-white/40 hover:bg-white/70 hover:border-indigo-300'
        }`}
      >
        <input
          ref={fileInputRef}
          id="custom-svg-file-input"
          type="file"
          accept=".svg,image/svg+xml,image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileUpload(e.target.files[0]);
            }
          }}
        />
        <div className="w-10 h-10 mx-auto rounded-2xl bg-white/80 border border-white/90 flex items-center justify-center text-indigo-600 mb-2 shadow-xs">
          <Upload className="w-5 h-5" />
        </div>
        <h4 className="text-xs font-bold text-slate-800">
          Upload Custom SVG or PNG
        </h4>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Drag & drop your vector file or click to browse
        </p>
      </div>

      {/* --- SEARCH & CATEGORY FILTER --- */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="clipart-search-input"
            type="text"
            placeholder="Search vector graphics (e.g., mountain, skull, retro)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white/60 backdrop-blur-sm border border-white/80 rounded-xl text-xs focus:bg-white focus:outline-indigo-600 transition-colors placeholder:text-slate-400"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {CLIPART_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-all shadow-2xs ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white/50 backdrop-blur-sm border border-white/80 text-slate-600 hover:bg-white/80 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* --- CLIPART VECTOR GRID --- */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Vector Graphics Library ({filteredClipart.length})
          </label>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-[340px] overflow-y-auto p-1.5 bg-white/30 backdrop-blur-md rounded-2xl border border-white/60 shadow-inner">
          {filteredClipart.map((item) => (
            <button
              key={item.id}
              id={`clipart-item-${item.id}`}
              type="button"
              onClick={() => onAddSvgElement(item.svg, item.name)}
              className="group p-3 rounded-2xl border border-white/80 bg-white/50 hover:bg-white/90 hover:border-indigo-400 transition-all cursor-pointer flex flex-col items-center justify-between text-center relative shadow-2xs backdrop-blur-sm"
            >
              <div
                className="w-14 h-14 flex items-center justify-center text-slate-800 group-hover:text-indigo-600 group-hover:scale-105 transition-transform [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: item.svg }}
              />
              <span className="text-[10px] font-semibold text-slate-600 group-hover:text-indigo-900 mt-1.5 line-clamp-1 w-full">
                {item.name}
              </span>
              <div className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-600 text-white rounded-full p-1 shadow-sm">
                <Plus className="w-2.5 h-2.5 stroke-[3]" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
