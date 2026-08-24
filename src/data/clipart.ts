import { ClipartItem } from '../types';

export const CLIPART_CATEGORIES = [
  'All',
  'Badges & Emblems',
  'Outdoor & Nature',
  'Vintage & Retro',
  'Streetwear & Urban',
  'Minimalist & Line Art',
  'Music & Waves',
  'Icons & Symbols'
] as const;

export const CLIPART_LIBRARY: ClipartItem[] = [
  // --- Badges & Emblems ---
  {
    id: 'badge_adventure_club',
    name: 'Mountain Heritage Badge',
    category: 'Badges & Emblems',
    tags: ['mountain', 'badge', 'outdoor', 'adventure', 'retro'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="100" r="88" stroke-dasharray="8 6"/>
      <circle cx="100" cy="100" r="76"/>
      <path d="M45 135 L80 85 L105 115 L125 90 L160 135 Z" fill="currentColor" fill-opacity="0.15"/>
      <path d="M80 85 L95 105 L110 88"/>
      <path d="M125 90 L138 108 L150 95"/>
      <circle cx="100" cy="60" r="12" fill="currentColor"/>
      <path d="M40 145 H160"/>
      <path d="M55 156 H145"/>
    </svg>`
  },
  {
    id: 'badge_vintage_diamond',
    name: 'Geometric Crest Badge',
    category: 'Badges & Emblems',
    tags: ['diamond', 'crest', 'vintage', 'geometric'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="100,15 185,100 100,185 15,100" />
      <polygon points="100,28 172,100 100,172 28,100" stroke-dasharray="6 4"/>
      <line x1="15" y1="100" x2="185" y2="100"/>
      <line x1="100" y1="15" x2="100" y2="185"/>
      <circle cx="100" cy="100" r="28" fill="currentColor" fill-opacity="0.1"/>
      <polygon points="100,82 118,100 100,118 82,100" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'badge_star_shield',
    name: 'Champion Shield',
    category: 'Badges & Emblems',
    tags: ['shield', 'star', 'champion', 'security'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M100 20 C140 20 170 30 170 50 C170 120 100 175 100 180 C100 175 30 120 30 50 C30 30 60 20 100 20 Z" />
      <path d="M100 35 C130 35 155 43 155 58 C155 114 100 160 100 160 C100 160 45 114 45 58 C45 43 70 35 100 35 Z" fill="currentColor" fill-opacity="0.1"/>
      <polygon points="100,60 109,82 132,84 114,99 120,122 100,109 80,122 86,99 68,84 91,82" fill="currentColor"/>
    </svg>`
  },

  // --- Outdoor & Nature ---
  {
    id: 'nature_wild_pines',
    name: 'Pine Forest & Moon',
    category: 'Outdoor & Nature',
    tags: ['trees', 'pine', 'nature', 'forest', 'moon', 'camping'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="100" r="85"/>
      <path d="M130 45 A 35 35 0 0 0 165 80 A 38 38 0 1 1 130 45 Z" fill="currentColor"/>
      <path d="M100 50 L120 85 H108 L126 120 H112 L130 160 H70 L88 120 H74 L92 85 H80 Z" fill="currentColor" fill-opacity="0.25"/>
      <path d="M60 90 L75 118 H66 L80 145 H40 L54 118 H45 Z" fill="currentColor" fill-opacity="0.25"/>
      <path d="M140 90 L155 118 H146 L160 145 H120 L134 118 H125 Z" fill="currentColor" fill-opacity="0.25"/>
      <path d="M20 160 Q 100 150 180 160"/>
    </svg>`
  },
  {
    id: 'nature_sun_waves',
    name: 'Rising Sun & Ocean Wave',
    category: 'Outdoor & Nature',
    tags: ['sun', 'ocean', 'wave', 'surf', 'sea', 'japan'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="100" r="82"/>
      <circle cx="100" cy="85" r="32" fill="currentColor"/>
      <path d="M22 110 Q 60 80 95 110 T 178 110" stroke-width="6"/>
      <path d="M25 130 Q 65 105 100 130 T 175 130" stroke-width="6"/>
      <path d="M30 150 Q 70 128 105 150 T 170 150" stroke-width="5"/>
      <path d="M100 25 V 40 M60 38 L72 50 M140 38 L128 50 M35 75 L50 82 M165 75 L150 82"/>
    </svg>`
  },
  {
    id: 'nature_explore_compass',
    name: 'Wanderlust Compass',
    category: 'Outdoor & Nature',
    tags: ['compass', 'wanderlust', 'travel', 'direction', 'north'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="100" r="85"/>
      <circle cx="100" cy="100" r="75" stroke-dasharray="4 6"/>
      <polygon points="100,25 112,88 100,100" fill="currentColor"/>
      <polygon points="100,25 88,88 100,100" fill="none" stroke="currentColor"/>
      <polygon points="100,175 88,112 100,100" fill="currentColor"/>
      <polygon points="100,175 112,112 100,100" fill="none" stroke="currentColor"/>
      <polygon points="25,100 88,88 100,100" fill="currentColor"/>
      <polygon points="25,100 88,112 100,100" fill="none" stroke="currentColor"/>
      <polygon points="175,100 112,112 100,100" fill="currentColor"/>
      <polygon points="175,100 112,88 100,100" fill="none" stroke="currentColor"/>
      <circle cx="100" cy="100" r="8" fill="currentColor"/>
    </svg>`
  },

  // --- Vintage & Retro ---
  {
    id: 'retro_cassette',
    name: '80s Mixtape Cassette',
    category: 'Vintage & Retro',
    tags: ['cassette', 'tape', 'music', '80s', '90s', 'retro'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="25" y="45" width="150" height="110" rx="10"/>
      <rect x="40" y="60" width="120" height="55" rx="4" fill="currentColor" fill-opacity="0.1"/>
      <rect x="60" y="75" width="80" height="25" rx="4"/>
      <circle cx="75" cy="87.5" r="7" fill="currentColor"/>
      <circle cx="125" cy="87.5" r="7" fill="currentColor"/>
      <polygon points="45,155 60,128 140,128 155,155"/>
      <circle cx="70" cy="142" r="4" fill="currentColor"/>
      <circle cx="130" cy="142" r="4" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'retro_sunset_stripes',
    name: 'Retro 70s Horizon Sunset',
    category: 'Vintage & Retro',
    tags: ['sunset', '70s', 'stripes', 'california', 'vibes'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="90" r="60" fill="currentColor" fill-opacity="0.1"/>
      <path d="M40 90 H160" stroke-width="7"/>
      <path d="M43 105 H157" stroke-width="7"/>
      <path d="M48 120 H152" stroke-width="7"/>
      <path d="M56 135 H144" stroke-width="7"/>
      <path d="M68 150 H132" stroke-width="7"/>
      <path d="M85 165 H115" stroke-width="7"/>
      <circle cx="100" cy="65" r="22" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'retro_smiley_flower',
    name: 'Groovy Smiley Daisy',
    category: 'Vintage & Retro',
    tags: ['smiley', 'flower', 'daisy', 'peace', 'groovy', 'hippie'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="40" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="145" cy="58" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="160" cy="100" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="145" cy="142" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="100" cy="160" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="55" cy="142" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="40" cy="100" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="55" cy="58" r="22" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="100" cy="100" r="40" fill="currentColor"/>
      <circle cx="85" cy="92" r="5" fill="#fff" stroke="#fff" stroke-width="2"/>
      <circle cx="115" cy="92" r="5" fill="#fff" stroke="#fff" stroke-width="2"/>
      <path d="M82 110 Q 100 128 118 110" stroke="#fff" stroke-width="5"/>
    </svg>`
  },

  // --- Streetwear & Urban ---
  {
    id: 'urban_cyber_skull',
    name: 'Cyberpunk Aesthetic Skull',
    category: 'Streetwear & Urban',
    tags: ['skull', 'urban', 'streetwear', 'goth', 'cyber'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M50 85 C50 45 72 30 100 30 C128 30 150 45 150 85 C150 115 142 128 135 135 L135 155 C135 160 130 165 125 165 L75 165 C70 165 65 160 65 155 L65 135 C58 128 50 115 50 85 Z" fill="currentColor" fill-opacity="0.1"/>
      <ellipse cx="78" cy="95" rx="14" ry="18" fill="currentColor"/>
      <ellipse cx="122" cy="95" rx="14" ry="18" fill="currentColor"/>
      <polygon points="100,112 92,128 108,128" fill="currentColor"/>
      <line x1="80" y1="145" x2="80" y2="160"/>
      <line x1="93" y1="145" x2="93" y2="160"/>
      <line x1="107" y1="145" x2="107" y2="160"/>
      <line x1="120" y1="145" x2="120" y2="160"/>
      <line x1="72" y1="152" x2="128" y2="152"/>
    </svg>`
  },
  {
    id: 'urban_bolt_flame',
    name: 'High Voltage Lightning',
    category: 'Streetwear & Urban',
    tags: ['lightning', 'bolt', 'electric', 'power', 'energy'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="115,20 45,110 98,110 85,180 155,90 102,90" fill="currentColor" fill-opacity="0.2"/>
      <circle cx="100" cy="100" r="82" stroke-dasharray="10 8"/>
    </svg>`
  },
  {
    id: 'urban_barbed_heart',
    name: 'Barbed Wire Sacred Heart',
    category: 'Streetwear & Urban',
    tags: ['heart', 'barbed', 'wire', 'emo', 'grunge', 'tattoo'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M100 50 C80 20 40 30 40 70 C40 120 100 160 100 160 C100 160 160 120 160 70 C160 30 120 20 100 50 Z" fill="currentColor" fill-opacity="0.15"/>
      <circle cx="100" cy="100" r="75" stroke-dasharray="14 10"/>
      <path d="M30 100 L45 92 L40 108 L55 100"/>
      <path d="M145 100 L160 92 L155 108 L170 100"/>
      <path d="M92 30 L100 45 L108 40 L100 55"/>
      <path d="M92 165 L100 150 L108 155 L100 140"/>
    </svg>`
  },

  // --- Minimalist & Line Art ---
  {
    id: 'minimal_monstera_leaf',
    name: 'Botanical Monstera Leaf',
    category: 'Minimalist & Line Art',
    tags: ['leaf', 'plant', 'botanical', 'monstera', 'boho', 'greenery'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M100 180 C100 180 98 100 100 30" stroke-width="6"/>
      <path d="M100 40 C140 45 160 75 160 115 C160 135 150 155 135 165 C120 145 130 130 110 125 C130 115 135 95 115 90 C130 80 125 65 100 65" fill="currentColor" fill-opacity="0.12"/>
      <path d="M100 40 C60 45 40 75 40 115 C40 135 50 155 65 165 C80 145 70 130 90 125 C70 115 65 95 85 90 C70 80 75 65 100 65" fill="currentColor" fill-opacity="0.12"/>
    </svg>`
  },
  {
    id: 'minimal_abstract_face',
    name: 'Continuous Line Face',
    category: 'Minimalist & Line Art',
    tags: ['face', 'lineart', 'aesthetic', 'modern', 'portrait', 'abstract'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M70 50 C80 40 120 40 130 55 C140 70 135 95 135 110 C135 140 115 165 90 165 C70 165 58 145 58 125 C58 90 85 85 100 85 C115 85 115 105 100 105 C85 105 85 125 105 125 C120 125 125 115 125 115"/>
      <circle cx="108" cy="72" r="4" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'minimal_celestial_tarot',
    name: 'Celestial Moon & Eyes',
    category: 'Minimalist & Line Art',
    tags: ['tarot', 'moon', 'stars', 'eyes', 'spiritual', 'mystic'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="40" y="25" width="120" height="150" rx="8"/>
      <path d="M70 100 C70 70 90 55 115 55 C95 65 90 90 105 110 C115 125 125 125 130 140 C110 145 70 135 70 100 Z" fill="currentColor" fill-opacity="0.2"/>
      <circle cx="65" cy="50" r="3" fill="currentColor"/>
      <circle cx="135" cy="45" r="3" fill="currentColor"/>
      <circle cx="135" cy="155" r="3" fill="currentColor"/>
      <path d="M80 150 Q 100 135 120 150 Q 100 165 80 150 Z"/>
      <circle cx="100" cy="150" r="4" fill="currentColor"/>
    </svg>`
  },

  // --- Music & Waves ---
  {
    id: 'music_soundwave',
    name: 'Acoustic Sound Frequency',
    category: 'Music & Waves',
    tags: ['soundwave', 'audio', 'music', 'frequency', 'beats', 'dj'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round">
      <line x1="20" y1="90" x2="20" y2="110"/>
      <line x1="33" y1="75" x2="33" y2="125"/>
      <line x1="46" y1="60" x2="46" y2="140"/>
      <line x1="59" y1="80" x2="59" y2="120"/>
      <line x1="72" y1="45" x2="72" y2="155"/>
      <line x1="85" y1="30" x2="85" y2="170"/>
      <line x1="98" y1="20" x2="98" y2="180"/>
      <line x1="111" y1="30" x2="111" y2="170"/>
      <line x1="124" y1="50" x2="124" y2="150"/>
      <line x1="137" y1="75" x2="137" y2="125"/>
      <line x1="150" y1="55" x2="150" y2="145"/>
      <line x1="163" y1="70" x2="163" y2="130"/>
      <line x1="176" y1="90" x2="176" y2="110"/>
    </svg>`
  },
  {
    id: 'music_headphones_vinyl',
    name: 'Vinyl DJ Headphones',
    category: 'Music & Waves',
    tags: ['vinyl', 'dj', 'headphones', 'record', 'audio'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="115" r="60"/>
      <circle cx="100" cy="115" r="45" stroke-dasharray="6 6"/>
      <circle cx="100" cy="115" r="20" fill="currentColor"/>
      <circle cx="100" cy="115" r="5" fill="#fff"/>
      <path d="M50 115 C50 65 70 35 100 35 C130 35 150 65 150 115" stroke-width="7"/>
      <rect x="38" y="100" width="16" height="35" rx="8" fill="currentColor"/>
      <rect x="146" y="100" width="16" height="35" rx="8" fill="currentColor"/>
    </svg>`
  },

  // --- Icons & Symbols ---
  {
    id: 'symbol_coffee_cup',
    name: 'Artisan Coffee Cup',
    category: 'Icons & Symbols',
    tags: ['coffee', 'cup', 'cafe', 'morning', 'espresso', 'steam'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M45 80 L52 145 C54 158 68 168 82 168 H118 C132 168 146 158 148 145 L155 80 Z" fill="currentColor" fill-opacity="0.15"/>
      <path d="M150 95 H165 C176 95 182 105 180 118 C178 130 168 136 148 136"/>
      <path d="M75 55 Q 70 40 75 25"/>
      <path d="M100 55 Q 95 40 100 25"/>
      <path d="M125 55 Q 120 40 125 25"/>
      <line x1="30" y1="178" x2="170" y2="178" stroke-width="6"/>
    </svg>`
  },
  {
    id: 'symbol_eagle_crest',
    name: 'Majestic Eagle Silhouette',
    category: 'Icons & Symbols',
    tags: ['eagle', 'bird', 'freedom', 'america', 'wings', 'flight'],
    svg: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M100 45 C105 45 110 50 112 58 C115 58 122 55 125 60 C120 68 115 72 110 75 C125 78 165 75 185 105 C160 102 145 108 135 125 C150 130 170 145 165 160 C145 150 130 148 118 162 C108 175 100 180 100 180 C100 180 92 175 82 162 C70 148 55 150 35 160 C30 145 50 130 65 125 C55 108 40 102 15 105 C35 75 75 78 90 75 C85 72 80 68 75 60 C78 55 85 58 88 58 C90 50 95 45 100 45 Z" fill="currentColor" fill-opacity="0.25"/>
    </svg>`
  }
];
