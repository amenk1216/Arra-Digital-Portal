import React, { useState } from 'react';
import { UserMember } from '../types';
import { Mail, CheckCircle2, AlertCircle, Shield, UserPlus, ArrowRight, X, KeyRound } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserMember;
  usersList: UserMember[];
  onSelectUser: (user: UserMember) => void;
  onRegisterUser: (email: string, name: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  usersList,
  onSelectUser,
  onRegisterUser
}) => {
  const [inputEmail, setInputEmail] = useState<string>(currentUser.email);
  const [newName, setNewName] = useState<string>('');
  const [checkResult, setCheckResult] = useState<{
    status: 'idle' | 'registered' | 'not_registered';
    matchedUser?: UserMember;
  }>({ status: 'registered', matchedUser: currentUser });

  if (!isOpen) return null;

  const handleCheckEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputEmail.trim().toLowerCase();
    const match = usersList.find((u) => u.email.toLowerCase() === clean);

    if (match) {
      setCheckResult({ status: 'registered', matchedUser: match });
      onSelectUser(match);
    } else {
      setCheckResult({ status: 'not_registered' });
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputEmail || !newName) return;
    onRegisterUser(inputEmail.trim().toLowerCase(), newName.trim());
    setCheckResult({
      status: 'registered',
      matchedUser: {
        id: 'usr_' + Date.now(),
        email: inputEmail.trim().toLowerCase(),
        name: newName,
        role: 'ANGGOTA',
        status: 'Aktif',
        registeredAt: new Date().toISOString().split('T')[0]
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-blue-200 hover:text-white p-1 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-yellow-400 text-slate-950 rounded-2xl flex items-center justify-center font-black text-xl shadow-md">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">
                Validasi Akses Member
              </h3>
              <p className="text-xs text-blue-200">
                Aplikasi terintegrasi dengan Email Terdaftar di Google Sheet
              </p>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-6">
          
          {/* Email Check Form */}
          <form onSubmit={handleCheckEmail} className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Masukkan Email Anda:
            </label>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="contoh: arraazza.id@gmail.com"
                  value={inputEmail}
                  onChange={(e) => {
                    setInputEmail(e.target.value);
                    setCheckResult({ status: 'idle' });
                  }}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-5 py-2.5 rounded-xl text-sm transition shadow-md flex items-center space-x-1"
              >
                <span>Cek</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Result Status Display */}
          {checkResult.status === 'registered' && checkResult.matchedUser && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start space-x-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-black text-emerald-900 text-sm">
                    Akses Terverifikasi!
                  </span>
                  <span className="bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                    {checkResult.matchedUser.role}
                  </span>
                </div>
                <p className="text-xs text-emerald-800 mt-1">
                  Email <strong>{checkResult.matchedUser.email}</strong> aktif terdaftar sebagai {checkResult.matchedUser.name}. Anda berhak mengakses seluruh materi portal.
                </p>
              </div>
            </div>
          )}

          {checkResult.status === 'not_registered' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <div className="flex items-start space-x-3 mb-3">
                <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-amber-900 text-sm">
                    Email Belum Terdaftar!
                  </h4>
                  <p className="text-xs text-amber-800 mt-0.5">
                    Email <strong>{inputEmail}</strong> belum ada di database member. Daftarkan email Anda sekarang di bawah ini.
                  </p>
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleRegisterSubmit} className="pt-3 border-t border-amber-200/60 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-amber-900 mb-1">
                    Nama Lengkap Anda:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Masukkan nama lengkap"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white border border-amber-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-md transition"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Daftarkan Email Saya Sekarang</span>
                </button>
              </form>
            </div>
          )}

          {/* Quick Demo Accounts Selection */}
          <div className="pt-4 border-t border-slate-100">
            <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Pilih Akun Demo Tersimpan:
            </span>
            <div className="space-y-1.5">
              {usersList.map((usr) => (
                <button
                  key={usr.id}
                  onClick={() => {
                    setInputEmail(usr.email);
                    setCheckResult({ status: 'registered', matchedUser: usr });
                    onSelectUser(usr);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left border transition ${
                    currentUser.email === usr.email
                      ? 'bg-blue-50 border-blue-300 text-blue-900 font-bold'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div className="truncate">
                    <div className="text-xs font-bold truncate">{usr.email}</div>
                    <div className="text-[10px] text-slate-500">{usr.name}</div>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                    usr.role === 'ADMIN' ? 'bg-amber-400 text-slate-900' : 'bg-blue-600 text-white'
                  }`}>
                    {usr.role}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2 rounded-xl text-xs transition"
          >
            Selesai & Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
