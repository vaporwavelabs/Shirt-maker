export interface FontOption {
  id: string;
  name: string;
  family: string;
  category: 'Serif' | 'Sans' | 'Display' | 'Handwritten' | 'Vintage' | 'Athletic';
  googleFont?: string;
  sampleText?: string;
}

export const FONT_OPTIONS: FontOption[] = [
  {
    id: 'impact_sans',
    name: 'Bebas Neue (Athletic Bold)',
    family: "'Bebas Neue', 'Impact', sans-serif",
    category: 'Athletic',
    googleFont: 'Bebas+Neue'
  },
  {
    id: 'montserrat',
    name: 'Montserrat (Clean Sans)',
    family: "'Montserrat', sans-serif",
    category: 'Sans',
    googleFont: 'Montserrat:wght@400;700;900'
  },
  {
    id: 'playfair',
    name: 'Playfair Display (Luxury Serif)',
    family: "'Playfair Display', serif",
    category: 'Serif',
    googleFont: 'Playfair+Display:ital,wght@0,600;0,900;1,600'
  },
  {
    id: 'cinzel',
    name: 'Cinzel (Classical Roman)',
    family: "'Cinzel', serif",
    category: 'Vintage',
    googleFont: 'Cinzel:wght@700;900'
  },
  {
    id: 'permanent_marker',
    name: 'Permanent Marker (Street Art)',
    family: "'Permanent Marker', cursive",
    category: 'Display',
    googleFont: 'Permanent+Marker'
  },
  {
    id: 'lobster',
    name: 'Lobster (Retro Script)',
    family: "'Lobster', cursive",
    category: 'Vintage',
    googleFont: 'Lobster'
  },
  {
    id: 'righteous',
    name: 'Righteous (Retro Sci-Fi)',
    family: "'Righteous', cursive",
    category: 'Display',
    googleFont: 'Righteous'
  },
  {
    id: 'pacifico',
    name: 'Pacifico (Surf & Aloha Script)',
    family: "'Pacifico', cursive",
    category: 'Handwritten',
    googleFont: 'Pacifico'
  },
  {
    id: 'anton',
    name: 'Anton (Impact Heavy)',
    family: "'Anton', sans-serif",
    category: 'Athletic',
    googleFont: 'Anton'
  },
  {
    id: 'caveat',
    name: 'Caveat (Casual Hand)',
    family: "'Caveat', cursive",
    category: 'Handwritten',
    googleFont: 'Caveat:wght@700'
  },
  {
    id: 'space_grotesk',
    name: 'Space Grotesk (Tech Modern)',
    family: "'Space Grotesk', sans-serif",
    category: 'Sans',
    googleFont: 'Space+Grotesk:wght@600;700'
  },
  {
    id: 'unifraktur',
    name: 'UnifrakturMaguntia (Old English Gothic)',
    family: "'UnifrakturMaguntia', cursive",
    category: 'Vintage',
    googleFont: 'UnifrakturMaguntia'
  }
];

export function ensureGoogleFontLoaded(googleFontString: string) {
  const fontId = `google-font-${googleFontString}`;
  if (!document.getElementById(fontId)) {
    const link = document.createElement('link');
    link.id = fontId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${googleFontString}&display=swap`;
    document.head.appendChild(link);
  }
}
