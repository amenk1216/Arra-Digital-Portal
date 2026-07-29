import React from 'react';
import { CategoryType } from '../types';
import { Globe, BookOpen, Wrench, Gift, Search, PlusCircle, Filter } from 'lucide-react';

interface CategoryNavProps {
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  counts: Record<CategoryType, number>;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedType: 'all' | 'video' | 'link';
  onTypeChange: (type: 'all' | 'video' | 'link') => void;
  onOpenAddItem: () => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
  counts,
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  onOpenAddItem
}) => {
  const tabs: { type: CategoryType; label: string; icon: React.ReactNode }[] = [
    { type: 'Semua', label: 'Semua', icon: <Globe className="w-4 h-4 text-blue-500" /> },
    { type: 'Video Tutorial', label: 'Video Tutorial', icon: <BookOpen className="w-4 h-4 text-emerald-500" /> },
    { type: 'Tools', label: 'Tools', icon: <Wrench className="w-4 h-4 text-amber-500" /> },
    { type: 'Bonus', label: 'Bonus', icon: <Gift className="w-4 h-4 text-rose-500" /> },
  ];

  return (
    <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between py-3 gap-3">
          
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeCategory === tab.type;
              return (
                <button
                  key={tab.type}
                  onClick={() => onSelectCategory(tab.type)}
                  className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 border-2 border-blue-600 text-blue-700 shadow-sm scale-[1.02]'
                      : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1.5 px-2.5 py-0.5 rounded-full text-xs font-black transition ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {counts[tab.type] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Filters */}
          <div className="flex items-center space-x-2 flex-wrap sm:flex-nowrap">
            
            {/* Search Input */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari video tutorial, tools..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            {/* Content Type Filter */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
              <button
                onClick={() => onTypeChange('all')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedType === 'all' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => onTypeChange('video')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedType === 'video' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Video
              </button>
              <button
                onClick={() => onTypeChange('link')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedType === 'link' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Link
              </button>
            </div>

            {/* Add New Item Button */}
            <button
              onClick={onOpenAddItem}
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-xs font-extrabold px-3.5 py-2 rounded-xl border border-yellow-500/30 shadow-sm flex items-center space-x-1 transition whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Tambah</span>
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};
