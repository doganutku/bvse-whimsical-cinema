import React from 'react';
import { SparkleDoodle, RibbonBowSticker, CherriesSticker, StrawberrySticker, VintageWashiTape } from '../WhimsicalDoodles';
import { Film, Heart, ExternalLink } from 'lucide-react';

interface LetterboxdArchiveNoteProps {
  totalWatchlistCount: number;
  onNavigateToWatchlist: () => void;
}

export const LetterboxdArchiveNote: React.FC<LetterboxdArchiveNoteProps> = ({
  totalWatchlistCount,
  onNavigateToWatchlist,
}) => {
  return (
    <section className="relative bg-[#FAF6EE] text-[#201D1A] rounded-3xl p-6 sm:p-8 border border-[#F2D88F] shadow-xl shadow-black/20 overflow-hidden select-none">
      {/* Top washi tape accent */}
      <div className="absolute -top-2 right-12 z-10">
        <VintageWashiTape color="#E36888" className="w-20 h-4" />
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#201D1A] text-[#F2D88F] text-xs font-mono font-semibold">
              <Film className="w-3 h-3 text-[#F08C21]" />
              Archive Source: Letterboxd
            </span>
            <RibbonBowSticker size={20} color="#E36888" />
          </div>

          <h3 className="font-display text-2xl text-[#201D1A] tracking-tight">
            Preserved from Bvse's Letterboxd Diary
          </h3>

          <p className="font-serif-vintage text-sm sm:text-base italic text-[#4A4237] leading-relaxed">
            "A static snapshot of {totalWatchlistCount.toLocaleString()} cinematic discoveries collected over years of cinema-going, midnight festival screenings, and handwritten recommendations."
          </p>

          <p className="text-xs text-[#7A6F5D] leading-relaxed">
            No active tracking, no third-party cookies — just a handcrafted scrapbook catalog you can explore, filter, or shuffle at your own pace.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full sm:w-auto">
          <button
            onClick={onNavigateToWatchlist}
            className="px-5 py-3 rounded-2xl bg-[#201D1A] hover:bg-[#322C26] text-[#FAF6EE] hover:text-[#F08C21] font-semibold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Open Watchlist Collection</span>
            <Film className="w-3.5 h-3.5" />
          </button>

          <span className="text-[11px] font-handwriting text-sm text-[#E36888] text-center font-bold">
            ✦ {totalWatchlistCount.toLocaleString()} films ready to view
          </span>
        </div>
      </div>
    </section>
  );
};
