import React from 'react';
import { DesignElement } from '../types';
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  FlipHorizontal,
  FlipVertical,
  RotateCcw,
  Layers,
  ArrowUp,
  ArrowDown,
  Trash2,
  Copy,
  Lock,
  Unlock,
  Move
} from 'lucide-react';

interface ElementInspectorProps {
  element: DesignElement | null;
  elements: DesignElement[];
  onUpdateElement: (updated: DesignElement) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  onReorderElements: (reordered: DesignElement[]) => void;
  onSelectElement: (id: string | null) => void;
}

export const ElementInspector: React.FC<ElementInspectorProps> = ({
  element,
  elements,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  onReorderElements,
  onSelectElement,
}) => {
  if (!element) {
    return (
      <div id="element-inspector-empty" className="space-y-4">
        <div className="text-center py-8 px-4 bg-white/40 backdrop-blur-md rounded-2xl border border-dashed border-white/80 text-slate-400 shadow-2xs">
          <Layers className="w-6 h-6 mx-auto mb-1.5 opacity-60 text-slate-400" />
          <p className="text-xs font-medium text-slate-500">No layer selected. Click any artwork or text on the shirt to adjust transform & layer order.</p>
        </div>

        {/* All Layers Quick List */}
        {elements.length > 0 && (
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">
              Layers on this view ({elements.length})
            </label>
            <div className="space-y-1.5">
              {elements.map((el, idx) => (
                <div
                  key={el.id}
                  onClick={() => onSelectElement(el.id)}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-white/80 bg-white/50 hover:border-indigo-400 hover:bg-white/80 cursor-pointer text-xs transition-all shadow-2xs backdrop-blur-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-white/80 font-mono text-[10px] text-slate-600 flex items-center justify-center border border-white/90 shadow-2xs">
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-slate-800 capitalize truncate max-w-[140px]">
                      {el.type === 'text' ? `Text: "${el.text}"` : el.type === 'svg' ? 'Vector SVG' : 'Image Graphic'}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-indigo-600 bg-white/70 px-2 py-0.5 rounded-full border border-white/80">Select</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Align Actions
  const handleCenterHorizontal = () => {
    onUpdateElement({ ...element, x: 50 });
  };

  const handleCenterVertical = () => {
    onUpdateElement({ ...element, y: 50 });
  };

  const handleResetRotation = () => {
    onUpdateElement({ ...element, rotation: 0 });
  };

  const handleFlipX = () => {
    onUpdateElement({ ...element, flippedX: !element.flippedX });
  };

  const handleFlipY = () => {
    onUpdateElement({ ...element, flippedY: !element.flippedY });
  };

  const handleMoveZ = (direction: 'up' | 'down') => {
    const currentIndex = elements.findIndex((el) => el.id === element.id);
    if (currentIndex === -1) return;
    const targetIndex = direction === 'up' ? currentIndex + 1 : currentIndex - 1;
    if (targetIndex < 0 || targetIndex >= elements.length) return;

    const newArr = [...elements];
    const [moved] = newArr.splice(currentIndex, 1);
    newArr.splice(targetIndex, 0, moved);
    // Update zIndices
    const updated = newArr.map((item, idx) => ({ ...item, zIndex: idx + 1 }));
    onReorderElements(updated);
  };

  // Nudge Pixel controls
  const handleNudge = (dx: number, dy: number) => {
    onUpdateElement({
      ...element,
      x: Math.max(0, Math.min(100, Math.round((element.x + dx) * 10) / 10)),
      y: Math.max(0, Math.min(100, Math.round((element.y + dy) * 10) / 10)),
    });
  };

  return (
    <div id="element-inspector-panel" className="space-y-4">
      {/* Header & Quick Actions */}
      <div className="flex items-center justify-between bg-white/60 backdrop-blur-md p-3 rounded-2xl border border-white/80 shadow-2xs">
        <div>
          <span className="text-xs font-bold text-slate-900 capitalize">
            {element.type === 'text' ? 'Text Layer' : element.type === 'svg' ? 'Vector SVG' : 'Image Graphic'}
          </span>
          <p className="text-[10px] text-slate-500 font-mono">
            X: {element.x}% · Y: {element.y}%
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onUpdateElement({ ...element, locked: !element.locked })}
            title={element.locked ? 'Unlock layer' : 'Lock layer'}
            className={`p-1.5 rounded-xl border cursor-pointer transition-colors shadow-2xs ${
              element.locked ? 'bg-amber-500 text-white border-amber-600' : 'bg-white/80 text-slate-600 border-white/90 hover:bg-white'
            }`}
          >
            {element.locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => onDuplicateElement(element.id)}
            title="Duplicate"
            className="p-1.5 rounded-xl border border-white/90 bg-white/80 text-slate-600 hover:bg-white cursor-pointer shadow-2xs"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDeleteElement(element.id)}
            title="Delete"
            className="p-1.5 rounded-xl border border-rose-200 bg-rose-50/80 text-rose-600 hover:bg-rose-100 cursor-pointer shadow-2xs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Alignment & Transforms */}
      <div>
        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5 block">
          Alignment & Orientation
        </label>
        <div className="grid grid-cols-5 gap-1.5">
          <button
            type="button"
            onClick={handleCenterHorizontal}
            title="Center Horizontally"
            className="p-2 rounded-xl border border-white/80 bg-white/50 hover:bg-white hover:border-indigo-400 flex items-center justify-center cursor-pointer text-slate-700 shadow-2xs transition-all"
          >
            <AlignCenterHorizontal className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleCenterVertical}
            title="Center Vertically"
            className="p-2 rounded-xl border border-white/80 bg-white/50 hover:bg-white hover:border-indigo-400 flex items-center justify-center cursor-pointer text-slate-700 shadow-2xs transition-all"
          >
            <AlignCenterVertical className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleFlipX}
            title="Flip Horizontal"
            className={`p-2 rounded-xl border flex items-center justify-center cursor-pointer transition-all shadow-2xs ${
              element.flippedX ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/50 border-white/80 text-slate-700 hover:bg-white'
            }`}
          >
            <FlipHorizontal className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleFlipY}
            title="Flip Vertical"
            className={`p-2 rounded-xl border flex items-center justify-center cursor-pointer transition-all shadow-2xs ${
              element.flippedY ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/50 border-white/80 text-slate-700 hover:bg-white'
            }`}
          >
            <FlipVertical className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetRotation}
            title="Reset Rotation (0°)"
            className="p-2 rounded-xl border border-white/80 bg-white/50 hover:bg-white hover:border-indigo-400 flex items-center justify-center cursor-pointer text-slate-700 shadow-2xs transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Layer Order & Hierarchy */}
      <div>
        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5 block">
          Layer Stacking Order
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleMoveZ('up')}
            className="py-2 px-3 rounded-xl border border-white/80 bg-white/50 hover:bg-white text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs transition-all"
          >
            <ArrowUp className="w-3.5 h-3.5 text-indigo-600" />
            Bring Forward
          </button>
          <button
            type="button"
            onClick={() => handleMoveZ('down')}
            className="py-2 px-3 rounded-xl border border-white/80 bg-white/50 hover:bg-white text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs transition-all"
          >
            <ArrowDown className="w-3.5 h-3.5 text-indigo-600" />
            Send Backward
          </button>
        </div>
      </div>

      {/* Sliders: Scale Size & Opacity */}
      <div className="bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white/80 space-y-3 shadow-2xs">
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
            <span>Size Scale</span>
            <span className="font-mono text-slate-500 bg-white/70 px-1.5 py-0.2 rounded border border-white/80">{Math.round(element.width)}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="90"
            value={element.width}
            onChange={(e) => {
              const newW = parseFloat(e.target.value);
              const ratio = element.height / element.width;
              onUpdateElement({
                ...element,
                width: newW,
                height: Math.round(newW * ratio * 10) / 10,
              });
            }}
            className="w-full h-2 bg-white/80 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
            <span>Opacity / Transparency</span>
            <span className="font-mono text-slate-500 bg-white/70 px-1.5 py-0.2 rounded border border-white/80">{Math.round(element.opacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.05"
            value={element.opacity}
            onChange={(e) => onUpdateElement({ ...element, opacity: parseFloat(e.target.value) })}
            className="w-full h-2 bg-white/80 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
            <span>Rotation Angle</span>
            <span className="font-mono text-indigo-600 bg-white/70 px-1.5 py-0.2 rounded border border-white/80">{element.rotation}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={element.rotation}
            onChange={(e) => onUpdateElement({ ...element, rotation: parseInt(e.target.value) })}
            className="w-full h-2 bg-white/80 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>
      </div>

      {/* Precision Nudge Keys (Ideal for mobile & touch) */}
      <div className="bg-white/50 backdrop-blur-md p-3.5 rounded-2xl border border-white/80 shadow-2xs">
        <label className="text-[11px] font-bold text-slate-600 mb-2 flex items-center gap-1.5">
          <Move className="w-3.5 h-3.5 text-indigo-600" />
          Fine Pixel Nudge (1% steps)
        </label>
        <div className="grid grid-cols-3 gap-1.5 w-32 mx-auto">
          <div />
          <button
            type="button"
            onClick={() => handleNudge(0, -1)}
            className="p-2 bg-white/80 border border-white/90 hover:bg-white rounded-xl text-center text-xs font-bold cursor-pointer shadow-2xs"
          >
            ▲
          </button>
          <div />
          <button
            type="button"
            onClick={() => handleNudge(-1, 0)}
            className="p-2 bg-white/80 border border-white/90 hover:bg-white rounded-xl text-center text-xs font-bold cursor-pointer shadow-2xs"
          >
            ◀
          </button>
          <button
            type="button"
            onClick={() => handleNudge(0, 1)}
            className="p-2 bg-white/80 border border-white/90 hover:bg-white rounded-xl text-center text-xs font-bold cursor-pointer shadow-2xs"
          >
            ▼
          </button>
          <button
            type="button"
            onClick={() => handleNudge(1, 0)}
            className="p-2 bg-white/80 border border-white/90 hover:bg-white rounded-xl text-center text-xs font-bold cursor-pointer shadow-2xs"
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
};
