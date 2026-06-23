// JGU Video Watch Page Logic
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    description: "Membedah arsitektur jaringan komputer menggunakan model referensi 7-Layer OSI and model praktis TCP/IP stack. Membahas fungsi masing-masing layer serta protokol utama seperti IP, TCP, UDP, dan HTTP.",
    uploadDate: "2023-12-10",
    keywords: ["networking","osi","tcpip","protocols","ip","tcp","udp","routing"],
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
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
    access: "Public"
  }
];

// Active Video State
let activeVideo = null;
let videoComments = [];
let isLoggedIn = sessionStorage.getItem("jgu_is_logged_in") === "true";
let loggedInEmail = sessionStorage.getItem("jgu_user_email") || "";

// DOM Elements
const videoPlayer = document.getElementById("video-player");
const videoTitle = document.getElementById("video-title");
const videoLecturer = document.getElementById("video-lecturer");
const videoProdi = document.getElementById("video-prodi");
const videoCategory = document.getElementById("video-category");
const videoResolution = document.getElementById("video-resolution");
const videoFormat = document.getElementById("video-format");
const videoDuration = document.getElementById("video-duration");
const videoDescription = document.getElementById("video-description");
const videoYear = document.getElementById("video-year");

// Comments Elements
const commentForm = document.getElementById("comment-form");
const commentTextInput = document.getElementById("comment-text");
const commentsList = document.getElementById("comments-list");
const commentsCountBadge = document.getElementById("comments-title-text");

// Related Container
const relatedContainer = document.getElementById("related-container");

// Login DOM
const loginModal = document.getElementById("login-modal");
let loginBtn = document.getElementById("login-btn");
const closeLoginBtn = document.getElementById("close-login");
const loginForm = document.getElementById("login-form");
const authArea = document.getElementById("auth-area");
const logoutModal = document.getElementById('logout-modal');
const logoutConfirmBtn = document.getElementById('logout-confirm');
const logoutCancelBtn = document.getElementById('logout-cancel');

// Toast
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toast-text");

// Initialize Watch Page
function initWatchPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const videoId = parseInt(urlParams.get("id"));

  if (!videoId || isNaN(videoId)) {
    // Redirect to home if ID is invalid
    window.location.href = "index.html";
    return;
  }

  activeVideo = videos.find(v => v.id === videoId);

  if (!activeVideo) {
    window.location.href = "index.html";
    return;
  }

  // Normalize and defensive-fill common metadata fields to avoid missing-value rendering
  activeVideo.keywords = Array.isArray(activeVideo.keywords)
    ? activeVideo.keywords
    : (Array.isArray(activeVideo.tags) ? activeVideo.tags : []);
  activeVideo.uploadDate = activeVideo.uploadDate || activeVideo.year || '-';
  activeVideo.access = activeVideo.access || 'Public';
  if (!activeVideo.title) activeVideo.title = '-';
  // Helpful debug trace when a video appears to have missing metadata
  try { console.debug('initWatchPage activeVideo:', JSON.parse(JSON.stringify(activeVideo))); } catch (e) { /* ignore */ }

  // Set page metadata dynamically for SEO
  document.title = `${activeVideo.title} - JGU Video Repository`;

  // Render Video Player and Metadata Details
  renderVideoDetails();

  // render favorite toggle near title
  renderFavoriteToggle();
  // render metadata panel
  renderMetadata();
  
  // Render Related Videos sidebar
  renderRelatedVideos();

  // record watch history for this video
  addToWatchHistory(activeVideo);

  // Load and render comments from localstorage or initialize mocks
  loadComments(videoId);

  // Setup listeners
  setupEventListeners();
  // sync comments column height with video preview
  syncCommentsColumnHeight();
  window.addEventListener('resize', syncCommentsColumnHeight);
}

