// JGU Video Repository Data & Logic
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Membahas bagaimana Sistem Operasi menjadwalkan proses dan threads pada CPU. Menelusuri algoritma penjadwalan (FIFO, SJF, Round Robin), concurrency issues, race conditions, dan deadlock.",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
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
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Dasar-dasar absorpsi, distribusi, metabolisme, dan ekskresi obat dalam tubuh manusia.",
    uploadDate: "2024-01-22",
    keywords: ["farmakologi","obat","farmasi","absorpsi","metabolisme"],
    access: "Public",
    isRecent: false
  }
];

// App State
let activeProdi = "All";
let activeCategory = "All";
let searchQuery = "";
let isLoggedIn = sessionStorage.getItem("jgu_is_logged_in") === "true";
let loggedInEmail = sessionStorage.getItem("jgu_user_email") || "";

// DOM Elements
const searchInput = document.getElementById("search-input");
const prodiContainer = document.getElementById("prodi-container");
const categoriesSection = document.getElementById("categories-section");
const categoryContainer = document.getElementById("category-container");
const recentGrid = document.getElementById("recent-grid");
const allGrid = document.getElementById("all-grid");
const recentSection = document.getElementById("recent-section");
const allSection = document.getElementById("all-section");
const noResults = document.getElementById("no-results");

// Login Modal DOM
const loginModal = document.getElementById("login-modal");
let loginBtn = document.getElementById("login-btn");
const closeLoginBtn = document.getElementById("close-login");
const loginForm = document.getElementById("login-form");
const authArea = document.getElementById("auth-area");
const logoutModal = document.getElementById('logout-modal');
const logoutConfirmBtn = document.getElementById('logout-confirm');
const logoutCancelBtn = document.getElementById('logout-cancel');

// Toast elements
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toast-text");

// Favorites storage key
const favKey = 'jgu_favorites';

function getFavorites() {
  try { return JSON.parse(localStorage.getItem(favKey) || '[]'); } catch (e) { return []; }
}
function saveFavorites(list) { try { localStorage.setItem(favKey, JSON.stringify(list)); } catch(e){} }
function isFavorite(id) { return getFavorites().indexOf(id) !== -1; }
function toggleFavorite(id) {
  const list = getFavorites();
  const idx = list.indexOf(id);
  if (idx === -1) list.push(id); else list.splice(idx,1);
  saveFavorites(list);
  return list;
}

// Clear all user-scoped data on logout (keys starting with 'jgu_')
function clearUserData() {
  try {
    Object.keys(localStorage).forEach(k => {
      if (k && k.indexOf('jgu_') === 0) localStorage.removeItem(k);
    });
  } catch (e) { /* ignore */ }
  try {
    Object.keys(sessionStorage).forEach(k => {
      if (k && k.indexOf('jgu_') === 0) sessionStorage.removeItem(k);
    });
  } catch (e) { /* ignore */ }
}

// Prodi List & Categories mapping
const prodiList = [
  "All",
  "Teknik Informatika",
  "Teknik Mesin",
  "Teknik Industri",
  "Teknik Sipil",
  "Teknik Elektro",
  "Manajemen",
  "Bisnis Digital",
  "Farmasi"
];

const prodiCategories = {
  "Teknik Informatika": [
    "Multimedia System",
    "Artificial Intelligence",
    "Database System",
    "Web Programming",
    "Computer Network",
    "Operating System"
  ],
  "Teknik Mesin": [
    "Termodinamika",
    "Gambar Teknik"
  ],
  "Teknik Industri": [
    "Ergonomi"
  ],
  "Teknik Sipil": [
    "Mekanika Tanah"
  ],
  "Teknik Elektro": [
    "Rangkaian Elektrik"
  ],
  "Manajemen": [
    "Manajemen Keuangan"
  ],
  "Bisnis Digital": [
    "Digital Marketing"
  ],
  "Farmasi": [
    "Farmakologi"
  ]
};

// Initialize Application
function init() {
  renderProdi();
  renderCategories();
  // if URL contains a search query param `q`, prefill search and render filtered results
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q') || params.get('search') || '';
    if (q && searchInput) {
      searchQuery = q;
      searchInput.value = q;
    }
  } catch (e) { /* ignore URL parsing issues */ }

  renderVideos();
  setupEventListeners();
}

