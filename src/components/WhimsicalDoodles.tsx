import React from 'react';

interface DoodleProps {
  className?: string;
  size?: number;
}

/**
 * Vintage Ribbon Bow Sticker
 */
export const RibbonBowSticker: React.FC<DoodleProps & { color?: string }> = ({
  className = '',
  size = 28,
  color = '#E36888',
}) => (
  <svg
    width={size}
    height={size * 0.8}
    viewBox="0 0 40 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-xs ${className}`}
  >
    {/* Ribbon loops */}
    <path
      d="M18 14C12 7 5 9 4 14C3 19 9 21 17 16"
      fill={color}
      fillOpacity="0.88"
      stroke="#FAF6EE"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M22 14C28 7 35 9 36 14C37 19 31 21 23 16"
      fill={color}
      fillOpacity="0.88"
      stroke="#FAF6EE"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Tails */}
    <path
      d="M16 16C13 22 10 27 7 30C10 28 14 26 18 20"
      fill={color}
      fillOpacity="0.8"
      stroke="#FAF6EE"
      strokeWidth="1"
    />
    <path
      d="M24 16C27 22 30 27 33 30C30 28 26 26 22 20"
      fill={color}
      fillOpacity="0.8"
      stroke="#FAF6EE"
      strokeWidth="1"
    />
    {/* Center Knot */}
    <ellipse
      cx="20"
      cy="15"
      rx="3.5"
      ry="3"
      fill="#F2D88F"
      stroke="#FAF6EE"
      strokeWidth="1.2"
    />
  </svg>
);

/**
 * Hand-drawn 4-Point Celestial Sparkle
 */
export const SparkleDoodle: React.FC<DoodleProps & { color?: string }> = ({
  className = '',
  size = 18,
  color = '#F2D88F',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    <path
      d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z"
      fill={color}
      stroke="#FAF6EE"
      strokeWidth="0.8"
    />
    <circle cx="12" cy="12" r="1.5" fill="#FAF6EE" />
  </svg>
);

/**
 * Glossy Double Cherries Sticker
 */
export const CherriesSticker: React.FC<DoodleProps> = ({
  className = '',
  size = 24,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-xs ${className}`}
  >
    {/* Stems */}
    <path
      d="M17 5C15 12 10 18 8 20"
      stroke="#B4B534"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M17 5C19 12 23 18 24 20"
      stroke="#B4B534"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Small leaf */}
    <path
      d="M17 5C19 3 24 4 23 7C20 7 18 6 17 5Z"
      fill="#B4B534"
      stroke="#FAF6EE"
      strokeWidth="0.7"
    />
    {/* Cherries */}
    <circle cx="9" cy="22" r="6" fill="#E36888" stroke="#FAF6EE" strokeWidth="1" />
    <circle cx="23" cy="22" r="6" fill="#E36888" stroke="#FAF6EE" strokeWidth="1" />
    {/* Highlights */}
    <ellipse cx="7.5" cy="20" rx="1.5" ry="2" fill="#FAF6EE" fillOpacity="0.8" />
    <ellipse cx="21.5" cy="20" rx="1.5" ry="2" fill="#FAF6EE" fillOpacity="0.8" />
  </svg>
);

/**
 * Whimsical Illustrated Strawberry Sticker
 */
export const StrawberrySticker: React.FC<DoodleProps> = ({
  className = '',
  size = 24,
}) => (
  <svg
    width={size}
    height={size * 1.1}
    viewBox="0 0 28 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-xs ${className}`}
  >
    {/* Strawberry body */}
    <path
      d="M14 29C10 27 4 19 4 13C4 8 8 6 14 6C20 6 24 8 24 13C24 19 18 27 14 29Z"
      fill="#E36888"
      stroke="#FAF6EE"
      strokeWidth="1.2"
    />
    {/* Leaves */}
    <path
      d="M14 7C12 3 7 4 8 7M14 7C16 3 21 4 20 7M14 7V3"
      stroke="#B4B534"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Seeds */}
    <circle cx="10" cy="12" r="0.8" fill="#F2D88F" />
    <circle cx="18" cy="12" r="0.8" fill="#F2D88F" />
    <circle cx="14" cy="16" r="0.8" fill="#F2D88F" />
    <circle cx="9" cy="19" r="0.8" fill="#F2D88F" />
    <circle cx="19" cy="19" r="0.8" fill="#F2D88F" />
    <circle cx="14" cy="23" r="0.8" fill="#F2D88F" />
  </svg>
);

