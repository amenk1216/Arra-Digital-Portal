import React, { useState, useEffect } from 'react';
import { UserMember } from '../types';
import { Shield, User, LogIn, Code, Database, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  currentUser: UserMember;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onOpenGasExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  onOpenLogin,
  onOpenAdmin,
  onOpenGasExport
}) => {
  const [timeStr, setTimeStr] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('id-ID', { hour12: false }));
      
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      setDateStr(now.toLocaleDateString('id-ID', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white shadow-xl relative overflow-hidden border-b border-blue-800/50">
      {/* Decorative background grid effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px] opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-yellow-400 to-amber-500 text-slate-950 font-black text-2xl px-3.5 py-1.5 rounded-xl shadow-lg border border-yellow-300 tracking-wider flex items-center justify-center transform hover:scale-105 transition cursor-pointer">
              AD
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-yellow-200">
                  ARRA Digital
                </span>
                <span className="bg-yellow-400/20 text-yellow-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-yellow-400/30 uppercase tracking-widest">
                  PRO PORTAL
                </span>
              </div>
              <p className="text-xs text-blue-200/80 font-medium hidden sm:block">
                Pusat Akses Video Tutorial, Tools & Bonus Digital Member
              </p>
            </div>
          </div>

          {/* Realtime Live Clock */}
          <div className="bg-blue-900/80 backdrop-blur-md border border-blue-400/30 px-6 py-2 rounded-2xl text-center shadow-lg hover:border-yellow-400/50 transition">
            <div className="text-2xl font-black text-yellow-300 font-mono tracking-widest flex items-center justify-center space-x-2">
              <Clock className="w-5 h-5 text-yellow-400 animate-pulse" />
              <span>{timeStr || '08:52:47'}</span>
            </div>
            <div className="text-[11px] font-semibold text-blue-200 mt-0.5">
              {dateStr || 'Rabu, 29 Juli 2026'}
            </div>
          </div>

          {/* Actions & User Info */}
          <div className="flex items-center flex-wrap gap-2 justify-center">
            
            {/* GAS Export Modal Trigger */}
            <button
              onClick={onOpenGasExport}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl border border-emerald-400/40 shadow-md flex items-center space-x-1.5 transition transform hover:-translate-y-0.5 active:translate-y-0"
              title="Lihat Source Code Code.gs dan Index.html"
            >
              <Code className="w-4 h-4 text-emerald-200" />
              <span className="hidden sm:inline">Source Code GAS</span>
            </button>

            {/* Admin Portal Button */}
            <button
              onClick={onOpenAdmin}
              className="bg-blue-800/90 hover:bg-blue-700 text-blue-100 text-xs font-bold px-3.5 py-2 rounded-xl border border-blue-600/60 shadow-md flex items-center space-x-1.5 transition"
            >
              <Database className="w-4 h-4 text-yellow-400" />
              <span className="hidden sm:inline">Kelola Data</span>
            </button>

            {/* User Account Pill */}
            <div 
              onClick={onOpenLogin}
              className="bg-blue-950/80 border border-blue-400/40 hover:border-yellow-400/70 px-3.5 py-1.5 rounded-full flex items-center space-x-2 shadow-inner cursor-pointer transition"
            >
              <div className="w-6 h-6 rounded-full bg-blue-700 text-yellow-300 flex items-center justify-center font-bold text-xs">
                {currentUser.role === 'ADMIN' ? <Shield className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </div>
              <span className="text-xs font-semibold text-blue-100 truncate max-w-[140px] sm:max-w-[200px]">
                {currentUser.email}
              </span>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${
                currentUser.role === 'ADMIN' 
                  ? 'bg-amber-500 text-slate-950' 
                  : currentUser.role === 'VIP' 
                  ? 'bg-purple-500 text-white' 
                  : 'bg-blue-600 text-white'
              }`}>
                {currentUser.role}
              </span>
            </div>

          </div>

        </div>

        {/* Welcome Greeting Banner */}
        <div className="mt-4 pt-3 border-t border-blue-700/40 flex items-center justify-center">
          <div className="bg-blue-900/60 border border-blue-400/30 text-yellow-300 text-xs sm:text-sm font-semibold px-5 py-1.5 rounded-full shadow-inner flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>
              👋 Halo, <strong className="text-white underline decoration-yellow-400">{currentUser.email}</strong>! Akses portal <span className="text-emerald-300">Terverifikasi</span> ({currentUser.role}).
            </span>
            <button 
              onClick={onOpenLogin}
              className="text-[11px] bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold px-2.5 py-0.5 rounded-full transition ml-2"
            >
              Ganti Email
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};