// Render Prodi Pills
function renderProdi() {
  if (!prodiContainer) return;
  prodiContainer.innerHTML = "";
  prodiList.forEach(prodi => {
    const pill = document.createElement("button");
    pill.className = `pill-tab px-4 py-2 rounded-full border text-sm font-medium transition-all flex-shrink-0 ${
      activeProdi === prodi
        ? "bg-rose-600 text-white border-rose-600 shadow-sm"
        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
    }`;
    pill.textContent = prodi === "All" ? "Semua Prodi" : prodi;
    pill.addEventListener("click", () => {
      activeProdi = prodi;
      activeCategory = "All";
      
      if (activeProdi === "All") {
        if (categoriesSection) categoriesSection.classList.add("hidden");
      } else {
        if (categoriesSection) {
          categoriesSection.classList.remove("hidden");
          renderCategories();
        }
      }
      
      renderProdi();
      renderVideos();
    });
    prodiContainer.appendChild(pill);
  });
}

// Render Category Pills
function renderCategories() {
  if (!categoryContainer) return;
  categoryContainer.innerHTML = "";
  
  if (activeProdi === "All") {
    return;
  }
  
  const currentCategories = ["All", ...(prodiCategories[activeProdi] || [])];
  currentCategories.forEach(category => {
    const pill = document.createElement("button");
    pill.className = `pill-tab px-4 py-2 rounded-full border text-sm font-medium transition-all flex-shrink-0 ${
      activeCategory === category
        ? "bg-rose-600 text-white border-rose-600 shadow-sm"
        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
    }`;
    pill.textContent = category;
    pill.addEventListener("click", () => {
      activeCategory = category;
      renderCategories();
      renderVideos();
    });
    categoryContainer.appendChild(pill);
  });
}

// Helper: Match items based on current search & select filters
function getFilteredVideos() {
  return videos.filter(video => {
    // 1. Prodi Filter
    if (activeProdi !== "All" && video.prodi !== activeProdi) {
      return false;
    }
    
    // 2. Category Filter
    if (activeCategory !== "All" && video.category !== activeCategory) {
      return false;
    }
    
    // 2. Search query matching Title, Lecturer, Category, Format, or Resolution
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const matchTitle = video.title.toLowerCase().includes(query);
      const matchLecturer = video.lecturer.toLowerCase().includes(query);
      const matchCategory = video.category.toLowerCase().includes(query);
      const matchFormat = video.format.toLowerCase().includes(query);
      const matchResolution = video.resolution.toLowerCase().includes(query);
      const matchUpload = (video.uploadDate || '').toString().toLowerCase().includes(query);
      const matchAccess = (video.access || '').toString().toLowerCase().includes(query);
      const kwStr = (Array.isArray(video.keywords) ? video.keywords.join(' ') : (video.keywords || '')).toLowerCase();
      const tagStr = (Array.isArray(video.tags) ? video.tags.join(' ') : (video.tags || '')).toLowerCase();
      const matchKeywords = kwStr.includes(query) || tagStr.includes(query);
      return matchTitle || matchLecturer || matchCategory || matchFormat || matchResolution || matchUpload || matchAccess || matchKeywords;
    }
    
    return true;
  });
}

// Render Videos to Grid
function renderVideos() {
  const filtered = getFilteredVideos();
  
  // Show / Hide "No Results" message
  if (filtered.length === 0) {
    noResults.classList.remove("hidden");
    recentSection.classList.add("hidden");
    allSection.classList.add("hidden");
    return;
  }
  noResults.classList.add("hidden");
  
  // Separate into "Recent" and "All"
  const recentVideos = filtered.filter(v => v.isRecent);
  const otherVideos = filtered.filter(v => !v.isRecent);
  
  // Render Recent Videos
  if (recentVideos.length > 0) {
    recentSection.classList.remove("hidden");
    recentGrid.innerHTML = recentVideos.map(video => createVideoCardHTML(video)).join("");
  } else {
    recentSection.classList.add("hidden");
  }
  
  // Render Other/All Videos
  if (otherVideos.length > 0) {
    allSection.classList.remove("hidden");
    allGrid.innerHTML = otherVideos.map(video => createVideoCardHTML(video)).join("");
  } else {
    allSection.classList.add("hidden");
  }

  // bind favorite buttons after rendering
  bindFavoriteButtons();
}

