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
    videoUrl: "https://www.youtube.com/watch?v=WVHkR3w47pY",
    description: "Pertemuan perdana mata kuliah Sistem Multimedia. Membahas fundamental dari teks, audio, gambar, video, dan bagaimana elemen tersebut diintegrasikan dalam sistem digital modern serta tantangan transmisi datanya.",
    uploadDate: "2024-08-01",
    keywords: ["multimedia","sistem multimedia","pengantar","audio","video","pengenalan","media","digital"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=W8Fj_gUoI_E",
    description: "Mempelajari algoritma kompresi lossless dan lossy pada file audio dan video, termasuk penjelasan format standar seperti MP3, AAC, H.264, H.265, dan WebM serta teknik encoding bandwidth-efficient.",
    uploadDate: "2024-07-20",
    keywords: ["kompresi","audio","video","codec","h264","h265","bandwidth","encoding"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=IpGxLWOIZy4",
    description: "Pengantar dasar Artificial Intelligence dengan fokus pada Machine Learning. Menjelaskan perbedaan Supervised, Unsupervised, dan Reinforcement Learning, serta contoh penerapannya dalam kehidupan sehari-hari.",
    uploadDate: "2024-06-10",
    keywords: ["machine learning","ai","supervised","unsupervised","classification","regression","model","python"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=aircAruvnKk",
    description: "Pembahasan mendalam mengenai Artificial Neural Networks (ANN). Menelusuri proses feedforward, backpropagation, activation functions, optimasi loss, dan implementasi arsitektur multi-layer perceptron.",
    uploadDate: "2024-05-12",
    keywords: ["neural networks","deep learning","backpropagation","activation","optimizer","tensorflow","pytorch"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=3cBIkG1wPzo",
    description: "Panduan praktis merancang database relasional yang efisien. Membahas Entity-Relationship Diagram (ERD), normalisasi 1NF, 2NF, 3NF, BCNF, serta cara merancang primary keys dan foreign keys yang optimal.",
    uploadDate: "2024-04-03",
    keywords: ["database","relational","erd","normalisasi","sql","primary key","foreign key","schema"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=qI_g07C_Q5I",
    description: "Mempelajari karakteristik arsitektur NoSQL (Document-based, Key-Value, Column-family, Graph) dan bagaimana sistem Big Data memanfaatkan database non-relasional untuk penanganan volume data berskala besar.",
    uploadDate: "2024-03-18",
    keywords: ["NoSQL","big data","document-db","key-value","cassandra","mongodb","hadoop","spark"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=Ke90Tje7VS0",
    description: "Pengenalan React.js sebagai framework modern web. Mempelajari konsep JSX, Components, Props, State, React Hooks (useState & useEffect), serta cara merancang UI web yang dinamis dan responsive.",
    uploadDate: "2024-02-02",
    keywords: ["react","javascript","frontend","hooks","jsx","components","state","props"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=vjf774y652I",
    description: "Mempelajari cara membangun backend service menggunakan Node.js dan Express framework. Membahas arsitektur REST, routing, middleware, request/response cycle, serta integrasi database.",
    uploadDate: "2024-01-15",
    keywords: ["api","nodejs","express","rest","http","routing","middleware","json"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=vv4y_uOneC0",
    description: "Membedah arsitektur jaringan komputer menggunakan model referensi 7-Layer OSI dan model praktis TCP/IP stack. Membahas fungsi masing-masing layer serta protokol utama seperti IP, TCP, UDP, dan HTTP.",
    uploadDate: "2023-12-10",
    keywords: ["networking","osi","tcpip","protocols","ip","tcp","udp","routing"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=S7EGm58L5Qk",
    description: "Latihan praktis membagi jaringan komputer menggunakan teknik subnetting Classless Inter-Domain Routing (CIDR) dan Variable Length Subnet Mask (VLSM), serta prinsip static & dynamic routing.",
    uploadDate: "2023-11-02",
    keywords: ["subnetting","routing","cidr","vlsm","ip addressing","netmask","allocation","prefix"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=4rLW7zg21gI",
    description: "Membahas bagaimana Sistem Operasi menjadwalkan proses and threads pada CPU. Menelusuri algoritma penjadwalan (FIFO, SJF, Round Robin), concurrency issues, race conditions, dan deadlock.",
    uploadDate: "2023-09-25",
    keywords: ["os","process","threads","scheduling","concurrency","deadlock","mutex","cpu"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=26QPDBe-qAE",
    description: "Membedah manajemen memori fisik oleh Sistem Operasi, konsep Virtual Memory, paging, segmentasi, fragmentasi internal/eksternal, serta algoritma page replacement seperti LRU dan FIFO.",
    uploadDate: "2023-08-14",
    keywords: ["memory","virtual memory","paging","lrualg","swapping","allocation","pages","frames"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=5_TlhreepW0",
    description: "Mempelajari hukum termodinamika ke-1 dan ke-2 serta aplikasinya dalam mesin industri.",
    uploadDate: "2024-05-10",
    keywords: ["termodinamika","teknik mesin","mesin","hukum termodinamika","industri"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=cM-N5N8E6oE",
    description: "Bagaimana merancang lingkungan kerja yang aman dan nyaman berdasarkan antropometri manusia.",
    uploadDate: "2024-06-15",
    keywords: ["ergonomi","rekayasa","teknik industri","kerja","antropometri"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=l_a6aYt99cM",
    description: "Pemahaman sifat fisik tanah dan parameter kekuatannya untuk stabilitas fondasi bangunan.",
    uploadDate: "2024-07-02",
    keywords: ["mekanika tanah","tanah","teknik sipil","fondasi","bangunan"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=9gM_T9y4Kms",
    description: "Analisis dasar hukum Kirchhoff, rangkaian seri-paralel, serta konsep impedansi pada arus bolak-balik.",
    uploadDate: "2024-04-18",
    keywords: ["rangkaian elektrik","elektro","kirchhoff","arus","dc","ac"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=p4vWsc6Lp40",
    description: "Konsep time value of money, analisis rasio keuangan, serta perencanaan modal bagi perusahaan.",
    uploadDate: "2024-03-25",
    keywords: ["keuangan","manajemen","modal","perusahaan","rasio keuangan"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=h93U_S2d9rM",
    description: "Pemanfaatan SEO, SEM, social media marketing, dan analytics untuk meningkatkan penjualan produk digital.",
    uploadDate: "2024-02-12",
    keywords: ["digital marketing","marketing","bisnis","digital","seo","sem"],
    access: "Public",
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
    videoUrl: "https://www.youtube.com/watch?v=KzK9F2x1uOQ",
    description: "Dasar-dasar absorpsi, distribusi, metabolisme, dan ekskresi obat dalam tubuh manusia.",
    uploadDate: "2024-01-22",
    keywords: ["farmakologi","obat","farmasi","absorpsi","metabolisme"],
    access: "Public",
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
