import { PortalItem, UserMember } from '../types';

export function generateCodeGs(): string {
  return `/**
 * ====================================================================
 * ARRA DIGITAL - GOOGLE APPS SCRIPT BACKEND (Code.gs)
 * ====================================================================
 * Panduan Penggunaan:
 * 1. Buka Google Sheets baru -> Ekstensi -> Apps Script
 * 2. Salin seluruh kode ini ke dalam file 'Code.gs'
 * 3. Buat file 'Index.html' dan salin kode Index.html yang disediakan
 * 4. Klik 'Terapkan' (Deploy) -> 'Deploy baru' -> 'Aplikasi Web' (Web App)
 * 5. Akses: 'Siapa saja' (Anyone)
 * ====================================================================
 */

// Ganti ID Spreadsheet di bawah ini dengan ID Google Sheet Anda (Opsional jika script menempel pada Sheet)
const SPREADSHEET_ID = ""; 

function getDb() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}

function doGet(e) {
  var template = HtmlService.createTemplateFromFile('Index');
  return template.evaluate()
      .setTitle('ARRA Digital - Portal Video & Tools')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Memeriksa apakah Email User sudah terdaftar dalam Sheet 'Users_Member'
 */
function checkUserLogin(email) {
  try {
    if (!email) return { success: false, message: 'Email tidak boleh kosong' };
    
    var ss = getDb();
    var sheet = ss.getSheetByName('Users_Member');
    
    if (!sheet) {
      // Inisialisasi sheet user jika belum ada
      sheet = initUsersSheet(ss);
    }
    
    var data = sheet.getDataRange().getValues();
    var cleanEmail = email.toLowerCase().trim();
    
    for (var i = 1; i < data.length; i++) {
      var rowEmail = String(data[i][0]).toLowerCase().trim();
      if (rowEmail === cleanEmail) {
        var status = data[i][3] || 'Aktif';
        if (status === 'Nonaktif') {
          return { success: false, isRegistered: true, status: 'Nonaktif', message: 'Akun Anda sedang dinonaktifkan.' };
        }
        return {
          success: true,
          isRegistered: true,
          user: {
            email: data[i][0],
            name: data[i][1] || 'Member',
            role: data[i][2] || 'ANGGOTA',
            status: status
          }
        };
      }
    }
    
    return { success: true, isRegistered: false, message: 'Email belum terdaftar.' };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

/**
 * Mengambil Seluruh Data Portal (Video Tutorial, Tools, Bonus)
 */
function getPortalItems() {
  try {
    var ss = getDb();
    var sheet = ss.getSheetByName('Data_Portal');
    
    if (!sheet) {
      sheet = initDataSheet(ss);
    }
    
    var data = sheet.getDataRange().getValues();
    var items = [];
    
    // Skip Header (row 0)
    for (var i = 1; i < data.length; i++) {
      if (!data[i][0]) continue; // ID kosong
      items.push({
        id: String(data[i][0]),
        title: String(data[i][1] || ''),
        description: String(data[i][2] || ''),
        category: String(data[i][3] || 'Video Tutorial'),
        type: String(data[i][4] || 'video'),
        url: String(data[i][5] || '#'),
        thumbnailUrl: String(data[i][6] || ''),
        badgeText: String(data[i][7] || ''),
        accessRole: String(data[i][8] || 'ANGGOTA'),
        createdAt: String(data[i][9] || new Date().toISOString().split('T')[0]),
        clickCount: Number(data[i][10] || 0)
      });
    }
    
    return { success: true, items: items };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

/**
 * Menambahkan Item Baru ke Database
 */
function addPortalItem(item) {
  try {
    var ss = getDb();
    var sheet = ss.getSheetByName('Data_Portal') || initDataSheet(ss);
    
    var newId = 'item_' + new Date().getTime();
    sheet.appendRow([
      newId,
      item.title,
      item.description,
      item.category,
      item.type,
      item.url,
      item.thumbnailUrl || '',
      item.badgeText || '',
      item.accessRole || 'ANGGOTA',
      new Date().toISOString().split('T')[0],
      0
    ]);
    
    return { success: true, id: newId };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

/**
 * Mendaftarkan Email Member Baru
 */
function registerNewMember(email, name) {
  try {
    var ss = getDb();
    var sheet = ss.getSheetByName('Users_Member') || initUsersSheet(ss);
    
    var check = checkUserLogin(email);
    if (check.isRegistered) {
      return { success: false, message: 'Email sudah terdaftar!' };
    }
    
    sheet.appendRow([
      email.toLowerCase().trim(),
      name || 'Member Baru',
      'ANGGOTA',
      'Aktif',
      new Date().toISOString().split('T')[0]
    ]);
    
    return { success: true, message: 'Pendaftaran berhasil!' };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

// Inisialisasi Sheet Data_Portal jika belum ada
function initDataSheet(ss) {
  var sheet = ss.insertSheet('Data_Portal');
  sheet.appendRow(['ID', 'Judul', 'Deskripsi', 'Kategori', 'Tipe', 'URL', 'Thumbnail', 'Badge', 'Role Akses', 'Tanggal', 'Hits']);
  
  // Sample Data Setup
  sheet.appendRow([
    'item_1',
    'TUTORIAL MEMBUAT APLIKASI WEB APP GOOGLE APPS SCRIPT',
    'Panduan lengkap langkah demi langkah membuat Web App modern dengan Google Apps Script dan Tailwind CSS.',
    'Video Tutorial',
    'video',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    'Terpopuler',
    'ANGGOTA',
    '2026-07-20',
    150
  ]);
  
  sheet.appendRow([
    'item_2',
    'PRODUK DIGITAL SIAP JUAL (PLR PACKAGE)',
    'Akses kumpulan 100+ file produk digital siap jual lengkap dengan lisensi.',
    'Bonus',
    'link',
    'https://www.digitalprodukne1indonesia.my.id/0813316613',
    '',
    'Eksklusif',
    'ANGGOTA',
    '2026-07-22',
    310
  ]);
  
  return sheet;
}

// Inisialisasi Sheet Users_Member jika belum ada
function initUsersSheet(ss) {
  var sheet = ss.insertSheet('Users_Member');
  sheet.appendRow(['Email', 'Nama Lengkap', 'Role', 'Status', 'Tanggal Daftar']);
  
  sheet.appendRow(['arraazza.id@gmail.com', 'Arraazza Member', 'ANGGOTA', 'Aktif', '2026-01-15']);
  sheet.appendRow(['admin@arradigital.com', 'ARRA Admin', 'ADMIN', 'Aktif', '2026-01-01']);
  
  return sheet;
}
`;
}