// Watch history helpers (stored in localStorage:jgu_watch_history)
function getWatchHistory() {
  try {
    const raw = localStorage.getItem('jgu_watch_history');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveWatchHistory(list) {
  try {
    localStorage.setItem('jgu_watch_history', JSON.stringify(list));
  } catch (e) {
    // ignore quota errors
  }
}

function addToWatchHistory(video) {
  if (!video || !video.id) return;
  const list = getWatchHistory();
  // remove existing entry if present
  const filtered = list.filter(v => v.id !== video.id);
  // add to front
  filtered.unshift({ id: video.id, title: video.title, thumbnail: video.thumbnail, watchedAt: Date.now() });
  // limit to 20 items
  const limited = filtered.slice(0, 20);
  saveWatchHistory(limited);
}

// Make the comments card height match the video preview height
function syncCommentsColumnHeight() {
  const videoFrame = document.querySelector('.aspect-video');
  const commentsCard = document.getElementById('comments-card');
  const commentsListEl = document.getElementById('comments-list');
  if (!videoFrame || !commentsCard) return;
  const height = videoFrame.offsetHeight;
  // set the card height to match video preview
  commentsCard.style.height = `${height}px`;

  // compute available space inside card for the scrollable list
  if (commentsListEl) {
    const cardStyle = window.getComputedStyle(commentsCard);
    const paddingTop = parseFloat(cardStyle.paddingTop) || 0;
    const paddingBottom = parseFloat(cardStyle.paddingBottom) || 0;
    const header = document.getElementById('comments-title-text');
    const form = document.getElementById('comment-form');
    const headerH = header ? header.offsetHeight : 0;
    const formH = form ? form.offsetHeight : 0;
    const available = height - (paddingTop + paddingBottom) - headerH - formH - 16; // small gap
    commentsListEl.style.maxHeight = `${Math.max(100, available)}px`;
  }
}

// Helper to extract YouTube video ID and return embed URL
function getYouTubeEmbedUrl(url) {
  if (!url) return "";
  let videoId = "";
  if (url.includes("youtube.com/watch")) {
    try {
      const urlObj = new URL(url);
      videoId = urlObj.searchParams.get("v");
    } catch (e) {
      const match = url.match(/[?&]v=([^&#]+)/);
      if (match) videoId = match[1];
    }
  } else if (url.includes("youtu.be/")) {
    const parts = url.split("/");
    videoId = parts[parts.length - 1].split("?")[0];
  } else if (url.includes("youtube.com/embed/")) {
    const parts = url.split("/");
    videoId = parts[parts.length - 1].split("?")[0];
  }
  
  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  }
  return url;
}

function isYouTubeUrl(url) {
  if (!url) return false;
  return url.includes("youtube.com") || url.includes("youtu.be");
}

// Render Main Video details
function renderVideoDetails() {
  const container = document.getElementById("video-player-container");
  if (container && activeVideo && activeVideo.videoUrl) {
    if (isYouTubeUrl(activeVideo.videoUrl)) {
      const embedUrl = getYouTubeEmbedUrl(activeVideo.videoUrl);
      container.innerHTML = `<iframe id="video-player" class="w-full h-full border-0" src="${embedUrl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      container.innerHTML = `<video id="video-player" controls class="w-full h-full object-contain" autoplay src="${activeVideo.videoUrl}"></video>`;
    }
  } else if (videoPlayer) {
    videoPlayer.src = activeVideo.videoUrl;
  }
  if (videoTitle) videoTitle.textContent = activeVideo.title;
  if (videoLecturer) videoLecturer.textContent = activeVideo.lecturer;
  if (videoProdi) videoProdi.textContent = activeVideo.prodi || "-";
  if (videoCategory) videoCategory.textContent = activeVideo.category;
  if (videoResolution) videoResolution.textContent = activeVideo.resolution;
  if (videoFormat) videoFormat.textContent = activeVideo.format;
  if (videoDuration) videoDuration.textContent = activeVideo.duration;
  if (videoDescription) videoDescription.textContent = activeVideo.description;
  if (videoYear) videoYear.textContent = activeVideo.year || "2025";
}

// Render metadata fields into the metadata panel and wire toggle
function renderMetadata() {
  const panel = document.getElementById('metadata-panel');
  const btn = document.getElementById('meta-toggle-btn');
  if (!panel || !btn || !activeVideo) return;

  const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };

  setText('meta-title', activeVideo.title || '-');
  setText('meta-lecturer', activeVideo.lecturer || '-');
  setText('meta-category', activeVideo.category || '-');
  setText('meta-prodi', activeVideo.prodi || '-');
  setText('meta-upload', activeVideo.uploadDate || activeVideo.year || '-');
  setText('meta-duration', activeVideo.duration || '-');
  setText('meta-format', activeVideo.format || '-');
  setText('meta-resolution', activeVideo.resolution || '-');
  // Render keywords as chips so they're visible and searchable
  const kwEl = document.getElementById('meta-keywords');
  if (kwEl) {
    if (Array.isArray(activeVideo.keywords) && activeVideo.keywords.length > 0) {
      kwEl.innerHTML = activeVideo.keywords.map(k => `<button type="button" class="inline-block text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded mr-1 mb-1 keyword-chip" data-keyword="${(k+'').replace(/"/g,'&quot;')}">${k}</button>`).join('');
    } else if (Array.isArray(activeVideo.tags) && activeVideo.tags.length > 0) {
      kwEl.innerHTML = activeVideo.tags.map(k => `<button type="button" class="inline-block text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded mr-1 mb-1 keyword-chip" data-keyword="${(k+'').replace(/"/g,'&quot;')}">${k}</button>`).join('');
    } else {
      kwEl.textContent = '-';
    }
    // Make keyword chips navigate to index search
    kwEl.querySelectorAll('.keyword-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        const kw = chip.getAttribute('data-keyword') || chip.textContent;
        const href = `index.html?q=${encodeURIComponent(kw)}`;
        // navigate to homepage search results for the clicked keyword
        window.location.href = href;
      });
    });
  }
  setText('meta-access', activeVideo.access || 'Public');

  function updateButton() {
    const icon = document.getElementById('meta-toggle-icon');
    const labelEl = document.getElementById('meta-toggle-label');
    if (panel.classList.contains('hidden')) {
      if (labelEl) labelEl.textContent = 'Tampilkan';
      if (icon) icon.classList.remove('rotate-180');
    } else {
      if (labelEl) labelEl.textContent = 'Sembunyikan';
      if (icon) icon.classList.add('rotate-180');
    }
  }

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    panel.classList.toggle('hidden');
    // small animation
    if (!panel.classList.contains('hidden')) {
      panel.classList.add('slide-in');
      setTimeout(() => panel.classList.remove('slide-in'), 420);
    }
    updateButton();
  });

  // initial state
  panel.classList.add('hidden');
  updateButton();
}