/**
 * Dreamy Vintage Fawn / Little Deer Badge
 */
export const VintageFawnBadge: React.FC<DoodleProps> = ({
  className = '',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-xs ${className}`}
  >
    {/* Golden badge backdrop */}
    <circle cx="18" cy="18" r="16" fill="#FAF6EE" stroke="#F2D88F" strokeWidth="1.5" />
    {/* Fawn profile */}
    <path
      d="M13 23C13 19 15 15 19 12C21 10 24 10 26 12C27 13 26 16 23 17C23 19 24 21 24 23"
      stroke="#F08C21"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="21.5" cy="13.5" r="1.2" fill="#201D1A" />
    {/* Little ear */}
    <path d="M19 10C19 7 21 7 21 9" stroke="#F08C21" strokeWidth="1.5" strokeLinecap="round" />
    {/* Neck bow */}
    <circle cx="19" cy="17" r="1.5" fill="#E36888" />
  </svg>
);

/**
 * Vintage Storybook Kitten Badge
 */
export const VintageKittenBadge: React.FC<DoodleProps> = ({
  className = '',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-xs ${className}`}
  >
    <circle cx="18" cy="18" r="16" fill="#FAF6EE" stroke="#E36888" strokeWidth="1.5" />
    {/* Kitty head & ears */}
    <path
      d="M12 16L14 11L18 13L22 11L24 16C25 20 22 24 18 24C14 24 11 20 12 16Z"
      fill="#F2D88F"
      stroke="#F08C21"
      strokeWidth="1.2"
    />
    {/* Eyes */}
    <circle cx="15.5" cy="17.5" r="1.2" fill="#201D1A" />
    <circle cx="20.5" cy="17.5" r="1.2" fill="#201D1A" />
    {/* Rosy cheeks */}
    <circle cx="14" cy="19.5" r="1" fill="#E36888" fillOpacity="0.7" />
    <circle cx="22" cy="19.5" r="1" fill="#E36888" fillOpacity="0.7" />
    {/* Nose & mouth */}
    <path d="M18 19.5V21M17 21.5C17.5 22 18 22 18 22C18 22 18.5 22 19 21.5" stroke="#201D1A" strokeWidth="0.8" strokeLinecap="round" />
  </svg>
);

/**
 * Little Daisy Flower Sticker
 */