// Generate HTML string for individual video card
function createVideoCardHTML(video) {
  return `
    <a href="watch.html?id=${video.id}&v=2" class="video-card bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer relative">
      <!-- Thumbnail Wrapper -->
      <div class="thumbnail-wrapper relative pt-[56.25%] bg-slate-900">
        <!-- Favorite Star -->
        <button type="button" data-id="${video.id}" class="fav-star absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
          <svg class="w-5 h-5 text-slate-300" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .587l3.668 7.431L23.6 9.75l-5.6 5.458L19.335 24 12 20.201 4.665 24l1.335-8.792L.4 9.75l7.932-1.732L12 .587z"/></svg>
        </button>
        <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail-img absolute inset-0 w-full h-full object-cover">
        
        <!-- Hover Overlay -->
        <div class="play-overlay absolute inset-0 flex items-center justify-center">
          <div class="w-12 h-12 rounded-full bg-rose-600 flex items-center justify-center text-white transform scale-90 hover:scale-100 transition-transform shadow-lg">
            <svg class="w-6 h-6 fill-current translate-x-[2px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>

        <!-- Resolution Badge (Top Left) -->
        <span class="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5 rounded shadow">
          ${video.resolution}
        </span>
        
        <!-- Duration Badge (Bottom Right) -->
        <span class="absolute bottom-3 right-3 bg-slate-950/80 text-white text-[11px] font-semibold px-2 py-0.5 rounded tracking-wide">
          ${video.duration}
        </span>
      </div>
      
      <!-- Content Details -->
      <div class="p-5 flex flex-col flex-grow justify-between">
        <div>
          <!-- Video Title -->
          <h3 class="text-slate-900 font-bold text-base leading-snug line-clamp-2 hover:text-rose-600 transition-colors mb-2">
            ${video.title}
          </h3>
          
          <!-- Lecturer & Jurusan Details -->
          <div class="flex items-center text-slate-500 text-sm mb-4 flex-wrap gap-y-1">
            <div class="flex items-center">
              <svg class="w-4 h-4 mr-1.5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <span>${video.lecturer}</span>
            </div>
            <span class="mx-2 text-slate-300">•</span>
            <span class="text-[11px] font-semibold px-2 py-0.5 bg-rose-50 text-rose-600 rounded-md border border-rose-100">${video.prodi}</span>
          </div>
        </div>
        
        <!-- Badges Bottom -->
        <div class="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
          <!-- Category Badge -->
          <span class="bg-slate-50 text-slate-600 border border-slate-100 text-[11px] font-medium px-2 py-1 rounded">
            ${video.category}
          </span>
          <!-- Format File Badge -->
          <span class="bg-slate-100 text-slate-500 text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wider">
            ${video.format}
          </span>
        </div>
      </div>
    </a>
  `;
}

function bindFavoriteButtons() {
  document.querySelectorAll('.fav-star').forEach(btn => {
    const id = Number(btn.getAttribute('data-id'));
    updateStarUI(btn, id);
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (sessionStorage.getItem('jgu_is_logged_in') !== 'true') {
        openLoginModal();
        showToast('Login untuk menandai favorite');
        return;
      }
      const list = toggleFavorite(id);
      // update all stars for that id
      document.querySelectorAll(`.fav-star[data-id="${id}"]`).forEach(b => updateStarUI(b, id));
      // animate star briefly
      document.querySelectorAll(`.fav-star[data-id="${id}"]`).forEach(b => {
        b.classList.add('fav-animate');
        setTimeout(() => b.classList.remove('fav-animate'), 420);
      });
      showToast(list.indexOf(id) !== -1 ? 'Ditambahkan ke favorite' : 'Dihapus dari favorite');
    });
  });
}

function updateStarUI(btn, id) {
  const fav = isFavorite(id);
  const svg = btn.querySelector('svg');
  if (!svg) return;
  if (fav) {
    svg.classList.remove('text-amber-400');
    svg.classList.remove('text-slate-300');
    svg.classList.add('text-amber-500');
    btn.classList.add('bg-amber-50');
  } else {
    svg.classList.remove('text-amber-500');
    svg.classList.add('text-slate-300');
    btn.classList.remove('bg-amber-50');
  }
}

