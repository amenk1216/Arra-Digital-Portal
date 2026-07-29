import React, { useState, useEffect } from 'react';
import { PortalItem, UserMember } from '../types';
import { Plus, Trash2, Edit3, X, Database, Users, Sparkles, Check, Link2, Youtube } from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: PortalItem[];
  users: UserMember[];
  onAddItem: (item: Omit<PortalItem, 'id' | 'createdAt'>) => void;
  onUpdateItem: (id: string, item: Partial<PortalItem>) => void;
  onDeleteItem: (id: string) => void;
  onAddUser: (email: string, name: string, role: 'ANGGOTA' | 'ADMIN' | 'VIP') => void;
  editingItem: PortalItem | null;
  clearEditingItem: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  items,
  users,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onAddUser,
  editingItem,
  clearEditingItem
}) => {
  const [activeTab, setActiveTab] = useState<'items' | 'users' | 'add_item'>('items');

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'Video Tutorial' | 'Tools' | 'Bonus'>('Video Tutorial');
  const [type, setType] = useState<'video' | 'link'>('video');
  const [url, setUrl] = useState('');
  const [badgeText, setBadgeText] = useState('');

  // User Form State
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<'ANGGOTA' | 'ADMIN' | 'VIP'>('ANGGOTA');

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      setDescription(editingItem.description || '');
      setCategory(editingItem.category);
      setType(editingItem.type);
      setUrl(editingItem.url);
      setBadgeText(editingItem.badgeText || '');
      setActiveTab('add_item');
    }
  }, [editingItem]);

  if (!isOpen) return null;

  const handleResetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('Video Tutorial');
    setType('video');
    setUrl('');
    setBadgeText('');
    clearEditingItem();
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) return;

    if (editingItem) {
      onUpdateItem(editingItem.id, {
        title,
        description,
        category,
        type,
        url,
        badgeText
      });
    } else {
      onAddItem({
        title,
        description,
        category,
        type,
        url,
        badgeText,
        accessRole: 'ANGGOTA'
      });
    }

    handleResetForm();
    setActiveTab('items');
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !newName) return;
    onAddUser(newEmail.trim().toLowerCase(), newName.trim(), newRole);
    setNewEmail('');
    setNewName('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 p-5 text-white flex items-center justify-between border-b border-blue-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-400 text-slate-950 rounded-2xl flex items-center justify-center font-black text-xl shadow-md">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">
                Kelola Database Portal & Member
              </h3>
              <p className="text-xs text-blue-200">
                Atur item video tutorial, link tools, bonus, serta daftar user terdaftar
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              handleResetForm();
              onClose();
            }}
            className="w-9 h-9 bg-blue-900/80 hover:bg-blue-800 text-blue-200 hover:text-white rounded-full flex items-center justify-center font-bold text-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex space-x-2 text-xs font-extrabold">
          <button
            onClick={() => setActiveTab('items')}
            className={`px-4 py-2 rounded-xl flex items-center space-x-1.5 transition ${
              activeTab === 'items' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Daftar Content ({items.length})</span>
          </button>

          <button
            onClick={() => {
              handleResetForm();
              setActiveTab('add_item');
            }}
            className={`px-4 py-2 rounded-xl flex items-center space-x-1.5 transition ${
              activeTab === 'add_item' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>{editingItem ? 'Edit Item' : '+ Tambah Content Baru'}</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl flex items-center space-x-1.5 transition ${
              activeTab === 'users' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4 text-amber-600" />
            <span>Member Terdaftar ({users.length})</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* TAB 1: ITEMS LIST */}
          {activeTab === 'items' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-slate-800 text-sm">
                  Daftar Materi Video, Tools & Bonus ({items.length})
                </h4>
                <button
                  onClick={() => {
                    handleResetForm();
                    setActiveTab('add_item');
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-3.5 py-1.5 rounded-xl text-xs flex items-center space-x-1 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Item</span>
                </button>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden bg-white">
                {items.map((it) => (
                  <div key={it.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                    <div className="flex items-center space-x-3 truncate pr-4">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                        it.type === 'video' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {it.type === 'video' ? <Youtube className="w-5 h-5" /> : <Link2 className="w-5 h-5" />}
                      </div>
                      <div className="truncate">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-slate-900 text-sm truncate">{it.title}</span>
                          <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {it.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate mt-0.5">{it.url}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <button
                        onClick={() => {
                          onUpdateItem(it.id, editingItem ? {} : {}); // Select item
                          setActiveTab('add_item');
                        }}
                        className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteItem(it.id)}
                        className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: ADD / EDIT ITEM FORM */}
          {activeTab === 'add_item' && (
            <form onSubmit={handleSaveItem} className="space-y-4 max-w-2xl mx-auto">
              <h4 className="font-extrabold text-slate-900 text-base mb-2 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>{editingItem ? 'Edit Item Content' : 'Form Tambah Item Content Baru'}</span>
              </h4>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Judul Content / Video:
                </label>
                <input
                  type="text"
                  required
                  placeholder="contoh: TUTORIAL MEMBUAT APLIKASI WEB APP"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Kategori:
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="Video Tutorial">Video Tutorial</option>
                    <option value="Tools">Tools</option>
                    <option value="Bonus">Bonus</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Tipe Content:
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="video">Video (YouTube)</option>
                    <option value="link">Link External / Website</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  URL Video YouTube / Link Website:
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://www.youtube.com/watch?v=... atau https://..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Label Badge (Opsional):
                </label>
                <input
                  type="text"
                  placeholder="contoh: Terpopuler, Baru, Eksklusif"
                  value={badgeText}
                  onChange={(e) => setBadgeText(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Deskripsi Ringkas:
                </label>
                <textarea
                  rows={3}
                  placeholder="Jelaskan ringkasan materi atau kegunaan link ini..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    handleResetForm();
                    setActiveTab('items');
                  }}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-5 py-2.5 rounded-xl text-xs transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs transition shadow-md"
                >
                  Simpan ke Database
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: USERS LIST */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              {/* Add User Form */}
              <form onSubmit={handleSaveUser} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
                  + Daftarkan Email Member Baru
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Email terdaftar"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Nama Lengkap"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
                  />
                  <div className="flex space-x-2">
                    <select
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value as any)}
                      className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 flex-1"
                    >
                      <option value="ANGGOTA">ANGGOTA</option>
                      <option value="VIP">VIP</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition"
                    >
                      Tambah
                    </button>
                  </div>
                </div>
              </form>

              {/* Users Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 uppercase font-black">
                    <tr>
                      <th className="p-3">Email Member</th>
                      <th className="p-3">Nama</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {users.map((usr) => (
                      <tr key={usr.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">{usr.email}</td>
                        <td className="p-3 text-slate-600">{usr.name}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                            usr.role === 'ADMIN' ? 'bg-amber-400 text-slate-950' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {usr.role}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="text-emerald-600 font-bold">✓ {usr.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
