// favorites.js — render favorites for favorites.html
(function(){
  // copy of videos data (source: app.js)
  const videos = [
  {
    id: 1,
    title: "Pengantar Multimedia System",
    lecturer: "Dr. Andi",
    category: "Multimedia System",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "1080p",
    duration: "15:20",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Pertemuan perdana mata kuliah Sistem Multimedia.",
    isRecent: true
  },
  {
    id: 2,
    title: "Kompresi Audio & Video",
    lecturer: "Prof. Sarah",
    category: "Multimedia System",
    prodi: "Teknik Informatika",
    format: "WebM",
    resolution: "720p",
    duration: "22:45",
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Mempelajari algoritma kompresi.",
    isRecent: true
  },
  {
    id: 3,
    title: "Machine Learning Basics",
    lecturer: "Dr. Budi",
    category: "Artificial Intelligence",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "1080p",
    duration: "30:10",
    thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "Pengantar dasar Artificial Intelligence.",
    isRecent: true
  },
  {
    id: 4,
    title: "Neural Networks Deep Dive",
    lecturer: "Dr. Budi",
    category: "Artificial Intelligence",
    prodi: "Teknik Informatika",
    format: "MKV",
    resolution: "4K",
    duration: "45:30",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "Pembahasan mendalam mengenai ANN.",
    isRecent: true
  },
  {
    id: 5,
    title: "Relational Database Design",
    lecturer: "Ms. Dewi",
    category: "Database System",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "1080p",
    duration: "20:15",
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Panduan praktis merancang database relasional.",
    isRecent: true
  },
  {
    id: 6,
    title: "NoSQL & Big Data Concepts",
    lecturer: "Mr. Eka",
    category: "Database System",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "1080p",
    duration: "18:00",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    description: "Mempelajari karakteristik arsitektur NoSQL.",
    isRecent: true
  },
  {
    id: 7,
    title: "React.js Fundamentals",
    lecturer: "Mr. Fajar",
    category: "Web Programming",
    prodi: "Teknik Informatika",
    format: "WebM",
    resolution: "1080p",
    duration: "35:20",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Pengenalan React.js.",
    isRecent: false
  },
  {
    id: 8,
    title: "RESTful API & Node.js",
    lecturer: "Ms. Gina",
    category: "Web Programming",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "720p",
    duration: "28:45",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Mempelajari backend service.",
    isRecent: false
  },
  {
    id: 9,
    title: "OSI Model & TCP/IP",
    lecturer: "Dr. Hadi",
    category: "Computer Network",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "1080p",
    duration: "25:30",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "Membedah arsitektur jaringan komputer.",
    isRecent: false
  },
  {
    id: 10,
    title: "Subnetting & Routing",
    lecturer: "Dr. Hadi",
    category: "Computer Network",
    prodi: "Teknik Informatika",
    format: "AVI",
    resolution: "480p",
    duration: "19:10",
    thumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "Latihan praktis membagi jaringan komputer.",
    isRecent: false
  },
  {
    id: 11,
    title: "Process Management & Threads",
    lecturer: "Prof. Ira",
    category: "Operating System",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "1080p",
    duration: "33:00",
    thumbnail: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Membahas bagaimana Sistem Operasi menjadwalkan proses dan threads pada CPU.",
    isRecent: false
  },
  {
    id: 12,
    title: "Memory Allocation & Virtual Memory",
    lecturer: "Prof. Ira",
    category: "Operating System",
    prodi: "Teknik Informatika",
    format: "MP4",
    resolution: "1080p",
    duration: "26:40",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    description: "Membedah manajemen memori fisik oleh Sistem Operasi.",
    isRecent: false
  },
  {
    id: 13,
    title: "Dasar Termodinamika Teknik",
    lecturer: "Dr. Bambang",
    category: "Termodinamika",
    prodi: "Teknik Mesin",
    format: "MP4",
    resolution: "1080p",
    duration: "18:45",
    thumbnail: "https://images.unsplash.com/photo-1537462715879-360eeb61a0bc?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Mempelajari hukum termodinamika ke-1 dan ke-2 serta aplikasinya dalam mesin industri.",
    isRecent: true
  },
  {
    id: 14,
    title: "Pengantar Rekayasa Ergonomi",
    lecturer: "Dr. Rina",
    category: "Ergonomi",
    prodi: "Teknik Industri",
    format: "MP4",
    resolution: "1080p",
    duration: "20:30",
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Bagaimana merancang lingkungan kerja yang aman dan nyaman berdasarkan antropometri manusia.",
    isRecent: true
  },
  {
    id: 15,
    title: "Pengantar Mekanika Tanah",
    lecturer: "Dr. Lukman",
    category: "Mekanika Tanah",
    prodi: "Teknik Sipil",
    format: "MP4",
    resolution: "1080p",
    duration: "25:15",
    thumbnail: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "Pemahaman sifat fisik tanah dan parameter kekuatannya untuk stabilitas fondasi bangunan.",
    isRecent: true
  },
  {
    id: 16,
    title: "Analisis Rangkaian DC & AC",
    lecturer: "Prof. Yusuf",
    category: "Rangkaian Elektrik",
    prodi: "Teknik Elektro",
    format: "MP4",
    resolution: "1080p",
    duration: "22:10",
    thumbnail: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "Analisis dasar hukum Kirchhoff, rangkaian seri-paralel, serta konsep impedansi pada arus bolak-balik.",
    isRecent: false
  },
  {
    id: 17,
    title: "Prinsip-Prinsip Manajemen Keuangan",
    lecturer: "Dr. Hani",
    category: "Manajemen Keuangan",
    prodi: "Manajemen",
    format: "MP4",
    resolution: "1080p",
    duration: "16:50",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Konsep time value of money, analisis rasio keuangan, serta perencanaan modal bagi perusahaan.",
    isRecent: false
  },
  {
    id: 18,
    title: "Strategi Digital Marketing",
    lecturer: "Ms. Nia",
    category: "Digital Marketing",
    prodi: "Bisnis Digital",
    format: "MP4",
    resolution: "1080p",
    duration: "19:20",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    description: "Pemanfaatan SEO, SEM, social media marketing, dan analytics untuk meningkatkan penjualan produk digital.",
    isRecent: false
  },
  {
    id: 19,
    title: "Pengantar Farmakologi Dasar",
    lecturer: "Dr. Sarah",
    category: "Farmakologi",
    prodi: "Farmasi",
    format: "MP4",
    resolution: "1080p",
    duration: "21:30",
    thumbnail: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Dasar-dasar absorpsi, distribusi, metabolisme, dan ekskresi obat dalam tubuh manusia.",
    isRecent: false
  }
];

  const favKey = 'jgu_favorites';
  const favoritesListEl = document.getElementById('favorites-list');
  const profileEmailEl = document.getElementById('profile-email');
  const profileNameEl = document.getElementById('profile-name');
  const profileFavCountEl = document.getElementById('profile-fav-count');
  const avatarEl = document.getElementById('profile-avatar');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');

  function getFavorites() {
    try { return JSON.parse(localStorage.getItem(favKey) || '[]'); } catch(e) { return []; }
  }
  function saveFavorites(arr) { localStorage.setItem(favKey, JSON.stringify(arr)); }

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 2200);
  }

  function renderEmpty() {
    if (!favoritesListEl) return;
    favoritesListEl.innerHTML = '<div class="text-sm text-slate-500">Belum ada favorite. Tandai video untuk menyimpannya di sini.</div>';
  }

  function renderFavorites() {
    if (!favoritesListEl) return;
    const favIds = getFavorites();
    profileFavCountEl.textContent = `${favIds.length} video`;
    if (favIds.length === 0) {
      renderEmpty();
      return;
    }
    const items = favIds.map(id => videos.find(v => v.id === id)).filter(Boolean);
    if (items.length === 0) { renderEmpty(); return; }

    favoritesListEl.innerHTML = items.map(v => `
      <div class="group flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition">
        <a href="watch.html?id=${v.id}" class="flex items-center gap-3 flex-1">
          <img src="${v.thumbnail}" alt="${escapeHtml(v.title)}" class="w-28 h-16 object-cover rounded-md flex-shrink-0">
          <div class="flex-1">
            <div class="text-sm font-semibold text-slate-900">${escapeHtml(v.title)}</div>
            <div class="text-xs text-slate-500 mt-1">${escapeHtml(v.lecturer)} • ${escapeHtml(v.prodi)} • ${escapeHtml(v.duration)}</div>
          </div>
        </a>
        <div class="flex-shrink-0">
          <button data-id="${v.id}" type="button" class="remove-fav px-3 py-1 rounded-xl bg-jgu-red hover:bg-jgu-red-hover text-white text-sm font-semibold">Hapus</button>
        </div>
      </div>
    `).join('');

    // bind remove buttons to show confirmation modal
    document.querySelectorAll('.remove-fav').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = Number(btn.getAttribute('data-id'));
        showDeleteModal(id);
      });
    });
  }

  function removeFavorite(id) {
    const favs = getFavorites().filter(i => i !== id);
    saveFavorites(favs);
    renderFavorites();
    showToast('Favorite dihapus');
  }

  // Deletion modal handlers
  const deleteModal = document.getElementById('fav-delete-modal');
  const deleteConfirmBtn = document.getElementById('fav-delete-confirm');
  const deleteCancelBtn = document.getElementById('fav-delete-cancel');
  let pendingDeleteId = null;

  function showDeleteModal(id) {
    pendingDeleteId = id;
    if (!deleteModal) {
      // fallback: remove immediately
      removeFavorite(id);
      return;
    }
    deleteModal.classList.remove('hidden');
    requestAnimationFrame(() => deleteModal.classList.add('modal-active'));
  }

  function closeDeleteModal() {
    if (!deleteModal) return;
    deleteModal.classList.remove('modal-active');
    setTimeout(() => deleteModal.classList.add('hidden'), 300);
    pendingDeleteId = null;
  }

  if (deleteConfirmBtn) {
    deleteConfirmBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (pendingDeleteId !== null) removeFavorite(pendingDeleteId);
      closeDeleteModal();
    });
  }
  if (deleteCancelBtn) {
    deleteCancelBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeDeleteModal();
    });
  }
  if (deleteModal) {
    deleteModal.addEventListener('click', (e) => { if (e.target === deleteModal) closeDeleteModal(); });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>'"]/g, function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m];});
  }

  function initProfileArea() {
    const email = sessionStorage.getItem('jgu_user_email') || '';
    const loggedIn = sessionStorage.getItem('jgu_is_logged_in') === 'true';
    if (!loggedIn) {
      // redirect to home
      window.location.href = 'index.html';
      return false;
    }
    if (profileEmailEl) profileEmailEl.textContent = email;
    if (profileNameEl) profileNameEl.textContent = sessionStorage.getItem('jgu_user_name') || 'Pengguna JGU';
    if (avatarEl) avatarEl.src = sessionStorage.getItem('jgu_user_avatar') || 'assets/USER.jpg';
    return true;
  }

  function init() {
    if (!initProfileArea()) return;
    renderFavorites();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

})();