export const DaisyFlowerSticker: React.FC<DoodleProps & { color?: string }> = ({
  className = '',
  size = 24,
  color = '#FAF6EE',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-2xs ${className}`}
  >
    {/* 8 petals */}
    <circle cx="12" cy="5" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    <circle cx="12" cy="19" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    <circle cx="5" cy="12" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    <circle cx="19" cy="12" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    <circle cx="7" cy="7" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    <circle cx="17" cy="17" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    <circle cx="7" cy="17" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    <circle cx="17" cy="7" r="3" fill={color} stroke="#F2D88F" strokeWidth="0.8" />
    {/* Center core */}
    <circle cx="12" cy="12" r="3.2" fill="#F08C21" stroke="#FAF6EE" strokeWidth="0.8" />
  </svg>
);

/**
 * Hand-drawn playful arrow doodle
 */
export const HandDrawnArrowDoodle: React.FC<DoodleProps & { color?: string }> = ({
  className = '',
  size = 32,
  color = '#F2D88F',
}) => (
  <svg
    width={size}
    height={size * 0.5}
    viewBox="0 0 40 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    <path
      d="M3 10C12 7 24 8 35 11M35 11L28 5M35 11L29 16"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Storybook Vintage Bunny Badge
 */
export const VintageBunnyBadge: React.FC<DoodleProps> = ({
  className = '',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-xs ${className}`}
  >
    <circle cx="18" cy="18" r="16" fill="#FAF6EE" stroke="#E36888" strokeWidth="1.5" />
    {/* Bunny ears */}
    <path
      d="M14 16C13 10 14 5 16 5C17.5 5 17.5 9 17 15"
      fill="#FAF6EE"
      stroke="#E36888"
      strokeWidth="1.2"
    />
    <path
      d="M15 13C14.5 9 15 7 16 7C16.5 7 16.5 9 16 13"
      fill="#E36888"
      fillOpacity="0.4"
    />
    <path
      d="M22 16C23 10 22 5 20 5C18.5 5 18.5 9 19 15"
      fill="#FAF6EE"
      stroke="#E36888"
      strokeWidth="1.2"
    />
    <path
      d="M21 13C21.5 9 21 7 20 7C19.5 7 19.5 9 20 13"
      fill="#E36888"
      fillOpacity="0.4"
    />
    {/* Head */}
    <circle cx="18" cy="21" r="7" fill="#FAF6EE" stroke="#E36888" strokeWidth="1.2" />
    {/* Eyes */}
    <circle cx="15.5" cy="20" r="1" fill="#201D1A" />
    <circle cx="20.5" cy="20" r="1" fill="#201D1A" />
    {/* Cheeks */}
    <circle cx="14" cy="22" r="1" fill="#E36888" fillOpacity="0.6" />
    <circle cx="22" cy="22" r="1" fill="#E36888" fillOpacity="0.6" />
    {/* Nose */}
    <path d="M17.5 22L18 22.8L18.5 22H17.5Z" fill="#F08C21" />
  </svg>
);

/**
 * Whimsical Pastel Butterfly Sticker
 */
export const LittleButterflySticker: React.FC<DoodleProps & { color?: string; accentColor?: string }> = ({
  className = '',
  size = 24,
  color = '#6698CC',
  accentColor = '#F2D88F',
}) => (
  <svg
    width={size}
    height={size * 0.85}
    viewBox="0 0 32 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none filter drop-shadow-xs ${className}`}
  >
    {/* Left Top Wing */}
    <path
      d="M15 13C12 5 4 4 3 9C2 13 8 16 15 14"
      fill={color}
      fillOpacity="0.85"
      stroke="#FAF6EE"
      strokeWidth="1"
    />
    <circle cx="8" cy="9" r="1.5" fill={accentColor} />
    {/* Right Top Wing */}
    <path
      d="M17 13C20 5 28 4 29 9C30 13 24 16 17 14"
      fill={color}
      fillOpacity="0.85"
      stroke="#FAF6EE"
      strokeWidth="1"
    />
    <circle cx="24" cy="9" r="1.5" fill={accentColor} />
    {/* Left Bottom Wing */}
    <path
      d="M15 14C10 16 6 22 9 25C12 27 15 20 16 16"
      fill={accentColor}
      fillOpacity="0.85"
      stroke="#FAF6EE"
      strokeWidth="0.8"
    />
    {/* Right Bottom Wing */}
    <path
      d="M17 14C22 16 26 22 23 25C20 27 17 20 16 16"
      fill={accentColor}
      fillOpacity="0.85"
      stroke="#FAF6EE"
      strokeWidth="0.8"
    />
    {/* Body */}
    <ellipse cx="16" cy="14" rx="1.2" ry="5" fill="#201D1A" stroke="#FAF6EE" strokeWidth="0.6" />
    {/* Antennae */}
    <path d="M15.5 10C14 7 12 7 11 8M16.5 10C18 7 20 7 21 8" stroke="#FAF6EE" strokeWidth="0.8" strokeLinecap="round" />
  </svg>
);

/**
 * Delicate Pressed Botanical Sprig
 */
