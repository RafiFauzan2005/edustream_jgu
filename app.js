// JGU Video Repository Data & Logic
const videos = [
  {
    id: 1,
    title: "Pengantar Multimedia System",
    lecturer: "Dr. Andi",
    category: "Multimedia System",
    format: "MP4",
    resolution: "1080p",
    duration: "15:20",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Pertemuan perdana mata kuliah Sistem Multimedia. Membahas fundamental dari teks, audio, gambar, video, dan bagaimana elemen tersebut diintegrasikan dalam sistem digital modern serta tantangan transmisi datanya.",
    isRecent: true
  },
  {
    id: 2,
    title: "Kompresi Audio & Video",
    lecturer: "Prof. Sarah",
    category: "Multimedia System",
    format: "WebM",
    resolution: "720p",
    duration: "22:45",
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Mempelajari algoritma kompresi lossless dan lossy pada file audio dan video, termasuk penjelasan format standar seperti MP3, AAC, H.264, H.265, dan WebM serta teknik encoding bandwidth-efficient.",
    isRecent: true
  },
  {
    id: 3,
    title: "Machine Learning Basics",
    lecturer: "Dr. Budi",
    category: "Artificial Intelligence",
    format: "MP4",
    resolution: "1080p",
    duration: "30:10",
    thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "Pengantar dasar Artificial Intelligence dengan fokus pada Machine Learning. Menjelaskan perbedaan Supervised, Unsupervised, dan Reinforcement Learning, serta contoh penerapannya dalam kehidupan sehari-hari.",
    isRecent: true
  },
  {
    id: 4,
    title: "Neural Networks Deep Dive",
    lecturer: "Dr. Budi",
    category: "Artificial Intelligence",
    format: "MKV",
    resolution: "4K",
    duration: "45:30",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "Pembahasan mendalam mengenai Artificial Neural Networks (ANN). Menelusuri proses feedforward, backpropagation, activation functions, optimasi loss, dan implementasi arsitektur multi-layer perceptron.",
    isRecent: true
  },
  {
    id: 5,
    title: "Relational Database Design",
    lecturer: "Ms. Dewi",
    category: "Database System",
    format: "MP4",
    resolution: "1080p",
    duration: "20:15",
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Panduan praktis merancang database relasional yang efisien. Membahas Entity-Relationship Diagram (ERD), normalisasi 1NF, 2NF, 3NF, BCNF, serta cara merancang primary keys dan foreign keys yang optimal.",
    isRecent: true
  },
  {
    id: 6,
    title: "NoSQL & Big Data Concepts",
    lecturer: "Mr. Eka",
    category: "Database System",
    format: "MP4",
    resolution: "1080p",
    duration: "18:00",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    description: "Mempelajari karakteristik arsitektur NoSQL (Document-based, Key-Value, Column-family, Graph) dan bagaimana sistem Big Data memanfaatkan database non-relasional untuk penanganan volume data berskala besar.",
    isRecent: true
  },
  {
    id: 7,
    title: "React.js Fundamentals",
    lecturer: "Mr. Fajar",
    category: "Web Programming",
    format: "WebM",
    resolution: "1080p",
    duration: "35:20",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Pengenalan React.js sebagai framework modern web. Mempelajari konsep JSX, Components, Props, State, React Hooks (useState & useEffect), serta cara merancang UI web yang dinamis dan responsive.",
    isRecent: false
  },
  {
    id: 8,
    title: "RESTful API & Node.js",
    lecturer: "Ms. Gina",
    category: "Web Programming",
    format: "MP4",
    resolution: "720p",
    duration: "28:45",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Mempelajari cara membangun backend service menggunakan Node.js dan Express framework. Membahas arsitektur REST, routing, middleware, request/response cycle, serta integrasi database.",
    isRecent: false
  },
  {
    id: 9,
    title: "OSI Model & TCP/IP",
    lecturer: "Dr. Hadi",
    category: "Computer Network",
    format: "MP4",
    resolution: "1080p",
    duration: "25:30",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "Membedah arsitektur jaringan komputer menggunakan model referensi 7-Layer OSI dan model praktis TCP/IP stack. Membahas fungsi masing-masing layer serta protokol utama seperti IP, TCP, UDP, dan HTTP.",
    isRecent: false
  },
  {
    id: 10,
    title: "Subnetting & Routing",
    lecturer: "Dr. Hadi",
    category: "Computer Network",
    format: "AVI",
    resolution: "480p",
    duration: "19:10",
    thumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "Latihan praktis membagi jaringan komputer menggunakan teknik subnetting Classless Inter-Domain Routing (CIDR) dan Variable Length Subnet Mask (VLSM), serta prinsip static & dynamic routing.",
    isRecent: false
  },
  {
    id: 11,
    title: "Process Management & Threads",
    lecturer: "Prof. Ira",
    category: "Operating System",
    format: "MP4",
    resolution: "1080p",
    duration: "33:00",
    thumbnail: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Membahas bagaimana Sistem Operasi menjadwalkan proses dan threads pada CPU. Menelusuri algoritma penjadwalan (FIFO, SJF, Round Robin), concurrency issues, race conditions, dan deadlock.",
    isRecent: false
  },
  {
    id: 12,
    title: "Memory Allocation & Virtual Memory",
    lecturer: "Prof. Ira",
    category: "Operating System",
    format: "MP4",
    resolution: "1080p",
    duration: "26:40",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    description: "Membedah manajemen memori fisik oleh Sistem Operasi, konsep Virtual Memory, paging, segmentasi, fragmentasi internal/eksternal, serta algoritma page replacement seperti LRU dan FIFO.",
    isRecent: false
  }
];

