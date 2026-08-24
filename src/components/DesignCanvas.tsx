import React, { useRef, useState, useCallback, useEffect } from 'react';
import { GarmentSpec, GarmentColor, GarmentView, DesignElement } from '../types';
import { GarmentVector } from './GarmentVector';
import { DesignElementItem } from './DesignElementItem';

interface DesignCanvasProps {
  garment: GarmentSpec;
  color: GarmentColor;
  view: GarmentView;
  elements: DesignElement[];
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (updated: DesignElement) => void;
  onDeleteElement: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  showPrintBoundary?: boolean;
  blendMode?: 'normal' | 'multiply';
  textureIntensity?: number;
}

interface DragState {
  elementId: string;
  handle: string; // 'move' | 'rotate' | 'scale-se' | 'scale-sw'
  startX: number;
  startY: number;
  initialElemX: number;
  initialElemY: number;
  initialElemWidth: number;
  initialElemHeight: number;
  initialRotation: number;
  centerScreenX: number;
  centerScreenY: number;
}

export const DesignCanvas: React.FC<DesignCanvasProps> = ({
  garment,
  color,
  view,
  elements,
  selectedElementId,
  onSelectElement,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
  showPrintBoundary = true,
  blendMode = 'multiply',
  textureIntensity = 0.4,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const printAreaRef = useRef<HTMLDivElement>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [showSnapGuide, setShowSnapGuide] = useState<{ x: boolean; y: boolean }>({ x: false, y: false });

  const printSpec = view === 'front' ? garment.printArea.front : garment.printArea.back;

  // Helper to extract (x,y) from mouse or touch
  const getPointerPos = (e: MouseEvent | TouchEvent | React.MouseEvent | React.TouchEvent) => {
    if ('touches' in e && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if ('clientX' in e) {
      return { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };
    }
    return { x: 0, y: 0 };
  };

  const handleStartDrag = (
    element: DesignElement,
    e: React.MouseEvent | React.TouchEvent,
    handle: string = 'move'
  ) => {
    if (element.locked) return;
    const pos = getPointerPos(e);
    const printArea = printAreaRef.current;
    if (!printArea) return;

    const printRect = printArea.getBoundingClientRect();
    const elemScreenX = printRect.left + (element.x / 100) * printRect.width;
    const elemScreenY = printRect.top + (element.y / 100) * printRect.height;

    setDragState({
      elementId: element.id,
      handle,
      startX: pos.x,
      startY: pos.y,
      initialElemX: element.x,
      initialElemY: element.y,
      initialElemWidth: element.width,
      initialElemHeight: element.height,
      initialRotation: element.rotation,
      centerScreenX: elemScreenX,
      centerScreenY: elemScreenY,
    });
  };

  const handlePointerMove = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!dragState || !printAreaRef.current) return;
      const pos = getPointerPos(e);
      const printRect = printAreaRef.current.getBoundingClientRect();
      const currentElement = elements.find((el) => el.id === dragState.elementId);
      if (!currentElement) return;

      if (dragState.handle === 'move') {
        const deltaPixelsX = pos.x - dragState.startX;
        const deltaPixelsY = pos.y - dragState.startY;

        const deltaPercentX = (deltaPixelsX / printRect.width) * 100;
        const deltaPercentY = (deltaPixelsY / printRect.height) * 100;

        let newX = dragState.initialElemX + deltaPercentX;
        let newY = dragState.initialElemY + deltaPercentY;

        // Smart snap to horizontal/vertical center (50%)
        const snapThreshold = 2.0;
        let snapX = false;
        let snapY = false;

        if (Math.abs(newX - 50) < snapThreshold) {
          newX = 50;
          snapX = true;
        }
        if (Math.abs(newY - 50) < snapThreshold) {
          newY = 50;
          snapY = true;
        }

        setShowSnapGuide({ x: snapX, y: snapY });

        // Clamp inside safe visible bounds
        newX = Math.max(0, Math.min(100, newX));
        newY = Math.max(0, Math.min(100, newY));

        onUpdateElement({
          ...currentElement,
          x: Math.round(newX * 10) / 10,
          y: Math.round(newY * 10) / 10,
        });
      } else if (dragState.handle === 'rotate') {
        const rad = Math.atan2(pos.y - dragState.centerScreenY, pos.x - dragState.centerScreenX);
        let deg = (rad * 180) / Math.PI + 90; // offset so top handle is 0 deg
        if (deg < 0) deg += 360;

        // Snap to 0, 90, 180, 270 within 4 degrees
        const snapAngles = [0, 90, 180, 270, 360];
        for (const sa of snapAngles) {
          if (Math.abs(deg - sa) < 4) {
            deg = sa % 360;
            break;
          }
        }

        onUpdateElement({
          ...currentElement,
          rotation: Math.round(deg),
        });
      } else if (dragState.handle.startsWith('scale')) {
        const deltaPixelsX = pos.x - dragState.startX;
        const deltaPercentX = (deltaPixelsX / printRect.width) * 100;

        // Maintain aspect ratio
        const aspectRatio = dragState.initialElemWidth / dragState.initialElemHeight;
        let newWidth = Math.max(10, Math.min(95, dragState.initialElemWidth + deltaPercentX * 2));
        let newHeight = newWidth / aspectRatio;

        if (newHeight > 95) {
          newHeight = 95;
          newWidth = newHeight * aspectRatio;
        }

        onUpdateElement({
          ...currentElement,
          width: Math.round(newWidth * 10) / 10,
          height: Math.round(newHeight * 10) / 10,
        });
      }
    },
    [dragState, elements, onUpdateElement]
  );

  const handlePointerUp = useCallback(() => {
    setDragState(null);
    setShowSnapGuide({ x: false, y: false });
  }, []);

  useEffect(() => {
    if (dragState) {
      window.addEventListener('mousemove', handlePointerMove, { passive: false });
      window.addEventListener('mouseup', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove, { passive: false });
      window.addEventListener('touchend', handlePointerUp);
    }
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
    };
  }, [dragState, handlePointerMove, handlePointerUp]);

  return (
    <div
      ref={containerRef}
      id="mockup-canvas-wrapper"
      className="relative w-full max-w-[540px] aspect-[5/6] mx-auto select-none rounded-[32px] overflow-hidden bg-white/40 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-center p-3 sm:p-5"
      onClick={() => onSelectElement(null)}
    >
      {/* Garment Base Vector & Realistic Lighting */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center p-2 sm:p-4 pointer-events-none">
        <GarmentVector
          brand={garment.id}
          view={view}
          color={color}
          showTexture={true}
          textureIntensity={textureIntensity}
        />
      </div>

      {/* Printable Chest/Back Area Container */}
      <div
        ref={printAreaRef}
        id="dtg-print-area"
        style={{
          position: 'absolute',
          left: `${printSpec.x}%`,
          top: `${printSpec.y}%`,
          width: `${printSpec.width}%`,
          height: `${printSpec.height}%`,
          mixBlendMode: blendMode === 'multiply' && !color.isDark ? 'multiply' : 'normal',
        }}
        className={`relative transition-[outline] duration-200 ${
          showPrintBoundary
            ? 'outline-1 outline-dashed outline-indigo-500/60 bg-indigo-500/[0.02] rounded-sm'
            : ''
        }`}
        onClick={(e) => {
          // If clicked directly on empty print area
          if (e.target === printAreaRef.current) {
            onSelectElement(null);
          }
        }}
      >
        {/* Alignment Crosshairs Guide */}
        {showPrintBoundary && (
          <>
            <div className="absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-indigo-400/40 pointer-events-none -translate-x-1/2" />
            <div className="absolute top-1/2 left-0 right-0 h-px border-t border-dashed border-indigo-400/40 pointer-events-none -translate-y-1/2" />
            <div className="absolute top-1.5 left-1.5 text-[9px] font-mono tracking-wider font-semibold text-indigo-700 uppercase pointer-events-none bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-md border border-white/90 shadow-2xs">
              {view === 'front' ? 'Chest Print Area' : 'Back Print Area'}
            </div>
          </>
        )}

        {/* Dynamic Snap Guides during drag */}
        {showSnapGuide.x && (
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-indigo-600 pointer-events-none -translate-x-1/2 z-50 shadow-sm" />
        )}
        {showSnapGuide.y && (
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-indigo-600 pointer-events-none -translate-y-1/2 z-50 shadow-sm" />
        )}

        {/* Design Elements List */}
        {elements.map((el) => (
          <DesignElementItem
            key={el.id}
            element={el}
            isSelected={el.id === selectedElementId}
            onSelect={() => onSelectElement(el.id)}
            onStartDrag={(e, handle) => handleStartDrag(el, e, handle)}
            onDelete={() => onDeleteElement(el.id)}
            onDuplicate={() => onDuplicateElement(el.id)}
          />
        ))}

        {/* Empty state hint if no elements */}
        {elements.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center pointer-events-none">
            <div className="w-11 h-11 rounded-2xl bg-white/70 backdrop-blur-md border border-white/90 flex items-center justify-center text-indigo-600 mb-2 shadow-xs">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>
            <p className="text-xs font-semibold text-slate-700">
              Drag artwork or add text here
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              12" × 16" Safe DTG Print Zone
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