export function generateIndexHtml(): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ARRA Digital - Portal Video Tutorial & Tools</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Font Family -->
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #f8fafc; }
    .bg-arra-blue { background: linear-gradient(135deg, #022068 0%, #0843a8 100%); }
  </style>
</head>
<body class="min-h-screen text-slate-800 pb-16">

  <!-- TOP HEADER -->
  <header class="bg-arra-blue text-white shadow-lg relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        
        <!-- Brand Logo -->
        <div class="flex items-center space-x-3">
          <div class="bg-yellow-400 text-slate-900 font-extrabold text-xl px-3 py-1 rounded-lg shadow-md tracking-wider">
            AD
          </div>
          <span class="text-2xl font-black tracking-tight text-white">ARRA Digital</span>
        </div>

        <!-- Realtime Clock -->
        <div class="bg-blue-900/60 backdrop-blur-md border border-blue-400/30 px-5 py-2 rounded-xl text-center shadow-inner">
          <div id="liveClock" class="text-xl font-extrabold text-yellow-300 font-mono tracking-widest">00:00:00</div>
          <div id="liveDate" class="text-xs text-blue-200">Selasa, 28 Juli 2026</div>
        </div>

        <!-- User Login Info -->
        <div id="userBadgeArea" class="flex items-center space-x-2 bg-blue-950/70 border border-blue-400/40 px-3 py-1.5 rounded-full">
          <span id="userEmailText" class="text-sm font-medium text-blue-100">Memuat status...</span>
          <span id="userRoleBadge" class="bg-blue-500 text-white text-xs px-2.5 py-0.5 rounded-full font-bold">ANGGOTA</span>
          <button onclick="openLoginModal()" class="ml-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs px-3 py-1 rounded-full font-bold transition">
            Ganti
          </button>
        </div>

      </div>

      <!-- Welcome Greeting Banner -->
      <div id="greetingBanner" class="mt-4 pt-3 border-t border-blue-400/20 text-center">
        <span class="inline-block bg-blue-900/80 border border-blue-300/30 text-yellow-300 text-sm font-semibold px-6 py-1.5 rounded-full shadow-sm">
          👋 Halo, <span id="greetingEmail">arraazza.id@gmail.com</span>! Selamat datang di Portal Akses.
        </span>
      </div>

    </div>
  </header>

  <!-- CATEGORY NAV TABS -->
  <nav class="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between overflow-x-auto py-2 gap-2" id="categoryNav">
        <button onclick="setCategory('Semua')" id="tab-Semua" class="tab-btn active px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2 border-2 border-blue-600 bg-blue-50 text-blue-700">
          <span>🌐 Semua</span>
          <span id="count-Semua" class="bg-blue-200 text-blue-800 text-xs px-2 py-0.5 rounded-full">0</span>
        </button>
        <button onclick="setCategory('Video Tutorial')" id="tab-Video Tutorial" class="tab-btn px-4 py-2 rounded-xl text-sm font-semibold flex items-center space-x-2 text-slate-600 hover:bg-slate-100">
          <span>📚 Video Tutorial</span>
          <span id="count-Video Tutorial" class="bg-slate-200 text-slate-700 text-xs px-2 py-0.5 rounded-full">0</span>
        </button>
        <button onclick="setCategory('Tools')" id="tab-Tools" class="tab-btn px-4 py-2 rounded-xl text-sm font-semibold flex items-center space-x-2 text-slate-600 hover:bg-slate-100">
          <span>🛠️ Tools</span>
          <span id="count-Tools" class="bg-slate-200 text-slate-700 text-xs px-2 py-0.5 rounded-full">0</span>
        </button>
        <button onclick="setCategory('Bonus')" id="tab-Bonus" class="tab-btn px-4 py-2 rounded-xl text-sm font-semibold flex items-center space-x-2 text-slate-600 hover:bg-slate-100">
          <span>🎁 Bonus</span>
          <span id="count-Bonus" class="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">0</span>
        </button>
      </div>
    </div>
  </nav>

  <!-- MAIN CONTAINER -->
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
    
    <!-- Title Section -->
    <div class="flex items-center justify-between mb-6">
      <h2 id="sectionTitle" class="text-2xl font-black text-slate-900 flex items-center space-x-2">
        <span>📚 Portal Materi & Video</span>
      </h2>
      <div id="itemTotalBadge" class="bg-yellow-400 text-slate-900 font-extrabold text-sm px-3 py-1 rounded-full shadow-sm">
        0 Item
      </div>
    </div>

    <!-- GRID ITEMS -->
    <div id="gridContainer" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Loading State -->
      <div class="col-span-full py-16 text-center">
        <div class="inline-block animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent"></div>
        <p class="mt-4 text-slate-500 font-medium">Memuat data dari Google Sheet...</p>
      </div>
    </div>

  </main>

  <!-- VIDEO MODAL -->
  <div id="videoModal" class="fixed inset-0 z-50 hidden bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl">
      <div class="p-4 bg-slate-900 text-white flex justify-between items-center">
        <h3 id="modalVideoTitle" class="font-bold text-lg truncate pr-4">Judul Video</h3>
        <button onclick="closeVideoModal()" class="text-slate-400 hover:text-white font-black text-xl px-2">✕</button>
      </div>
      <div class="aspect-video w-full bg-black">
        <iframe id="videoIframe" class="w-full h-full" src="" frameborder="0" allowfullscreen></iframe>
      </div>
      <div class="p-4 bg-slate-50 flex justify-between items-center">
        <p id="modalVideoDesc" class="text-sm text-slate-600">Deskripsi video tutorial</p>
        <button onclick="closeVideoModal()" class="bg-slate-800 text-white px-5 py-2 rounded-xl text-sm font-bold">Tutup</button>
      </div>
    </div>
  </div>

  <script>
    let currentCategory = 'Semua';
    let currentUser = { email: 'arraazza.id@gmail.com', name: 'Arraazza Member', role: 'ANGGOTA' };
    let allItems = [];

    // Realtime Clock
    function updateClock() {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('id-ID', { hour12: false });
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const dateStr = now.toLocaleDateString('id-ID', options);
      
      document.getElementById('liveClock').textContent = timeStr;
      document.getElementById('liveDate').textContent = dateStr;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // Init App
    window.onload = function() {
      loadUserData(currentUser.email);
      loadPortalItems();
    };

    function loadUserData(email) {
      document.getElementById('userEmailText').textContent = email;
      document.getElementById('greetingEmail').textContent = email;
      
      // Attempt GAS call if available
      if (typeof google !== 'undefined' && google.script && google.script.run) {
        google.script.run.withSuccessHandler(function(res) {
          if (res && res.success && res.isRegistered) {
            currentUser = res.user;
            document.getElementById('userRoleBadge').textContent = currentUser.role || 'ANGGOTA';
          }
        }).checkUserLogin(email);
      }
    }

    function loadPortalItems() {
      if (typeof google !== 'undefined' && google.script && google.script.run) {
        google.script.run.withSuccessHandler(function(res) {
          if (res && res.success) {
            allItems = res.items;
            renderGrid();
            updateCounts();
          }
        }).getPortalItems();
      } else {
        // Fallback demo data
        allItems = [
          { id: '1', title: 'TUTORIAL MEMBUAT APLIKASI WEB APP', category: 'Video Tutorial', type: 'video', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', badgeText: 'Terpopuler' },
          { id: '2', title: 'PRODUK DIGITAL SIAP JUAL', category: 'Bonus', type: 'link', url: 'https://google.com', badgeText: 'Bonus' },
          { id: '3', title: 'TOOL MEMBUAT PROMPT AI', category: 'Tools', type: 'link', url: 'https://google.com', badgeText: 'Tools' }
        ];
        renderGrid();
        updateCounts();
      }
    }

    function setCategory(cat) {
      currentCategory = cat;
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active', 'border-2', 'border-blue-600', 'bg-blue-50', 'text-blue-700');
        btn.classList.add('text-slate-600');
      });
      const activeTab = document.getElementById('tab-' + cat);
      if (activeTab) {
        activeTab.classList.add('active', 'border-2', 'border-blue-600', 'bg-blue-50', 'text-blue-700');
      }
      renderGrid();
    }

    function updateCounts() {
      const counts = {
        'Semua': allItems.length,
        'Video Tutorial': allItems.filter(i => i.category === 'Video Tutorial').length,
        'Tools': allItems.filter(i => i.category === 'Tools').length,
        'Bonus': allItems.filter(i => i.category === 'Bonus').length
      };
      
      for (let key in counts) {
        const el = document.getElementById('count-' + key);
        if (el) el.textContent = counts[key];
      }
    }

    function renderGrid() {
      const filtered = currentCategory === 'Semua' 
        ? allItems 
        : allItems.filter(i => i.category === currentCategory);

      document.getElementById('itemTotalBadge').textContent = filtered.length + ' Item';
      const container = document.getElementById('gridContainer');

      if (filtered.length === 0) {
        container.innerHTML = \`<div class="col-span-full py-12 text-center text-slate-400 font-medium">Belum ada item di kategori ini.</div>\`;
        return;
      }

      container.innerHTML = filtered.map(item => {
        if (item.type === 'video') {
          return \`
            <div class="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden flex flex-col hover:shadow-xl transition">
              <div class="relative aspect-video bg-slate-900 group cursor-pointer" onclick="playVideo('\${item.url}', '\${item.title}', '\${item.description || ''}')">
                <img src="\${item.thumbnailUrl || 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg'}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                <div class="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                  <div class="bg-yellow-400 text-slate-900 p-4 rounded-full shadow-lg font-black text-xl hover:scale-110 transition flex items-center justify-center">
                    ▶
                  </div>
                </div>
                <div class="absolute bottom-2 left-2 bg-slate-900/80 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                  Klik untuk putar
                </div>
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-center space-x-2 mb-2">
                    <span class="bg-blue-100 text-blue-700 text-xs px-2.5 py-0.5 rounded-full font-bold">📚 Video Tutorial</span>
                    <span class="bg-red-100 text-red-600 text-xs px-2.5 py-0.5 rounded-full font-bold">► YouTube</span>
                  </div>
                  <h3 class="font-black text-slate-900 text-base leading-snug mb-2">\${item.title}</h3>
                  <p class="text-xs text-slate-500 line-clamp-2">\${item.description || ''}</p>
                </div>
                <button onclick="playVideo('\${item.url}', '\${item.title}', '\${item.description || ''}')" class="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-sm transition">
                  Putar Video ↗
                </button>
              </div>
            </div>
          \`;
        } else {
          return \`
            <div class="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden flex flex-col hover:shadow-xl transition">
              <div class="aspect-[16/9] bg-gradient-to-br from-blue-900 to-blue-700 flex flex-col items-center justify-center text-white p-6 relative">
                <div class="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-2xl font-bold mb-2">
                  🔗
                </div>
                <span class="bg-white/20 backdrop-blur-md text-xs px-4 py-1 rounded-full font-bold uppercase tracking-wider">
                  LINK / WEBSITE
                </span>
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="bg-blue-100 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-bold">\${item.category}</span>
                    <span class="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full">🔗 Link</span>
                  </div>
                  <h3 class="font-black text-slate-900 text-base leading-snug mb-2">\${item.title}</h3>
                  <p class="text-xs text-slate-500 line-clamp-2 mb-3">\${item.description || ''}</p>
                </div>
                <a href="\${item.url}" target="_blank" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-sm text-center block transition">
                  Buka ↗
                </a>
              </div>
            </div>
          \`;
        }
      }).join('');
    }

    function playVideo(url, title, desc) {
      let youtubeId = '';
      if (url.includes('v=')) {
        youtubeId = url.split('v=')[1].split('&')[0];
      } else if (url.includes('youtu.be/')) {
        youtubeId = url.split('youtu.be/')[1].split('?')[0];
      }
      
      document.getElementById('modalVideoTitle').textContent = title;
      document.getElementById('modalVideoDesc').textContent = desc;
      document.getElementById('videoIframe').src = 'https://www.youtube.com/embed/' + youtubeId + '?autoplay=1';
      document.getElementById('videoModal').classList.remove('hidden');
    }

    function closeVideoModal() {
      document.getElementById('videoIframe').src = '';
      document.getElementById('videoModal').classList.add('hidden');
    }

    function openLoginModal() {
      const email = prompt('Masukkan Email Terdaftar Anda:', currentUser.email);
      if (email) {
        currentUser.email = email;
        loadUserData(email);
      }
    }
  </script>
</body>
</html>
`;
}

export function generateDatabaseSetupDoc(): string {
  return `# PANDUAN SETUP DATABASE GOOGLE SHEETS
  
Aplikasi **ARRA Digital Portal** menggunakan Google Spreadsheet sebagai database gratis & fleksibel.

---

### Langkah 1: Buat Spreadsheet Baru
1. Buka [Google Sheets](https://sheets.google.com)
2. Buat Spreadsheet Baru dengan judul: **Database ARRA Digital**

---

### Langkah 2: Buat 2 Sheet Utama

#### 1. Sheet Pertama: Nama Sheet -> \`Data_Portal\`
Buat header di Baris 1:
- A1: \`ID\`
- B1: \`Judul\`
- C1: \`Deskripsi\`
- D1: \`Kategori\`
- E1: \`Tipe\`
- F1: \`URL\`
- G1: \`Thumbnail\`
- H1: \`Badge\`
- I1: \`Role Akses\`
- J1: \`Tanggal\`
- K1: \`Hits\`

#### 2. Sheet Kedua: Nama Sheet -> \`Users_Member\`
Buat header di Baris 1:
- A1: \`Email\`
- B1: \`Nama Lengkap\`
- C1: \`Role\`
- D1: \`Status\`
- E1: \`Tanggal Daftar\`

*Isi data sampel pada Sheet \`Users_Member\`:*
- A2: \`arraazza.id@gmail.com\`
- B2: \`Arraazza Member\`
- C2: \`ANGGOTA\`
- D2: \`Aktif\`
- E2: \`2026-01-15\`

---

### Langkah 3: Pasang Script Google Apps Script
1. Di Google Sheet tersebut, klik menu **Ekstensi** -> **Apps Script**
2. Hapus semua isi di file \`Code.gs\` bawaan, ganti dengan kode dari tab **Code.gs**
3. Di sebelah kiri, klik tanda **+** -> pilih **HTML** -> beri nama \`Index\`
4. Salin semua isi kode dari tab **Index.html** ke file \`Index.html\` di Apps Script
5. Klik **Simpan** (ikon disket)

---

### Langkah 4: Deploy / Publikasikan Web App
1. Klik tombol **Terapkan** (Deploy) di sudut kanan atas -> **Terapkan baru** (New deployment)
2. Pilih jenis: **Aplikasi Web** (Web app)
3. **Deskripsi**: Portal ARRA Digital v1.0
4. **Jalankan sebagai**: *Saya* (Me)
5. **Siapa yang memiliki akses**: *Siapa saja* (Anyone)
6. Klik **Terapkan** (Deploy), berikan izin akses Google jika diminta.
7. Salin **URL Web App** yang dihasilkan. Web App Anda sudah SIAP digunakan!
`;
}