// Favorite toggle for watch page
function renderFavoriteToggle() {
  // insert a button next to the year metadata if possible (keeps alignment with 'tahun')
  // avoid duplicate
  if (document.getElementById('watch-fav-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'watch-fav-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Toggle favorit');
  btn.className = 'ml-2 inline-flex items-center gap-2 px-2 py-0.5 rounded-lg bg-white border border-slate-100 text-xs font-semibold fav-star';
  btn.innerHTML = `<svg class="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .587l3.668 7.431L23.6 9.75l-5.6 5.458L19.335 24 12 20.201 4.665 24l1.335-8.792L.4 9.75l7.932-1.732L12 .587z"/></svg><span id="watch-fav-label">Tambah Favorite</span>`;
  // try to place beside the year text for inline alignment
  const yearEl = document.getElementById('video-year');
  const yearContainer = yearEl ? yearEl.parentElement : null;
  if (yearContainer) {
    yearContainer.insertAdjacentElement('afterend', btn);
  } else if (videoTitle && videoTitle.parentElement) {
    videoTitle.insertAdjacentElement('afterend', btn);
  }

  function update() {
    const favs = JSON.parse(localStorage.getItem('jgu_favorites') || '[]');
    const isFav = favs.indexOf(activeVideo.id) !== -1;
    const svg = btn.querySelector('svg');
    const label = document.getElementById('watch-fav-label');
    if (isFav) { svg.classList.remove('text-slate-300'); svg.classList.add('text-amber-500'); if (label) label.textContent = 'Favorit'; }
    else { svg.classList.remove('text-amber-500'); svg.classList.add('text-slate-300'); if (label) label.textContent = 'Tambah Favorite'; }
  }

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!isLoggedIn) { openLoginModal(); showToast('Login untuk menandai favorite'); return; }
    const favs = JSON.parse(localStorage.getItem('jgu_favorites') || '[]');
    const idx = favs.indexOf(activeVideo.id);
    if (idx === -1) favs.push(activeVideo.id); else favs.splice(idx,1);
    localStorage.setItem('jgu_favorites', JSON.stringify(favs));
    update();
    // animate
    btn.classList.add('watch-fav-animate');
    setTimeout(() => btn.classList.remove('watch-fav-animate'), 420);
    showToast(idx === -1 ? 'Ditambahkan ke favorite' : 'Dihapus dari favorite');
  });

  update();
}