// Show Toast message
function showToast(message) {
  toastMsg.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

function renderLoginArea() {
  if (!authArea) return;
  if (isLoggedIn) {
    authArea.innerHTML = `
      <div class="relative">
        <button id="auth-menu-btn" class="p-2 rounded-lg hover:bg-slate-100 focus:outline-none" aria-label="Open user menu">
          <svg class="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        <div id="auth-menu" class="hidden absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg py-2 z-50">
          <button id="menu-profile-btn" class="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-semibold">
            <svg class="w-4 h-4 inline-block mr-2 text-slate-600" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" d="M5.121 17.804A9 9 0 1118.88 6.196 9 9 0 015.12 17.804zM15 11a3 3 0 11-6 0 3 3 0 016 0zM12 14v2"></path></svg>
            Profil
          </button>
          <button id="menu-fav-btn" class="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-semibold">
            <svg class="w-4 h-4 inline-block mr-2 text-amber-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .587l3.668 7.431L23.6 9.75l-5.6 5.458L19.335 24 12 20.201 4.665 24l1.335-8.792L.4 9.75l7.932-1.732L12 .587z"/></svg>
            Favorite
          </button>
          <div class="border-t border-slate-100 my-1"></div>
          <button id="menu-logout-btn" class="w-full text-left px-4 py-2 text-sm text-jgu-red hover:bg-slate-50 font-semibold">
            <svg class="w-4 h-4 inline-block mr-2 text-jgu-red" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4m6 0h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M16 7l-5 5 5 5"/></svg>
            Logout
          </button>
        </div>
      </div>
    `;
    loginBtn = null;
    bindAuthMenu();
  } else {
    authArea.innerHTML = `
      <div class="relative">
        <button id="auth-menu-btn" class="p-2 rounded-lg hover:bg-slate-100 focus:outline-none" aria-label="Open menu">
          <svg class="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        <div id="auth-menu" class="hidden absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg py-2 z-50">
          <button id="menu-profile-btn" class="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-semibold">
            <svg class="w-4 h-4 inline-block mr-2 text-slate-600" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" d="M5.121 17.804A9 9 0 1118.88 6.196 9 9 0 015.12 17.804zM15 11a3 3 0 11-6 0 3 3 0 016 0zM12 14v2"></path></svg>
            Profil
          </button>
          <button id="menu-fav-btn" class="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-semibold">
            <svg class="w-4 h-4 inline-block mr-2 text-amber-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .587l3.668 7.431L23.6 9.75l-5.6 5.458L19.335 24 12 20.201 4.665 24l1.335-8.792L.4 9.75l7.932-1.732L12 .587z"/></svg>
            Favorite
          </button>
          <div class="border-t border-slate-100 my-1"></div>
          <button id="menu-login-btn" class="w-full text-left px-4 py-2 text-sm text-jgu-red hover:bg-slate-50 font-semibold">
            <svg class="w-4 h-4 inline-block mr-2 text-jgu-red" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12H3m12 0l-4-4m4 4l-4 4M21 12v6a2 2 0 01-2 2H7"/></svg>
            Login
          </button>
        </div>
      </div>
    `;
    // re-query and bind menu button
    loginBtn = document.getElementById("login-btn");
    bindAuthMenu();
  }
}

function bindAuthMenu() {
  const menuBtn = document.getElementById('auth-menu-btn');
  const menu = document.getElementById('auth-menu');
  if (!menuBtn || !menu) return;

  function toggleMenu(e) {
    e.stopPropagation();
    menu.classList.toggle('hidden');
  }

  menuBtn.addEventListener('click', toggleMenu);

  // menu actions
  const loginItem = document.getElementById('menu-login-btn');
  if (loginItem) loginItem.addEventListener('click', (e) => { e.stopPropagation(); openLoginModal(); menu.classList.add('hidden'); });

  const profileItem = document.getElementById('menu-profile-btn');
  if (profileItem) profileItem.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.add('hidden');
    if (!isLoggedIn) {
      openLoginModal();
    } else {
      // navigate to profile view
      location.href = 'profile.html';
    }
  });

  const favItem = document.getElementById('menu-fav-btn');
  if (favItem) favItem.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.add('hidden');
    if (!isLoggedIn) {
      openLoginModal();
    } else {
      showToast('Membuka favorite Anda');
      location.href = 'favorites.html';
    }
  });
  const logoutItem = document.getElementById('menu-logout-btn');
  if (logoutItem) logoutItem.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.add('hidden');
    // open confirmation modal instead of immediate logout
    openLogoutModal();
  });


function openLogoutModal() {
  if (!logoutModal) return;
  logoutModal.classList.remove('hidden');
  requestAnimationFrame(() => logoutModal.classList.add('modal-active'));
}

