import React from 'react';
import { SparkleDoodle, RibbonBowSticker, DaisyFlowerSticker, VintageWashiTape } from '../WhimsicalDoodles';
import { Quote } from 'lucide-react';

interface CuratorNoteCardProps {
  heading?: string;
  note?: string;
  subtext?: string;
  signature?: string;
  className?: string;
  sticker?: 'ribbon' | 'flower' | 'sparkle';
  tapeColor?: string;
}

export const CuratorNoteCard: React.FC<CuratorNoteCardProps> = ({
  heading = "Curator's Personal Archive Note",
  note = 'A collection of films she loves, films she wants to see, and films that somehow found their way here.',
  subtext = 'Every film here holds an emotional or aesthetic resonance — from kaleidoscopic avant-garde fairy tales to quiet midnight mysteries.',
  signature = '— Bvse, Curator & Archivist',
  className = '',
  sticker = 'ribbon',
  tapeColor = '#F2D88F',
}) => {
  return (
    <div
      className={`relative bg-[#FAF6EE] text-[#201D1A] rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-[#F2D88F] shadow-xl shadow-[#000000]/25 overflow-hidden select-none ${className}`}
    >
      {/* Top washi tape accent centered */}
      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <VintageWashiTape color={tapeColor} />
      </div>

      {/* Decorative corner stamp/sticker */}
      <div className="absolute top-3 right-3 sm:top-3.5 sm:right-4 opacity-90 pointer-events-none">
        {sticker === 'ribbon' && <RibbonBowSticker size={24} color="#E36888" />}
        {sticker === 'flower' && <DaisyFlowerSticker size={22} />}
        {sticker === 'sparkle' && <SparkleDoodle size={20} color="#F08C21" />}
      </div>

      {/* Header with handwritten charm */}
      <div className="flex items-center gap-2 mb-2 text-[#E36888]">
        <Quote className="w-4 h-4 text-[#E36888]" />
        <span className="font-handwriting text-base sm:text-xl font-bold tracking-wide">
          {heading}
        </span>
      </div>

      {/* Main Quote / Note */}
      <p className="font-serif-vintage text-sm sm:text-lg italic text-[#2A241E] leading-relaxed">
        "{note}"
      </p>

      {/* Subtext and Signature */}
      <div className="mt-3 pt-3 border-t border-[#E8DFC8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#7A6F5D]">
        <p className="leading-normal max-w-lg">{subtext}</p>
        <span className="font-handwriting text-sm sm:text-base font-bold text-[#F08C21] shrink-0 self-end sm:self-auto">
          {signature}
        </span>
      </div>
    </div>
  );
};