// Filter and Render Related Videos
function renderRelatedVideos() {
  // Show videos in same category, exclude active video
  let related = videos.filter(v => v.category === activeVideo.category && v.id !== activeVideo.id);

  // Fallback: If no other videos in same category, show any other videos
  if (related.length === 0) {
    related = videos.filter(v => v.id !== activeVideo.id).slice(0, 4);
  }

  relatedContainer.innerHTML = related.map(video => `
    <a href="watch.html?id=${video.id}" class="related-video-card flex gap-3 p-3 bg-white hover:bg-slate-50 rounded-xl transition-all duration-300 group">
      <!-- Thumbnail -->
      <div class="w-24 h-16 rounded-lg overflow-hidden bg-slate-900 flex-shrink-0 relative">
        <img src="${video.thumbnail}" alt="${video.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
        <span class="absolute bottom-1 right-1 bg-slate-950/80 text-white text-[9px] font-semibold px-1 py-0.5 rounded">
          ${video.duration}
        </span>
      </div>
      <!-- Info -->
      <div class="flex flex-col justify-between overflow-hidden flex-grow">
        <h4 class="text-slate-800 font-bold text-xs leading-tight line-clamp-2 group-hover:text-rose-600 transition-colors">
          ${video.title}
        </h4>
        <div class="space-y-1 mt-1">
          <div class="text-[10px] text-slate-500 font-semibold">
            ${video.lecturer}
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="inline-block bg-slate-100 text-slate-500 text-[9px] font-bold px-1.5 py-0.5 rounded">
              ${video.resolution}
            </span>
            <span class="inline-block bg-rose-50 text-rose-600 text-[9px] font-semibold px-1.5 py-0.5 rounded">
              ${video.prodi}
            </span>
          </div>
        </div>
      </div>
    </a>
  `).join("");
}

// Load and initialize comments
function loadComments(videoId) {
  const localStorageKey = `jgu_comments_${videoId}`;
  const saved = localStorage.getItem(localStorageKey);

  const defaultComments = [
    {
      name: "Fauzan",
      text: "Sangat membantu memahami konsep metadata multimedia."
    },
    {
      name: "Andi Pratama",
      text: "Materinya jelas dan mudah dipahami."
    },
    {
      name: "Siti Rahma",
      text: "Fitur subtitle sangat membantu saat belajar."
    }
  ];

  if (saved) {
    try {
      videoComments = JSON.parse(saved);
      // Double check it is an array and contains valid objects
      if (!Array.isArray(videoComments)) {
        throw new Error("Comments is not an array");
      }
    } catch (e) {
      console.warn("Resetting comments due to localStorage parse error:", e);
      videoComments = defaultComments;
      localStorage.setItem(localStorageKey, JSON.stringify(videoComments));
    }
  } else {
    videoComments = defaultComments;
    // Persist mock comments so they operate correctly on refresh
    localStorage.setItem(localStorageKey, JSON.stringify(videoComments));
  }

  renderCommentsFeed();
}

