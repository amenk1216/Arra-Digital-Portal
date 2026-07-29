import React, { useState } from 'react';
import { PortalItem } from '../types';
import { getYoutubeId } from '../utils/youtube';
import { X, ExternalLink, Copy, Check, Youtube, Sparkles } from 'lucide-react';

interface VideoModalProps {
  item: PortalItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ item, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const youtubeId = getYoutubeId(item.url) || item.youtubeId || '';
  const embedUrl = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`
    : null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(item.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-700/30 flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2 truncate pr-4">
            <span className="bg-rose-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center space-x-1">
              <Youtube className="w-3.5 h-3.5" />
              <span>Video Player</span>
            </span>
            <h3 className="font-extrabold text-sm sm:text-base truncate text-slate-100">
              {item.title}
            </h3>
          </div>
          
          <button
            onClick={onClose}
            className="w-9 h-9 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full flex items-center justify-center font-bold text-lg transition shadow-md flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Frame */}
        <div className="aspect-video w-full bg-slate-950 relative flex items-center justify-center">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={item.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="p-8 text-center text-slate-400">
              <p className="text-base font-semibold mb-3">Video tidak dapat diputar langsung di iframe.</p>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm inline-flex items-center space-x-2"
              >
                <span>Buka di YouTube</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Modal Footer Info & Actions */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1.5">
                <span className="bg-blue-100 text-blue-800 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
                  {item.category}
                </span>
                {item.badgeText && (
                  <span className="bg-yellow-100 text-yellow-800 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
                    {item.badgeText}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description || 'Saksikan video tutorial praktis di atas untuk mempelajari materi lengkapnya.'}
              </p>
            </div>

            <div className="flex items-center space-x-2 flex-shrink-0">
              <button
                onClick={handleCopyLink}
                className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition shadow-sm"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
                <span>{copied ? 'Tersalin!' : 'Salin Link'}</span>
              </button>

              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition shadow-sm"
              >
                <span>Buka YouTube ↗</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