function closeLogoutModal() {
  if (!logoutModal) return;
  logoutModal.classList.remove('modal-active');
  setTimeout(() => logoutModal.classList.add('hidden'), 300);
}

// Expose global handlers as a fallback for inline onclick attributes
window.onLogoutConfirm = function() {
  // perform logout
  // clear user data and logout
  clearUserData();
  isLoggedIn = false;
  loggedInEmail = '';
  renderLoginArea();
  closeLogoutModal();
  showToast('Logged out');
  // redirect to home after a short delay to reflect cleared state
  setTimeout(() => { location.href = 'index.html'; }, 350);
};

window.onLogoutCancel = function() {
  closeLogoutModal();
};
  // close on outside click
  document.addEventListener('click', (ev) => {
    if (!menu.classList.contains('hidden')) {
      // if click is outside menu and button
      if (!menu.contains(ev.target) && !menuBtn.contains(ev.target)) {
        menu.classList.add('hidden');
      }
    }
  });
}

function openLoginModal() {
  if (!loginModal) return;
  loginModal.classList.remove("hidden");
  requestAnimationFrame(() => {
    loginModal.classList.add("modal-active");
  });
}

function closeLoginModal() {
  if (!loginModal) return;
  loginModal.classList.remove("modal-active");
  setTimeout(() => {
    loginModal.classList.add("hidden");
  }, 300);
}

// Event Listeners Setup
function setupEventListeners() {
  renderLoginArea();

  // Real-time Search Input
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderVideos();
  });

  // Login Modal Events (login button may be dynamically created)
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      openLoginModal();
    });
  }

  closeLoginBtn.addEventListener("click", () => {
    closeLoginModal();
  });

  loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) {
      closeLoginModal();
    }
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("login-email").value;
    isLoggedIn = true;
    loggedInEmail = email;
    sessionStorage.setItem("jgu_is_logged_in", "true");
    sessionStorage.setItem("jgu_user_email", loggedInEmail);
    renderLoginArea();
    closeLoginModal();
    showToast(`Welcome back, User (${email})!`);
  });

  // Logout modal buttons
  if (logoutCancelBtn) {
    logoutCancelBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLogoutModal();
    });
  }
  if (logoutConfirmBtn) {
    logoutConfirmBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      // clear user data and perform logout
      clearUserData();
      isLoggedIn = false;
      loggedInEmail = '';
      renderLoginArea();
      closeLogoutModal();
      showToast('Logged out');
      setTimeout(() => { location.href = 'index.html'; }, 350);
    });
  }

  if (logoutModal) {
    logoutModal.addEventListener('click', (e) => {
      if (e.target === logoutModal) closeLogoutModal();
    });
  }
  // Navbar active state + smooth navigation
  const navLinks = document.querySelectorAll('header nav a');
  function setActiveNavByHref(href) {
    navLinks.forEach(l => {
      if (l.getAttribute('href') === href) {
        l.classList.add('active-nav');
        l.classList.add('text-jgu-red');
      } else {
        l.classList.remove('active-nav');
        l.classList.remove('text-jgu-red');
      }
    });
  }

  // initial active based on location.hash (default to Home '#')
  const initialHref = location.hash ? location.hash : '#';
  setActiveNavByHref(initialHref);

  // clicks: set active and scroll with header offset
  navLinks.forEach(link => {
    link.addEventListener('click', (ev) => {
      const href = link.getAttribute('href') || '#';
      setActiveNavByHref(href);
      if (href.startsWith('#')) {
        ev.preventDefault();
        const id = href.slice(1);
        if (href === '#') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.getElementById(id);
        if (!target) return;
        const header = document.querySelector('header');
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
        target.classList.remove('slide-in');
        void target.offsetWidth;
        target.classList.add('slide-in');
        target.addEventListener('animationend', () => {
          target.classList.remove('slide-in');
        }, { once: true });
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // update active state on back/forward navigation
  window.addEventListener('hashchange', () => {
    const href = location.hash || '#';
    setActiveNavByHref(href);
    if (href.startsWith('#') && href !== '#') {
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      const header = document.querySelector('header');
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      target.classList.remove('slide-in');
      void target.offsetWidth;
      target.classList.add('slide-in');
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
}

// Run application on load
document.addEventListener("DOMContentLoaded", init);