function renderCommentsFeed() {
  commentsCountBadge.textContent = `Komentar Mahasiswa (${videoComments.length})`;
  
  if (videoComments.length === 0) {
    commentsList.innerHTML = `
      <div class="text-center text-slate-400 py-6 text-sm">
        Belum ada diskusi. Tulis komentar pertama Anda!
      </div>
    `;
    return;
  }

  commentsList.innerHTML = videoComments.map((comment, index) => {
    const borderClass = index > 0 ? "border-t border-slate-100 pt-3" : "";
    return `
      <div class="space-y-1 text-sm ${borderClass}">
        <div class="font-extrabold text-slate-800">${comment.name}</div>
        <div class="text-slate-500 font-medium leading-relaxed">"${comment.text}"</div>
      </div>
    `;
  }).join("");
}

// Toast
function showToast(message) {
  toastMsg.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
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

  const loginItem = document.getElementById('menu-login-btn');
  if (loginItem) loginItem.addEventListener('click', (e) => { e.stopPropagation(); openLoginModal(); menu.classList.add('hidden'); });
  const profileItem = document.getElementById('menu-profile-btn');
  if (profileItem) profileItem.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.add('hidden');
    if (!isLoggedIn) {
      openLoginModal();
    } else {
      // navigate to profile page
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
      // navigate to favorites page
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

  document.addEventListener('click', (ev) => {
    if (!menu.classList.contains('hidden')) {
      if (!menu.contains(ev.target) && !menuBtn.contains(ev.target)) {
        menu.classList.add('hidden');
      }
    }
  });
}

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

// Clear all user-scoped data on logout (keys starting with 'jgu_')
function clearUserData() {
  try {
    Object.keys(localStorage).forEach(k => {
      if (k && k.indexOf('jgu_') === 0) localStorage.removeItem(k);
    });
  } catch (e) {}
  try {
    Object.keys(sessionStorage).forEach(k => {
      if (k && k.indexOf('jgu_') === 0) sessionStorage.removeItem(k);
    });
  } catch (e) {}
}

function updateCommentFormLock() {
  if (!commentTextInput) return;
  commentTextInput.readOnly = !isLoggedIn;
  commentTextInput.placeholder = isLoggedIn ? "Tulis komentar..." : "Login untuk menulis komentar...";
}

// Set up action listeners
function setupEventListeners() {
  renderLoginArea();
  updateCommentFormLock();

  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      openLoginModal();
      showToast("Silakan login terlebih dahulu untuk mengirim komentar.");
      return;
    }

    const text = commentTextInput.value.trim();

    if (!text) return;

    // Create comment object
    const newComment = {
      name: "Anda",
      text: text
    };

    // Push comment and save to LocalStorage
    videoComments.unshift(newComment);
    localStorage.setItem(`jgu_comments_${activeVideo.id}`, JSON.stringify(videoComments));

    // Clear input fields
    commentTextInput.value = "";
    
    // Refresh GUI list
    renderCommentsFeed();
    commentsList.scrollTop = 0;
    showToast("Komentar berhasil diposting!");
  });

  commentTextInput.addEventListener("focus", () => {
    if (!isLoggedIn) {
      commentTextInput.blur();
      openLoginModal();
      showToast("Silakan login terlebih dahulu untuk mengirim komentar.");
    }
  });

  // Login Modal Events (loginBtn may be dynamic)
  if (loginBtn) loginBtn.addEventListener("click", () => { openLoginModal(); });
  closeLoginBtn.addEventListener("click", () => { closeLoginModal(); });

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
    updateCommentFormLock();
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
      updateCommentFormLock();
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

  // expose global fallbacks
  window.onLogoutConfirm = function() {
    // clear user data and perform logout
    clearUserData();
    isLoggedIn = false;
    loggedInEmail = '';
    renderLoginArea();
    updateCommentFormLock();
    closeLogoutModal();
    showToast('Logged out');
    setTimeout(() => { location.href = 'index.html'; }, 350);
  };
  window.onLogoutCancel = function() { closeLogoutModal(); };
}

// Run script on DOM load
document.addEventListener("DOMContentLoaded", initWatchPage);