// App State
let activeCategory = "All";
let searchQuery = "";
let selectedFormat = "Semua Format";
let selectedResolution = "Semua Resolusi";

// DOM Elements
const searchInput = document.getElementById("search-input");
const formatSelect = document.getElementById("format-select");
const resolutionSelect = document.getElementById("resolution-select");
const resetFilterBtn = document.getElementById("reset-filter");
const categoryContainer = document.getElementById("category-container");
const recentGrid = document.getElementById("recent-grid");
const allGrid = document.getElementById("all-grid");
const recentSection = document.getElementById("recent-section");
const allSection = document.getElementById("all-section");
const noResults = document.getElementById("no-results");

// Modals DOM
const videoModal = document.getElementById("video-modal");
const videoPlayer = document.getElementById("modal-video-player");
const modalTitle = document.getElementById("modal-title");
const modalLecturer = document.getElementById("modal-lecturer");
const modalDescription = document.getElementById("modal-description");
const modalCategory = document.getElementById("modal-category");
const modalResolution = document.getElementById("modal-resolution");
const modalFormat = document.getElementById("modal-format");
const modalDuration = document.getElementById("modal-duration");
const closeModalBtn = document.getElementById("close-modal");

// Login Modal DOM
const loginModal = document.getElementById("login-modal");
const loginBtn = document.getElementById("login-btn");
const closeLoginBtn = document.getElementById("close-login");
const loginForm = document.getElementById("login-form");

// Toast elements
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toast-text");

// Categories list
const categories = [
  "All",
  "Multimedia System",
  "Artificial Intelligence",
  "Database System",
  "Web Programming",
  "Computer Network",
  "Operating System"
];

// Initialize Application
function init() {
  renderCategories();
  renderVideos();
  setupEventListeners();
}