export const PressedBotanicalSprig: React.FC<DoodleProps & { color?: string }> = ({
  className = '',
  size = 28,
  color = '#B4B534',
}) => (
  <svg
    width={size * 0.7}
    height={size}
    viewBox="0 0 20 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    {/* Stem */}
    <path d="M10 30C10 20 11 12 10 2" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    {/* Leaves */}
    <path d="M10 24C6 22 5 18 8 18C10 18 10 22 10 24Z" fill={color} fillOpacity="0.8" />
    <path d="M10 18C14 16 15 12 12 12C10 12 10 16 10 18Z" fill={color} fillOpacity="0.8" />
    <path d="M10 12C6 10 5 6 8 6C10 6 10 10 10 12Z" fill={color} fillOpacity="0.8" />
    {/* Top blossom */}
    <circle cx="10" cy="3" r="2" fill="#E36888" stroke="#FAF6EE" strokeWidth="0.6" />
  </svg>
);

/**
 * Hand-drawn 5-Point Star Doodle
 */
export const HandDrawnStarDoodle: React.FC<DoodleProps & { color?: string }> = ({
  className = '',
  size = 18,
  color = '#F2D88F',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    <path
      d="M12 2L14.8 8.5L22 9.2L16.5 14L18.2 21L12 17.3L5.8 21L7.5 14L2 9.2L9.2 8.5L12 2Z"
      fill={color}
      stroke="#FAF6EE"
      strokeWidth="0.8"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Oracle Magic Wand / Sparkle Doodle
 */
export const OracleMagicWandDoodle: React.FC<DoodleProps> = ({
  className = '',
  size = 26,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    {/* Wand stick */}
    <path
      d="M7 25L19 13"
      stroke="#F2D88F"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M6 26L10 22"
      stroke="#F08C21"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Star head */}
    <path
      d="M21 5L22.5 9L27 10L23.5 13L24.5 17.5L20.5 15L16.5 17.5L17.5 13L14 10L18.5 9L21 5Z"
      fill="#F08C21"
      stroke="#FAF6EE"
      strokeWidth="0.8"
    />
    {/* Little sparkles around */}
    <circle cx="27" cy="6" r="1" fill="#F2D88F" />
    <circle cx="14" cy="5" r="1.2" fill="#E36888" />
    <circle cx="27" cy="19" r="0.8" fill="#B4B534" />
  </svg>
);

/**
 * Hand-drawn heart doodle
 */
export const HandDrawnHeartDoodle: React.FC<DoodleProps & { color?: string; fill?: boolean }> = ({
  className = '',
  size = 20,
  color = '#E36888',
  fill = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    <path
      d="M12 21C12 21 3 14 3 8.5C3 5.5 5.5 3 8.5 3C10.5 3 11.5 4 12 5C12.5 4 13.5 3 15.5 3C18.5 3 21 5.5 21 8.5C21 14 12 21 12 21Z"
      fill={fill ? color : 'none'}
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Vintage Washi Tape Strip
 */
export const VintageWashiTape: React.FC<{
  className?: string;
  color?: string;
  pattern?: 'stripes' | 'plain' | 'dots';
}> = ({
  className = '',
  color = '#F2D88F',
}) => (
  <div
    className={`h-4.5 w-16 sm:w-20 rounded-xs shadow-2xs backdrop-blur-2xs opacity-85 select-none pointer-events-none ${className}`}
    style={{
      backgroundColor: color,
      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(255,255,255,0.25) 3px, rgba(255,255,255,0.25) 6px)`,
      borderLeft: '1.5px dashed rgba(0,0,0,0.15)',
      borderRight: '1.5px dashed rgba(0,0,0,0.15)',
    }}
  />
);

/**
 * Vintage Cinema Ticket Stamp / Label
 */
export const VintageTicketStamp: React.FC<{ text?: string; className?: string }> = ({
  text = 'ADMIT ONE',
  className = '',
}) => (
  <div
    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-[#FAF6EE] text-[#201D1A] border border-[#F2D88F] font-mono text-[10px] tracking-widest uppercase shadow-xs select-none ${className}`}
  >
    <span className="text-[#F08C21]">✦</span>
    <span className="font-bold">{text}</span>
    <span className="text-[#F08C21]">✦</span>
  </div>
);
