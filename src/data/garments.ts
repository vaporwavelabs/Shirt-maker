import { GarmentSpec } from '../types';

export const GARMENT_SPECS: GarmentSpec[] = [
  {
    id: 'bella_canvas_3001',
    name: '3001 Unisex Jersey Short Sleeve',
    brand: 'Bella + Canvas',
    category: 'T-Shirt',
    description: 'Retail fit, ultra-soft 100% Airlume combed cotton. The gold standard for modern print on demand.',
    material: '100% Airlume Combed Ring-Spun Cotton, 4.2 oz',
    fit: 'Modern Slim / Retail Fit',
    basePrice: '$18.50',
    availableColors: [
      { id: 'white', name: 'Solid White', hex: '#FDFDFD', isDark: false },
      { id: 'black', name: 'Solid Black', hex: '#1C1B1B', isDark: true },
      { id: 'asphalt', name: 'Asphalt Dark Grey', hex: '#3B3D40', isDark: true },
      { id: 'heather_dust', name: 'Heather Dust', hex: '#DED3C4', isDark: false },
      { id: 'heather_sage', name: 'Heather Sage', hex: '#9CA695', isDark: false },
      { id: 'forest', name: 'Forest Green', hex: '#1F342B', isDark: true },
      { id: 'military_green', name: 'Military Green', hex: '#4B5320', isDark: true },
      { id: 'true_royal', name: 'True Royal Blue', hex: '#174A96', isDark: true },
      { id: 'navy', name: 'Dark Navy', hex: '#151F30', isDark: true },
      { id: 'maroon', name: 'Maroon', hex: '#4A1521', isDark: true },
      { id: 'mustard', name: 'Heather Mustard', hex: '#D99B26', isDark: false },
      { id: 'dusty_peach', name: 'Dusty Peach', hex: '#E8A598', isDark: false },
      { id: 'terracotta', name: 'Terracotta', hex: '#C25D42', isDark: true },
      { id: 'athletic_heather', name: 'Athletic Heather', hex: '#CECECF', isDark: false },
      { id: 'baby_blue', name: 'Baby Blue', hex: '#A7C7E7', isDark: false },
      { id: 'lavender', name: 'Heather Prism Lilac', hex: '#BDB0D0', isDark: false }
    ],
    printArea: {
      front: { x: 30, y: 24, width: 40, height: 50 },
      back: { x: 30, y: 22, width: 40, height: 52 }
    }
  },
  {
    id: 'gildan_5000',
    name: '5000 Heavy Cotton Tee',
    brand: 'Gildan',
    category: 'T-Shirt',
    description: 'Classic boxy heavyweight workhorse shirt. Durable, seamless double-needle 7/8" collar.',
    material: '100% Preshrunk Heavy Cotton, 5.3 oz',
    fit: 'Classic Boxy Relaxed Fit',
    basePrice: '$14.00',
    availableColors: [
      { id: 'white', name: 'White', hex: '#F9F9FA', isDark: false },
      { id: 'black', name: 'Black', hex: '#161616', isDark: true },
      { id: 'sport_grey', name: 'Sport Grey', hex: '#C7C9CD', isDark: false },
      { id: 'charcoal', name: 'Charcoal', hex: '#3E4146', isDark: true },
      { id: 'navy', name: 'Navy', hex: '#1B263B', isDark: true },
      { id: 'royal', name: 'Royal', hex: '#1D4ED8', isDark: true },
      { id: 'irish_green', name: 'Irish Green', hex: '#15803D', isDark: true },
      { id: 'sand', name: 'Sand', hex: '#D7C7B0', isDark: false },
      { id: 'red', name: 'Red', hex: '#DC2626', isDark: true },
      { id: 'orange', name: 'Safety Orange', hex: '#EA580C', isDark: false },
      { id: 'gold', name: 'Daisy Yellow', hex: '#FBBF24', isDark: false },
      { id: 'purple', name: 'Purple', hex: '#6D28D9', isDark: true }
    ],
    printArea: {
      front: { x: 29, y: 25, width: 42, height: 50 },
      back: { x: 29, y: 23, width: 42, height: 52 }
    }
  },
  {
    id: 'comfort_colors_1717',
    name: '1717 Garment-Dyed Heavyweight Tee',
    brand: 'Comfort Colors',
    category: 'Vintage Tee',
    description: 'Ultra-trendy vintage washed heavyweight tee with soft-washed garment-dyed fabric.',
    material: '100% Ring Spun Cotton, 6.1 oz',
    fit: 'Relaxed Vintage Streetwear Fit',
    basePrice: '$24.00',
    availableColors: [
      { id: 'pepper', name: 'Pepper (Washed Black)', hex: '#3A3837', isDark: true },
      { id: 'chalky_mint', name: 'Chalky Mint', hex: '#A3C1AD', isDark: false },
      { id: 'bay', name: 'Bay Green', hex: '#778877', isDark: true },
      { id: 'crimson', name: 'Crimson', hex: '#7E2A3A', isDark: true },
      { id: 'chambray', name: 'Chambray Blue', hex: '#879BAF', isDark: false },
      { id: 'ivory', name: 'Ivory', hex: '#F3EFE6', isDark: false },
      { id: 'khaki', name: 'Khaki', hex: '#C2B69D', isDark: false },
      { id: 'blue_jean', name: 'Blue Jean', hex: '#4A6B82', isDark: true },
      { id: 'terracotta', name: 'Clay / Terracotta', hex: '#B85D43', isDark: true },
      { id: 'mustard', name: 'Mustard', hex: '#D29B38', isDark: false }
    ],
    printArea: {
      front: { x: 29, y: 24, width: 42, height: 51 },
      back: { x: 29, y: 22, width: 42, height: 53 }
    }
  },
  {
    id: 'gildan_18500_hoodie',
    name: '18500 Heavy Blend Hooded Sweatshirt',
    brand: 'Gildan',
    category: 'Hoodie',
    description: 'Plush fleece pullover with double-lined hood, matching drawcord, and pouch pocket.',
    material: '50% Cotton / 50% Polyester Fleece, 8.0 oz',
    fit: 'Cozy Oversized Fleece Fit',
    basePrice: '$32.00',
    availableColors: [
      { id: 'black', name: 'Black', hex: '#191919', isDark: true },
      { id: 'white', name: 'White', hex: '#F7F7F8', isDark: false },
      { id: 'sport_grey', name: 'Sport Grey', hex: '#C2C4C8', isDark: false },
      { id: 'dark_heather', name: 'Dark Heather', hex: '#424549', isDark: true },
      { id: 'navy', name: 'Navy', hex: '#172236', isDark: true },
      { id: 'maroon', name: 'Maroon', hex: '#481923', isDark: true },
      { id: 'forest', name: 'Forest Green', hex: '#1E3529', isDark: true },
      { id: 'sand', name: 'Sand', hex: '#D5C4AC', isDark: false },
      { id: 'light_pink', name: 'Light Pink', hex: '#F5C6CB', isDark: false }
    ],
    printArea: {
      front: { x: 31, y: 30, width: 38, height: 36 }, // Hoodies have pouch pocket at bottom
      back: { x: 30, y: 25, width: 40, height: 50 }
    }
  },
  {
    id: 'bella_canvas_3501_long',
    name: '3501 Unisex Long Sleeve Tee',
    brand: 'Bella + Canvas',
    category: 'Long Sleeve',
    description: 'Long sleeve crew tee with 2" ribbed cuffs and side-seamed retail construction.',
    material: '100% Airlume Combed Cotton, 4.2 oz',
    fit: 'Retail Fitted Long Sleeve',
    basePrice: '$22.00',
    availableColors: [
      { id: 'white', name: 'White', hex: '#FCFCFC', isDark: false },
      { id: 'black', name: 'Black', hex: '#1D1D1D', isDark: true },
      { id: 'asphalt', name: 'Asphalt', hex: '#373A3E', isDark: true },
      { id: 'athletic_heather', name: 'Athletic Heather', hex: '#CBCBCC', isDark: false },
      { id: 'navy', name: 'Navy', hex: '#182030', isDark: true },
      { id: 'deep_teal', name: 'Deep Teal', hex: '#164E63', isDark: true },
      { id: 'maroon', name: 'Maroon', hex: '#4D1623', isDark: true }
    ],
    printArea: {
      front: { x: 30, y: 24, width: 40, height: 50 },
      back: { x: 30, y: 22, width: 40, height: 52 }
    }
  },
  {
    id: 'next_level_6210',
    name: '6210 Premium CVC Crew',
    brand: 'Next Level',
    category: 'T-Shirt',
    description: 'Top-tier blended fabric providing soft drape, breathability, and durability.',
    material: '60% Combed Cotton / 40% Polyester Jersey, 4.3 oz',
    fit: 'Athletic Fitted',
    basePrice: '$19.00',
    availableColors: [
      { id: 'vintage_black', name: 'Vintage Black', hex: '#262627', isDark: true },
      { id: 'white', name: 'White', hex: '#FBFBFB', isDark: false },
      { id: 'heather_grey', name: 'Heather Grey', hex: '#BFBFBF', isDark: false },
      { id: 'midnight_navy', name: 'Midnight Navy', hex: '#1A2338', isDark: true },
      { id: 'cardinal', name: 'Cardinal', hex: '#8B1E2B', isDark: true },
      { id: 'military_green', name: 'Military Green', hex: '#444C38', isDark: true },
      { id: 'tahiti_blue', name: 'Tahiti Blue', hex: '#1E6B8D', isDark: true }
    ],
    printArea: {
      front: { x: 30, y: 24, width: 40, height: 50 },
      back: { x: 30, y: 22, width: 40, height: 52 }
    }
  }
];
