import React, { useMemo } from 'react';
import { DesignElement } from '../types';

interface DesignElementItemProps {
  element: DesignElement;
  isSelected: boolean;
  onSelect: (e: React.MouseEvent | React.TouchEvent) => void;
  onStartDrag: (e: React.MouseEvent | React.TouchEvent, handle?: string) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onToggleLock?: () => void;
  isPrintAreaInteractive?: boolean;
}

export const DesignElementItem: React.FC<DesignElementItemProps> = ({
  element,
  isSelected,
  onSelect,
  onStartDrag,
  onDelete,
  onDuplicate,
  isPrintAreaInteractive = true,
}) => {
  // Generate curved text SVG path if textCurvature is set
  const curvedTextData = useMemo(() => {
    if (element.type !== 'text' || !element.textCurvature || element.textCurvature === 0) {
      return null;
    }
    const curvature = element.textCurvature; // -100 to 100
    const pathId = `text-path-${element.id}`;
    
    // Calculate arc control points based on curvature
    const isUpward = curvature > 0;
    const arcHeight = (Math.abs(curvature) / 100) * 80;
    const yBaseline = isUpward ? 70 + arcHeight / 2 : 30;
    const peakY = isUpward ? yBaseline - arcHeight : yBaseline + arcHeight;

    const d = `M 10,${yBaseline} Q 100,${peakY} 190,${yBaseline}`;
    return { pathId, d };
  }, [element.type, element.textCurvature, element.id]);

  // Process SVG content with custom color if provided
  const renderedSvgContent = useMemo(() => {
    if (element.type !== 'svg' || !element.svgContent) return null;
    let content = element.svgContent;
    if (element.color) {
      // Replace currentColor with the chosen element color
      content = content.replace(/currentColor/g, element.color);
    }
    return content;
  }, [element.type, element.svgContent, element.color]);

  return (
    <div
      id={`element-container-${element.id}`}
      style={{
        position: 'absolute',
        left: `${element.x}%`,
        top: `${element.y}%`,
        width: `${element.width}%`,
        height: `${element.height}%`,
        transform: `translate(-50%, -50%) rotate(${element.rotation}deg) scaleX(${element.flippedX ? -1 : 1}) scaleY(${element.flippedY ? -1 : 1})`,
        opacity: element.opacity,
        zIndex: element.zIndex,
        pointerEvents: isPrintAreaInteractive ? 'auto' : 'none',
        touchAction: 'none',
      }}
      className={`group cursor-grab active:cursor-grabbing select-none transition-[box-shadow] duration-150 ${
        isSelected ? 'z-40' : ''
      }`}
      onMouseDown={(e) => {
        e.stopPropagation();
        onSelect(e);
        onStartDrag(e, 'move');
      }}
      onTouchStart={(e) => {
        e.stopPropagation();
        onSelect(e);
        onStartDrag(e, 'move');
      }}
    >
      {/* --- ELEMENT CONTENT RENDERING --- */}
      <div className="w-full h-full flex items-center justify-center relative overflow-visible">
        {element.type === 'svg' && renderedSvgContent && (
          <div
            className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-h-full drop-shadow-sm"
            dangerouslySetInnerHTML={{ __html: renderedSvgContent }}
          />
        )}

        {element.type === 'image' && element.imageUrl && (
          <img
            src={element.imageUrl}
            alt="Custom design element"
            className="w-full h-full object-contain pointer-events-none drop-shadow-sm"
            draggable={false}
          />
        )}

        {element.type === 'text' && element.text && (
          curvedTextData ? (
            // Curved SVG Text
            <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible">
              <defs>
                <path id={curvedTextData.pathId} d={curvedTextData.d} fill="none" />
              </defs>
              <text
                style={{
                  fontFamily: element.fontFamily || 'inherit',
                  fontSize: `${element.fontSize || 26}px`,
                  fontWeight: element.fontWeight || 'bold',
                  fill: element.textColor || '#111827',
                  letterSpacing: `${element.letterSpacing || 0}px`,
                  textTransform: element.textTransform || 'none',
                  stroke: element.strokeColor || 'none',
                  strokeWidth: element.strokeWidth || 0,
                }}
              >
                <textPath
                  href={`#${curvedTextData.pathId}`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {element.text}
                </textPath>
              </text>
            </svg>
          ) : (
            // Standard Rich Text
            <div
              style={{
                fontFamily: element.fontFamily || 'inherit',
                fontSize: `${element.fontSize || 28}px`,
                fontWeight: element.fontWeight || 'bold',
                color: element.textColor || '#111827',
                textAlign: element.textAlign || 'center',
                letterSpacing: `${element.letterSpacing || 0}px`,
                lineHeight: element.lineHeight || 1.15,
                textTransform: element.textTransform || 'none',
                WebkitTextStroke: element.strokeWidth && element.strokeWidth > 0 && element.strokeColor
                  ? `${element.strokeWidth}px ${element.strokeColor}`
                  : undefined,
                textShadow: element.shadowBlur && element.shadowBlur > 0 && element.shadowColor
                  ? `${element.shadowOffsetX || 0}px ${element.shadowOffsetY || 2}px ${element.shadowBlur}px ${element.shadowColor}`
                  : undefined,
              }}
              className="w-full select-none whitespace-pre-wrap break-words leading-tight"
            >
              {element.text}
            </div>
          )
        )}
      </div>

      {/* --- SELECTION BOUNDING BOX & HANDLES --- */}
      {isSelected && (
        <div className="absolute -inset-2 border-2 border-indigo-600 rounded-sm pointer-events-none ring-4 ring-indigo-500/20">
          {/* Top Rotation Knob */}
          <div
            id={`handle-rotate-${element.id}`}
            style={{ pointerEvents: 'auto' }}
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-2 border-indigo-600 rounded-full shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing hover:scale-110 transition-transform touch-none"
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartDrag(e, 'rotate');
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              onStartDrag(e, 'rotate');
            }}
            title="Rotate element"
          >
            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
            <div className="absolute top-5 w-0.5 h-2 bg-indigo-600" />
          </div>

          {/* Top-Right Quick Action: Delete */}
          <button
            id={`handle-delete-${element.id}`}
            style={{ pointerEvents: 'auto' }}
            type="button"
            className="absolute -top-3.5 -right-3.5 w-6 h-6 bg-rose-500 hover:bg-rose-600 active:scale-95 text-white rounded-full shadow-md flex items-center justify-center cursor-pointer transition-transform"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            title="Delete element"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Top-Left Quick Action: Duplicate */}
          <button
            id={`handle-duplicate-${element.id}`}
            style={{ pointerEvents: 'auto' }}
            type="button"
            className="absolute -top-3.5 -left-3.5 w-6 h-6 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-full shadow-md flex items-center justify-center cursor-pointer transition-transform"
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate();
            }}
            title="Duplicate element"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          </button>

          {/* Corner Resize Handles */}
          {/* Bottom-Right Scale Handle */}
          <div
            id={`handle-scale-se-${element.id}`}
            style={{ pointerEvents: 'auto' }}
            className="absolute -bottom-2 -right-2 w-5 h-5 bg-white border-2 border-indigo-600 rounded-sm shadow cursor-se-resize touch-none flex items-center justify-center"
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartDrag(e, 'scale-se');
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              onStartDrag(e, 'scale-se');
            }}
          />

          {/* Bottom-Left Scale Handle */}
          <div
            id={`handle-scale-sw-${element.id}`}
            style={{ pointerEvents: 'auto' }}
            className="absolute -bottom-2 -left-2 w-5 h-5 bg-white border-2 border-indigo-600 rounded-sm shadow cursor-sw-resize touch-none"
            onMouseDown={(e) => {
              e.stopPropagation();
              onStartDrag(e, 'scale-sw');
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              onStartDrag(e, 'scale-sw');
            }}
          />
        </div>
      )}
    </div>
  );
};
