import React from 'react';
import { ShirtBrand, GarmentView, GarmentColor } from '../types';

interface GarmentVectorProps {
  brand: ShirtBrand;
  view: GarmentView;
  color: GarmentColor;
  showTexture?: boolean;
  textureIntensity?: number; // 0 to 1
}

export const GarmentVector: React.FC<GarmentVectorProps> = ({
  brand,
  view,
  color,
  showTexture = true,
  textureIntensity = 0.35,
}) => {
  const isHoodie = brand === 'gildan_18500_hoodie';
  const isLongSleeve = brand === 'bella_canvas_3501_long';
  const isVintage = brand === 'comfort_colors_1717';
  const isGildan = brand === 'gildan_5000';
  const isDark = color.isDark;

  return (
    <svg
      viewBox="0 0 500 600"
      className="w-full h-full select-none pointer-events-none drop-shadow-xl"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Subtle fabric heather/cotton texture */}
        <filter id="fabricNoise" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.18 0"
            in="noise"
            result="coloredNoise"
          />
          <feBlend in="SourceGraphic" in2="coloredNoise" mode="multiply" />
        </filter>

        {/* Vintage wash filter for Comfort Colors */}
        <radialGradient id="vintageWashGrad" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.09" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
        </radialGradient>

        {/* Chest curvature depth shadow */}
        <radialGradient id="chestVolumeGrad" cx="50%" cy="38%" r="45%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={isDark ? "0.08" : "0.14"} />
          <stop offset="65%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity={isDark ? "0.22" : "0.12"} />
        </radialGradient>

        {/* Collar and armpit deep shadow */}
        <linearGradient id="foldShadowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.25" />
          <stop offset="15%" stopColor="#000000" stopOpacity="0.0" />
          <stop offset="85%" stopColor="#000000" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.25" />
        </linearGradient>

        {/* Bottom hem curve drop shadow */}
        <linearGradient id="hemShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="85%" stopColor="#000000" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* --- GARMENT SILHOUETTES BASED ON MODEL & VIEW --- */}
      {isHoodie ? (
        // HOODIE MODEL (Gildan 18500)
        <g id="hoodie-garment">
          {/* Base Hoodie Body */}
          <path
            d="M 170 80 
               C 150 78, 120 95, 80 145 
               L 45 285 
               C 40 300, 65 315, 82 305 
               L 115 210 
               L 115 500 
               C 115 520, 130 535, 150 535 
               L 350 535 
               C 370 535, 385 520, 385 500 
               L 385 210 
               L 418 305 
               C 435 315, 460 300, 455 285 
               L 420 145 
               C 380 95, 350 78, 330 80
               Z"
            fill={color.hex}
            filter={showTexture ? "url(#fabricNoise)" : undefined}
          />

          {/* Hoodie Kangaroo Pocket (Front View only) */}
          {view === 'front' && (
            <path
              d="M 155 380 
                 L 345 380 
                 L 365 485 
                 L 135 485 
                 Z"
              fill={color.hex}
              stroke="#000000"
              strokeOpacity="0.18"
              strokeWidth="2.5"
            />
          )}

          {/* Kangaroo Pocket Slits */}
          {view === 'front' && (
            <>
              <path d="M 155 380 L 135 485" stroke="#000000" strokeOpacity="0.25" strokeWidth="3" fill="none" />
              <path d="M 345 380 L 365 485" stroke="#000000" strokeOpacity="0.25" strokeWidth="3" fill="none" />
              <path d="M 160 385 L 340 385" stroke="#000000" strokeOpacity="0.15" strokeWidth="2" fill="none" />
            </>
          )}

          {/* Hood Structure */}
          {view === 'front' ? (
            <g id="hood-front">
              {/* Hood overlapping layers around neck */}
              <path
                d="M 170 80 
                   C 190 60, 220 50, 250 50 
                   C 280 50, 310 60, 330 80 
                   C 310 135, 280 150, 250 150 
                   C 220 150, 190 135, 170 80 Z"
                fill={color.hex}
                stroke="#000000"
                strokeOpacity="0.2"
                strokeWidth="2"
              />
              {/* Hood inner opening */}
              <path
                d="M 215 80 C 235 70, 265 70, 285 80 C 275 125, 225 125, 215 80 Z"
                fill="#000000"
                fillOpacity="0.25"
              />
              {/* Drawstrings */}
              <path d="M 230 130 Q 228 190, 222 230" stroke="#f0f0f0" strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="222" cy="232" r="3" fill="#888" />
              <path d="M 270 130 Q 272 195, 278 235" stroke="#f0f0f0" strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="278" cy="237" r="3" fill="#888" />
            </g>
          ) : (
            // Hood Back View
            <path
              d="M 165 75 
                 C 190 35, 310 35, 335 75 
                 C 345 130, 310 170, 250 175 
                 C 190 170, 155 130, 165 75 Z"
              fill={color.hex}
              stroke="#000000"
              strokeOpacity="0.2"
              strokeWidth="2.5"
            />
          )}

          {/* Waistband Ribbing */}
          <path
            d="M 115 495 L 385 495 L 385 535 L 115 535 Z"
            fill={color.hex}
            stroke="#000000"
            strokeOpacity="0.2"
            strokeWidth="2"
          />
          {/* Cuff Ribbings */}
          <path d="M 45 285 L 82 305 L 75 320 L 38 300 Z" fill={color.hex} stroke="#000000" strokeOpacity="0.2" strokeWidth="1.5" />
          <path d="M 455 285 L 418 305 L 425 320 L 462 300 Z" fill={color.hex} stroke="#000000" strokeOpacity="0.2" strokeWidth="1.5" />
        </g>
      ) : isLongSleeve ? (
        // LONG SLEEVE MODEL (Bella+Canvas 3501)
        <g id="long-sleeve-garment">
          <path
            d="M 175 75 
               C 150 78, 125 90, 80 135 
               L 25 380 
               C 20 395, 45 405, 58 395 
               L 115 210 
               L 118 520 
               C 118 535, 130 545, 145 545 
               L 355 545 
               C 370 545, 382 535, 382 520 
               L 385 210 
               L 442 395 
               C 455 405, 480 395, 475 380 
               L 420 135 
               C 375 90, 350 78, 325 75 
               Z"
            fill={color.hex}
            filter={showTexture ? "url(#fabricNoise)" : undefined}
          />
          {/* Long Sleeve Ribbed Cuffs */}
          <path d="M 25 380 L 58 395 L 53 415 L 20 400 Z" fill={color.hex} stroke="#000000" strokeOpacity="0.25" strokeWidth="2" />
          <path d="M 475 380 L 442 395 L 447 415 L 480 400 Z" fill={color.hex} stroke="#000000" strokeOpacity="0.25" strokeWidth="2" />
        </g>
      ) : (
        // STANDARD & VINTAGE SHORT SLEEVE TEE (Bella+Canvas 3001, Gildan 5000, Comfort Colors 1717, Next Level)
        <g id="tshirt-garment">
          <path
            d={
              isGildan
                ? // Boxier, wider shoulders for Gildan 5000
                  `M 170 70 
                   C 145 72, 115 88, 75 130 
                   L 45 235 
                   C 40 250, 68 262, 85 248 
                   L 112 188 
                   L 112 530 
                   C 112 542, 125 550, 140 550 
                   L 360 550 
                   C 375 550, 388 542, 388 530 
                   L 388 188 
                   L 415 248 
                   C 432 262, 460 250, 455 235 
                   L 425 130 
                   C 385 88, 355 72, 330 70 
                   Z`
                : isVintage
                ? // Comfort Colors relaxed fit with natural drape
                  `M 172 73 
                   C 146 76, 118 90, 78 132 
                   L 50 238 
                   C 44 252, 70 262, 86 248 
                   L 114 186 
                   L 115 528 
                   C 115 540, 126 548, 140 548 
                   L 360 548 
                   C 374 548, 385 540, 385 528 
                   L 386 186 
                   L 414 248 
                   C 430 262, 456 252, 450 238 
                   L 422 132 
                   C 382 90, 354 76, 328 73 
                   Z`
                : // Modern retail slim fit (Bella+Canvas 3001 & Next Level)
                  `M 175 75 
                   C 152 78, 126 92, 86 132 
                   L 60 232 
                   C 54 246, 78 256, 92 242 
                   L 118 186 
                   L 120 528 
                   C 120 540, 130 546, 145 546 
                   L 355 546 
                   C 370 546, 380 540, 380 528 
                   L 382 186 
                   L 408 242 
                   C 422 256, 446 246, 440 232 
                   L 414 132 
                   C 374 92, 348 78, 325 75 
                   Z`
            }
            fill={color.hex}
            filter={showTexture ? "url(#fabricNoise)" : undefined}
          />
        </g>
      )}

      {/* --- COLLAR AND SEAMS (NON-HOODIE) --- */}
      {!isHoodie && (
        <g id="collar-and-stitching">
          {view === 'front' ? (
            <>
              {/* Front Neck Opening */}
              <path
                d="M 175 75 C 200 135, 300 135, 325 75 C 295 110, 205 110, 175 75 Z"
                fill={color.hex}
                stroke="#000000"
                strokeOpacity="0.28"
                strokeWidth={isGildan ? "4" : "2.5"}
              />
              {/* Collar Inner Shadow */}
              <path
                d="M 185 82 C 215 120, 285 120, 315 82 C 290 92, 210 92, 185 82 Z"
                fill="#000000"
                fillOpacity="0.2"
              />
              {/* Inner Back Neck Visible Crescent */}
              <path
                d="M 188 83 C 215 65, 285 65, 312 83 C 285 75, 215 75, 188 83 Z"
                fill="#000000"
                fillOpacity="0.3"
              />
              {/* Inner Size Tag / Brand Stamp */}
              <rect x="238" y="70" width="24" height="12" rx="2" fill="#ffffff" fillOpacity="0.25" />
            </>
          ) : (
            // Back Neck High Collar
            <path
              d="M 175 75 C 210 90, 290 90, 325 75 C 290 82, 210 82, 175 75 Z"
              fill={color.hex}
              stroke="#000000"
              strokeOpacity="0.3"
              strokeWidth="3"
            />
          )}

          {/* Sleeve Seams */}
          <path d="M 118 186 C 105 150, 95 120, 86 132" stroke="#000000" strokeOpacity="0.15" strokeWidth="2" fill="none" />
          <path d="M 382 186 C 395 150, 405 120, 414 132" stroke="#000000" strokeOpacity="0.15" strokeWidth="2" fill="none" />
          
          {/* Bottom Hem Stitching */}
          <path d="M 124 532 L 376 532" stroke="#000000" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
        </g>
      )}

      {/* --- REALISTIC FABRIC LIGHTING & WRINKLES OVERLAY --- */}
      <g id="lighting-shading" opacity={textureIntensity + 0.35}>
        {/* Overall Chest Curvature Volume */}
        <ellipse cx="250" cy="270" rx="140" ry="180" fill="url(#chestVolumeGrad)" />
        
        {/* Subtle Torso Side Shading */}
        <rect x="110" y="150" width="280" height="380" fill="url(#foldShadowGrad)" mask="url(#garmentMask)" />

        {/* Vintage Wash Layer if Comfort Colors */}
        {isVintage && (
          <ellipse cx="250" cy="280" rx="160" ry="200" fill="url(#vintageWashGrad)" />
        )}

        {/* Realistic Natural Creases */}
        {/* Armpit Creases Left */}
        <path d="M 120 200 Q 135 225, 150 220" stroke="#000000" strokeOpacity="0.14" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 122 230 Q 140 250, 160 242" stroke="#000000" strokeOpacity="0.1" strokeWidth="2" strokeLinecap="round" fill="none" />
        
        {/* Armpit Creases Right */}
        <path d="M 380 200 Q 365 225, 350 220" stroke="#000000" strokeOpacity="0.14" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 378 230 Q 360 250, 340 242" stroke="#000000" strokeOpacity="0.1" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Waist Drape Shadows */}
        <path d="M 130 460 Q 180 475, 230 465" stroke="#000000" strokeOpacity="0.08" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 270 468 Q 320 478, 370 462" stroke="#000000" strokeOpacity="0.08" strokeWidth="4" strokeLinecap="round" fill="none" />

        {/* Shoulder Highlights */}
        <path d="M 180 88 Q 230 84, 280 88" stroke="#ffffff" strokeOpacity={isDark ? "0.12" : "0.35"} strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
};
