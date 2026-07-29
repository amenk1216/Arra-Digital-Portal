import React, { useState, useMemo } from 'react';
import { CategoryType, PortalItem, UserMember } from './types';
import { INITIAL_ITEMS, INITIAL_USERS } from './data/initialData';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { CardGrid } from './components/CardGrid';
import { VideoModal } from './components/VideoModal';
import { LoginModal } from './components/LoginModal';
import { AdminModal } from './components/AdminModal';
import { GasExportModal } from './components/GasExportModal';
import { Sparkles, Database, Code, BookOpen, Wrench, Gift, Globe, ShieldCheck } from 'lucide-react';

export default function App() {
  // Main State
  const [items, setItems] = useState<PortalItem[]>(INITIAL_ITEMS);
  const [users, setUsers] = useState<UserMember[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<UserMember>(INITIAL_USERS[0]); // arraazza.id@gmail.com

  // Filters State
  const [activeCategory, setActiveCategory] = useState<CategoryType>('Semua');
  const [selectedType, setSelectedType] = useState<'all' | 'video' | 'link'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals State
  const [activeVideo, setActiveVideo] = useState<PortalItem | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isGasExportOpen, setIsGasExportOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<PortalItem | null>(null);

  // Compute category item counts
  const categoryCounts = useMemo(() => {
    return {
      'Semua': items.length,
      'Video Tutorial': items.filter((i) => i.category === 'Video Tutorial').length,
      'Tools': items.filter((i) => i.category === 'Tools').length,
      'Bonus': items.filter((i) => i.category === 'Bonus').length,
    };
  }, [items]);

  // Filter items based on Category, Search Query, and Content Type
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category Filter
      if (activeCategory !== 'Semua' && item.category !== activeCategory) {
        return false;
      }
      // Content Type Filter
      if (selectedType === 'video' && item.type !== 'video') {
        return false;
      }
      if (selectedType === 'link' && item.type !== 'link') {
        return false;
      }
      // Search Query Filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const titleMatch = item.title.toLowerCase().includes(query);
        const descMatch = item.description.toLowerCase().includes(query);
        const categoryMatch = item.category.toLowerCase().includes(query);
        return titleMatch || descMatch || categoryMatch;
      }
      return true;
    });
  }, [items, activeCategory, selectedType, searchQuery]);

  // Handlers for Items
  const handleAddItem = (newItemData: Omit<PortalItem, 'id' | 'createdAt'>) => {
    const newItem: PortalItem = {
      ...newItemData,
      id: 'item_' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      clickCount: 0
    };
    setItems((prev) => [newItem, ...prev]);
  };

  const handleUpdateItem = (id: string, updatedData: Partial<PortalItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus item ini dari database?')) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  // Handlers for Users
  const handleAddUser = (email: string, name: string, role: 'ANGGOTA' | 'ADMIN' | 'VIP') => {
    const newUser: UserMember = {
      id: 'usr_' + Date.now(),
      email,
      name,
      role,
      status: 'Aktif',
      registeredAt: new Date().toISOString().split('T')[0]
    };
    setUsers((prev) => [...prev, newUser]);
  };

  const handleOpenLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-yellow-400 selection:text-slate-950">
      
      {/* HEADER SECTION */}
      <Header
        currentUser={currentUser}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenGasExport={() => setIsGasExportOpen(true)}
      />

      {/* CATEGORY & SEARCH NAV */}
      <CategoryNav
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        counts={categoryCounts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        onOpenAddItem={() => {
          setEditingItem(null);
          setIsAdminOpen(true);
        }}
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Section Title & Info Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-400 text-slate-950 rounded-2xl flex items-center justify-center font-black text-xl shadow-md">
              {activeCategory === 'Video Tutorial' ? '📚' : activeCategory === 'Tools' ? '🛠️' : activeCategory === 'Bonus' ? '🎁' : '🌐'}
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
                <span>{activeCategory}</span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Menampilkan {filteredItems.length} dari total {items.length} item materi dalam database
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="bg-yellow-400 text-slate-950 text-xs font-black px-4 py-1.5 rounded-full shadow-sm">
              {filteredItems.length} item
            </span>
          </div>
        </div>

        {/* CARD GRID */}
        <CardGrid
          items={filteredItems}
          currentUser={currentUser}
          onPlayVideo={setActiveVideo}
          onOpenLink={handleOpenLink}
          onDeleteItem={handleDeleteItem}
          onEditItem={(item) => {
            setEditingItem(item);
            setIsAdminOpen(true);
          }}
        />

        {/* GAS EXPORT PROMPT BANNER AT BOTTOM */}
        <div className="mt-12 bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-blue-800 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-10 translate-y-10">
            <Code className="w-80 h-80 text-white" />
          </div>

          <div className="space-y-2 relative z-10 max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Satu Klik Deploy Google Apps Script</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
              Ingin Memasang Aplikasi Ini di Google Apps Script Anda Sendiri?
            </h3>
            <p className="text-xs sm:text-sm text-blue-200 leading-relaxed">
              Dapatkan source code lengkap <strong className="text-yellow-300">Code.gs</strong> dan <strong className="text-yellow-300">Index.html</strong> terintegrasi database Google Sheet gratis tanpa batas kuota server!
            </p>
          </div>

          <button
            onClick={() => setIsGasExportOpen(true)}
            className="relative z-10 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-sm px-7 py-3.5 rounded-2xl shadow-lg border border-yellow-300 flex items-center space-x-2 transition transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            <Code className="w-5 h-5 text-slate-950" />
            <span>Salin Source Code GAS ↗</span>
          </button>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="bg-yellow-400 text-slate-950 font-black text-xs px-2 py-0.5 rounded">AD</div>
            <span className="font-bold text-slate-200">ARRA Digital Portal</span>
            <span className="text-slate-600">|</span>
            <span>Google Apps Script Web App Template</span>
          </div>

          <div className="text-slate-500">
            Terhubung sebagai: <strong className="text-slate-300">{currentUser.email}</strong> ({currentUser.role})
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <VideoModal
        item={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        currentUser={currentUser}
        usersList={users}
        onSelectUser={setCurrentUser}
        onRegisterUser={(email, name) => {
          handleAddUser(email, name, 'ANGGOTA');
          const newUser = users.find((u) => u.email === email) || {
            id: 'usr_' + Date.now(),
            email,
            name,
            role: 'ANGGOTA' as const,
            status: 'Aktif' as const,
            registeredAt: new Date().toISOString().split('T')[0]
          };
          setCurrentUser(newUser);
        }}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => {
          setIsAdminOpen(false);
          setEditingItem(null);
        }}
        items={items}
        users={users}
        onAddItem={handleAddItem}
        onUpdateItem={handleUpdateItem}
        onDeleteItem={handleDeleteItem}
        onAddUser={handleAddUser}
        editingItem={editingItem}
        clearEditingItem={() => setEditingItem(null)}
      />

      <GasExportModal
        isOpen={isGasExportOpen}
        onClose={() => setIsGasExportOpen(false)}
      />

    </div>
  );
}
