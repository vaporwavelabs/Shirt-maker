export type ShirtBrand = 'bella_canvas_3001' | 'gildan_5000' | 'comfort_colors_1717' | 'gildan_18500_hoodie' | 'bella_canvas_3501_long' | 'next_level_6210';

export type GarmentView = 'front' | 'back';

export interface GarmentColor {
  id: string;
  name: string;
  hex: string;
  isDark?: boolean;
}

export interface GarmentSpec {
  id: ShirtBrand;
  name: string;
  brand: string;
  category: 'T-Shirt' | 'Hoodie' | 'Long Sleeve' | 'Vintage Tee';
  description: string;
  material: string;
  fit: string;
  basePrice: string;
  availableColors: GarmentColor[];
  printArea: {
    front: { x: number; y: number; width: number; height: number }; // percentage based
    back: { x: number; y: number; width: number; height: number };
  };
}

export type DesignElementType = 'svg' | 'text' | 'image';

export interface DesignElement {
  id: string;
  type: DesignElementType;
  x: number; // percentage of print area (0-100)
  y: number; // percentage of print area (0-100)
  width: number; // percentage of print area width
  height: number; // percentage of print area height
  rotation: number; // degrees (0-360)
  opacity: number; // 0 to 1
  zIndex: number;
  locked?: boolean;
  flippedX?: boolean;
  flippedY?: boolean;
  
  // For SVG / Clipart
  svgContent?: string;
  color?: string; // override tint or primary color
  secondaryColor?: string;
  
  // For Image (uploaded PNG/JPG)
  imageUrl?: string;

  // For Text
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string | number;
  textColor?: string;
  textAlign?: 'left' | 'center' | 'right';
  letterSpacing?: number;
  lineHeight?: number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textCurvature?: number; // -100 to +100 for arc
  strokeColor?: string;
  strokeWidth?: number;
  shadowColor?: string;
  shadowBlur?: number;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
}

export interface SavedDesign {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  shirtBrand: ShirtBrand;
  garmentColor: GarmentColor;
  view: GarmentView;
  frontElements: DesignElement[];
  backElements: DesignElement[];
  previewDataUrl?: string;
}

export interface ClipartItem {
  id: string;
  name: string;
  category: string;
  svg: string;
  tags: string[];
}
