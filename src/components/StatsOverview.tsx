import React from 'react';
import { MovieStats } from '../utils/movieUtils';
import { Film, Users, Globe, Clapperboard } from 'lucide-react';
import { SparkleDoodle } from './WhimsicalDoodles';

interface StatsOverviewProps {
  stats: MovieStats;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ stats }) => {
  const statItems = [
    {
      id: 'stat-total-films',
      label: 'Curated Favorites',
      value: stats.totalFilms,
      icon: Film,
      iconColor: 'text-[#F08C21]',
      borderColor: 'border-[#F08C21]/30',
      description: 'Archived masterpieces',
    },
    {
      id: 'stat-unique-directors',
      label: 'Visionary Auteurs',
      value: stats.uniqueDirectors,
      icon: Users,
      iconColor: 'text-[#E36888]',
      borderColor: 'border-[#E36888]/30',
      description: 'Distinct directors',
    },
    {
      id: 'stat-unique-countries',
      label: 'Global Origins',
      value: stats.uniqueCountries,
      icon: Globe,
      iconColor: 'text-[#6698CC]',
      borderColor: 'border-[#6698CC]/30',
      description: 'Countries & waves',
    },
    {
      id: 'stat-unique-genres',
      label: 'Cinematic Styles',
      value: stats.uniqueGenres,
      icon: Clapperboard,
      iconColor: 'text-[#B4B534]',
      borderColor: 'border-[#B4B534]/30',
      description: 'Genres & avant-garde',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            id={item.id}
            className={`bg-[#1A1714] border border-[#2D2822] hover:${item.borderColor} rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-0.5`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#C9C2B5]">
                {item.label}
              </span>
              <div className={`w-8 h-8 rounded-xl bg-[#221E1A] border border-[#352F28] flex items-center justify-center ${item.iconColor}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF6EE] font-mono">
                {item.value}
              </span>
              <p className="text-xs text-[#968D7E] mt-1 font-handwriting text-sm text-[#F2D88F]/90">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
