import React from 'react';
import { PortalItem, UserMember } from '../types';
import { getYoutubeThumbnail, isYoutubeUrl } from '../utils/youtube';
import { Play, ExternalLink, Link2, Youtube, Sparkles, BookOpen, Wrench, Gift, Eye, Trash2, Edit3 } from 'lucide-react';

interface CardGridProps {
  items: PortalItem[];
  currentUser: UserMember;
  onPlayVideo: (item: PortalItem) => void;
  onOpenLink: (url: string) => void;
  onDeleteItem?: (id: string) => void;
  onEditItem?: (item: PortalItem) => void;
}

export const CardGrid: React.FC<CardGridProps> = ({
  items,
  currentUser,
  onPlayVideo,
  onOpenLink,
  onDeleteItem,
  onEditItem
}) => {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-slate-300 py-16 px-6 text-center shadow-sm">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
          🔍
        </div>
        <h3 className="text-lg font-bold text-slate-800">Tidak ada konten ditemukan</h3>
        <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
          Coba ganti kata kunci pencarian atau ubah filter kategori di menu bagian atas.
        </p>
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Video Tutorial':
        return <BookOpen className="w-3.5 h-3.5 text-emerald-600" />;
      case 'Tools':
        return <Wrench className="w-3.5 h-3.5 text-amber-600" />;
      case 'Bonus':
        return <Gift className="w-3.5 h-3.5 text-rose-600" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-blue-600" />;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => {
        const isVideo = item.type === 'video' || isYoutubeUrl(item.url);
        const thumbnailUrl = item.thumbnailUrl || (isVideo ? getYoutubeThumbnail(item.url, 'hq') : '');

        return (
          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-md border border-slate-200/90 overflow-hidden flex flex-col hover:shadow-2xl transition duration-300 group hover:-translate-y-1 relative"
          >
            {/* Admin Controls on Card top */}
            {currentUser.role === 'ADMIN' && (
              <div className="absolute top-3 right-3 z-20 flex items-center space-x-1.5 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-full border border-slate-700/60 shadow-lg">
                {onEditItem && (
                  <button
                    onClick={() => onEditItem(item)}
                    className="p-1 text-slate-300 hover:text-yellow-400 transition"
                    title="Edit Item"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                )}
                {onDeleteItem && (
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="p-1 text-slate-300 hover:text-rose-400 transition"
                    title="Hapus Item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* CARD HEADER / THUMBNAIL AREA */}
            {isVideo ? (
              <div
                onClick={() => onPlayVideo(item)}
                className="relative aspect-video bg-slate-950 group cursor-pointer overflow-hidden"
              >
                <img
                  src={thumbnailUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90 group-hover:opacity-100"
                  onError={(e) => {
                    // Fallback thumbnail if YouTube image blocked
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop';
                  }}
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent flex items-center justify-center">
                  <div className="w-16 h-16 bg-yellow-400 text-slate-950 rounded-full shadow-2xl flex items-center justify-center font-black transition duration-300 group-hover:scale-110 group-hover:bg-yellow-300 border-4 border-white/20">
                    <Play className="w-7 h-7 fill-slate-950 ml-1" />
                  </div>
                </div>

                {/* Overlay Click Hint */}
                <div className="absolute bottom-3 left-3 z-10 flex items-center space-x-1.5 bg-slate-950/80 backdrop-blur-md border border-slate-700/60 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                  <Eye className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Klik untuk putar</span>
                </div>

                {/* Badge if available */}
                {item.badgeText && (
                  <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full shadow-md uppercase tracking-wider border border-yellow-300">
                    {item.badgeText}
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-[16/9] bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 flex flex-col items-center justify-center text-white p-6 relative overflow-hidden group-hover:from-blue-900 group-hover:to-indigo-900 transition">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>

                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-inner mb-3 transform group-hover:scale-110 transition">
                  <Link2 className="w-7 h-7 text-yellow-300" />
                </div>
                
                <span className="bg-blue-800/80 border border-blue-400/30 backdrop-blur-md text-blue-100 text-[11px] px-4 py-1 rounded-full font-bold uppercase tracking-widest shadow-sm">
                  LINK / WEBSITE
                </span>

                {item.badgeText && (
                  <div className="absolute top-3 left-3 z-10 bg-yellow-400 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                    {item.badgeText}
                  </div>
                )}
              </div>
            )}

            {/* CARD BODY CONTENT */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-800 text-[11px] font-extrabold px-3 py-1 rounded-full border border-blue-200">
                    {getCategoryIcon(item.category)}
                    <span>{item.category}</span>
                  </span>

                  <span className={`inline-flex items-center space-x-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    isVideo 
                      ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}>
                    {isVideo ? <Youtube className="w-3 h-3 text-rose-600" /> : <Link2 className="w-3 h-3 text-slate-600" />}
                    <span>{isVideo ? 'YouTube' : 'Link'}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-black text-slate-900 text-base leading-snug tracking-tight mb-2 group-hover:text-blue-700 transition line-clamp-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-4">
                  {item.description || 'Klik tombol di bawah untuk melihat konten lengkap tutorial dan sumber daya.'}
                </p>

              </div>

              {/* ACTION BUTTON */}
              <div className="pt-3 border-t border-slate-100">
                {isVideo ? (
                  <button
                    onClick={() => onPlayVideo(item)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3 rounded-2xl text-xs sm:text-sm flex items-center justify-center space-x-2 transition shadow-md hover:shadow-lg transform active:scale-95"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Putar Video ↗</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onOpenLink(item.url)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3 rounded-2xl text-xs sm:text-sm flex items-center justify-center space-x-2 transition shadow-md hover:shadow-lg transform active:scale-95"
                  >
                    <span>Buka ↗</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
};