// Render Category Pills
function renderCategories() {
  categoryContainer.innerHTML = "";
  categories.forEach(category => {
    const pill = document.createElement("button");
    pill.className = `pill-tab px-4 py-2 rounded-full border text-sm font-medium transition-all ${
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
    // 1. Category Filter
    if (activeCategory !== "All" && video.category !== activeCategory) {
      return false;
    }
    
    // 2. Format Filter
    if (selectedFormat !== "Semua Format" && video.format !== selectedFormat) {
      return false;
    }
    
    // 3. Resolution Filter
    if (selectedResolution !== "Semua Resolusi" && video.resolution !== selectedResolution) {
      return false;
    }
    
    // 4. Search query matching Title, Lecturer, Category, Format, or Resolution
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const matchTitle = video.title.toLowerCase().includes(query);
      const matchLecturer = video.lecturer.toLowerCase().includes(query);
      const matchCategory = video.category.toLowerCase().includes(query);
      const matchFormat = video.format.toLowerCase().includes(query);
      const matchResolution = video.resolution.toLowerCase().includes(query);
      return matchTitle || matchLecturer || matchCategory || matchFormat || matchResolution;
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
}

// Generate HTML string for individual video card
function createVideoCardHTML(video) {
  return `
    <div onclick="openVideoPlayer(${video.id})" class="video-card bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer relative">
      <!-- Thumbnail Wrapper -->
      <div class="thumbnail-wrapper relative pt-[56.25%] bg-slate-900">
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
          
          <!-- Lecturer Details -->
          <div class="flex items-center text-slate-500 text-sm mb-4">
            <svg class="w-4 h-4 mr-1.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
            <span>${video.lecturer}</span>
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
    </div>
  `;
}

// Open Video Player Modal
function openVideoPlayer(id) {
  const video = videos.find(v => v.id === id);
  if (!video) return;

  // Set modal details
  modalTitle.textContent = video.title;
  modalLecturer.textContent = video.lecturer;
  modalDescription.textContent = video.description;
  modalCategory.textContent = video.category;
  modalResolution.textContent = video.resolution;
  modalFormat.textContent = video.format;
  modalDuration.textContent = video.duration;
  
  // Set video source
  videoPlayer.src = video.videoUrl;
  
  // Open modal
  videoModal.classList.remove("hidden");
  setTimeout(() => {
    videoModal.classList.add("modal-active");
    videoPlayer.play().catch(e => console.log("Auto play prevented:", e));
  }, 50);
}

// Close Video Player Modal
function closeVideoPlayer() {
  videoPlayer.pause();
  videoPlayer.src = "";
  videoModal.classList.remove("modal-active");
  setTimeout(() => {
    videoModal.classList.add("hidden");
  }, 300);
}

// Show Toast message
function showToast(message) {
  toastMsg.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

// Event Listeners Setup
function setupEventListeners() {
  // Real-time Search Input
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderVideos();
  });

  // Dropdown format filter
  formatSelect.addEventListener("change", (e) => {
    selectedFormat = e.target.value;
    renderVideos();
  });

  // Dropdown resolution filter
  resolutionSelect.addEventListener("change", (e) => {
    selectedResolution = e.target.value;
    renderVideos();
  });

  // Reset Filters Button
  resetFilterBtn.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Clear variables
    activeCategory = "All";
    searchQuery = "";
    selectedFormat = "Semua Format";
    selectedResolution = "Semua Resolusi";
    
    // Reset DOM elements
    searchInput.value = "";
    formatSelect.value = "Semua Format";
    resolutionSelect.value = "Semua Resolusi";
    
    // Rerender layout
    renderCategories();
    renderVideos();
    
    showToast("Filters has been reset successfully!");
  });

  // Close modals clicking cross button
  closeModalBtn.addEventListener("click", closeVideoPlayer);
  
  // Close modals clicking outside container
  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      closeVideoPlayer();
    }
  });

  // Login Modal Events
  loginBtn.addEventListener("click", () => {
    loginModal.classList.remove("hidden");
    setTimeout(() => {
      loginModal.classList.add("modal-active");
    }, 50);
  });

  closeLoginBtn.addEventListener("click", () => {
    loginModal.classList.remove("modal-active");
    setTimeout(() => {
      loginModal.classList.add("hidden");
    }, 300);
  });

  loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) {
      loginModal.classList.remove("modal-active");
      setTimeout(() => {
        loginModal.classList.add("hidden");
      }, 300);
    }
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    loginModal.classList.remove("modal-active");
    setTimeout(() => {
      loginModal.classList.add("hidden");
    }, 300);
    
    const email = document.getElementById("login-email").value;
    showToast(`Welcome back, User (${email})!`);
  });
}

// Run application on load
document.addEventListener("DOMContentLoaded", init);
