/* ================================================================
   TOKUTEI PETERNAKAN — Unified App
   Router: #/ → home | #/artikel → SPA | #/artikel/:slug → article
            #/quiz → quiz | #/faq → faq
   ================================================================ */

// ===== UTILS =====
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function slugify(s) {
  return s.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
function getSlug(a) { return a.slug || slugify(a.title); }
function formatDate(d) {
  return new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}
function categories() {
  const m = new Map();
  for (const a of articles) m.set(a.cat, (m.get(a.cat) || 0) + 1);
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

// ===== STATE =====
const state = { q: '', cat: '' };

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close mobile menu on link click
navLinks.addEventListener('click', () => navLinks.classList.remove('open'));

function setActiveNav(route) {
  $$('.nav-link').forEach(a => {
    a.classList.toggle('active', a.dataset.route === route);
  });
}

// ===== ROUTER =====
function router() {
  const hash = location.hash || '#/';
  const app = $('#app');
  app.innerHTML = '';

  if (hash === '#/' || hash === '#' || hash === '') {
    setActiveNav('home');
    renderHome(app);
  } else if (hash.match(/^#\/artikel\/(.+)/)) {
    setActiveNav('artikel');
    const slug = hash.match(/^#\/artikel\/(.+)/)[1];
    renderArticlePage(app, slug);
  } else if (hash === '#/artikel' || hash.match(/^#\/kategori\//)) {
    setActiveNav('artikel');
    if (hash.match(/^#\/kategori\//)) {
      state.cat = decodeURIComponent(hash.match(/^#\/kategori\/(.+)/)[1]);
      state.q = '';
    }
    renderArtikelSPA(app);
  } else if (hash === '#/quiz') {
    setActiveNav('quiz');
    renderQuizPage(app);
  } else if (hash === '#/faq') {
    setActiveNav('faq');
    renderFAQPage(app);
  } else {
    setActiveNav('home');
    renderHome(app);
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', router);

// ================================================================
//  HOME PAGE
// ================================================================
function renderHome(app) {
  app.innerHTML = `
    <!-- HERO -->
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-left">
          <div class="hero-badge">
            <span>🇯🇵</span> Panduan Resmi SSW Peternakan
          </div>
          <h1 class="hero-title">
            Raih Mimpi Kerja di <span class="highlight">Jepang</span><br/>Sektor Peternakan
          </h1>
          <p class="hero-desc">
            Panduan lengkap Tokutei Ginou (SSW) peternakan — dari syarat, ujian, alur pendaftaran,
            hingga quiz simulasi resmi. Semua gratis, semua terstruktur.
          </p>
          <div class="hero-ctas">
            <a href="#/artikel" class="btn btn-primary">📚 Baca Artikel</a>
            <a href="#/quiz" class="btn btn-ghost">🎯 Mulai Belajar</a>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><div class="num">${articles.length}+</div><div class="label">Artikel Panduan</div></div>
            <div class="hero-stat"><div class="num">73</div><div class="label">Soal Quiz</div></div>
            <div class="hero-stat"><div class="num">12</div><div class="label">Sektor SSW</div></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-card">
            <div class="hero-card-icon">🐄</div>
            <h3>Peternakan Sapi Perah</h3>
            <p>Teknik pemerahan, manajemen kandang, dan standar higienitas susu di Jepang</p>
          </div>
          <div class="hero-card">
            <div class="hero-card-icon">📝</div>
            <h3>Ujian SSW Sektor Agrikultur</h3>
            <p>73 soal simulasi ujian keterampilan peternakan — latihan menjawab soal nyata</p>
          </div>
          <div class="hero-card">
            <div class="hero-card-icon">🗾</div>
            <h3>Bahasa Jepang Peternakan</h3>
            <p>Kosakata, kanji, dan istilah teknis peternakan yang wajib dikuasai</p>
          </div>
        </div>
      </div>
    </section>

    <div class="container">
      <!-- HIGHLIGHT BAND -->
      <div class="highlight-band fade-up" style="margin-top: 60px;">
        <div class="highlight-band-icon">⭐</div>
        <div>
          <h3>Peluang Tinggi Lolos SSW Peternakan!</h3>
          <p>Sektor peternakan (agrikultur) termasuk sektor dengan kebutuhan tenaga kerja tertinggi di Jepang.
             Kuota penerimaan terus meningkat setiap tahun. Dengan persiapan yang tepat, peluang lolos sangat besar —
             terutama jika kamu sudah menguasai ujian keterampilan dan bahasa Jepang N4/JFT-Basic.</p>
        </div>
      </div>

      <!-- STEPS -->
      <section class="section-sm fade-up">
        <div class="section-head">
          <h2 class="section-title">🗺️ Alur 4 Langkah Menuju SSW</h2>
          <p class="section-sub">Proses yang terstruktur untuk mempersiapkan diri bekerja di Jepang</p>
        </div>
        <div class="steps-grid">
          <div class="step-card"><div class="step-num">1</div><h3>Pelajari Dasar SSW</h3><p>Pahami apa itu Tokutei Ginou, perbedaan SSW(1) & SSW(2), sektor yang tersedia, dan hak pekerja.</p></div>
          <div class="step-card"><div class="step-num">2</div><h3>Kuasai Bahasa Jepang</h3><p>Minimal JFT-Basic atau JLPT N4. Pelajari kosakata teknis peternakan yang sering muncul di ujian.</p></div>
          <div class="step-card"><div class="step-num">3</div><h3>Latihan Ujian Skill</h3><p>Gunakan quiz simulasi kami (73 soal) untuk mempersiapkan ujian keterampilan sektor peternakan.</p></div>
          <div class="step-card"><div class="step-num">4</div><h3>Lengkapi Dokumen & Daftar</h3><p>Siapkan paspor, ijazah, kontrak kerja, dan koordinasikan dengan lembaga pengirim resmi.</p></div>
        </div>
      </section>

      <!-- LATEST ARTICLES -->
      <section class="section-sm fade-up">
        <div class="section-head" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px">
          <div>
            <h2 class="section-title">📰 Artikel Terbaru</h2>
            <p class="section-sub">Update panduan dan informasi SSW terkini</p>
          </div>
          <a href="#/artikel" class="btn btn-outline" style="font-size:14px;padding:10px 22px">Lihat Semua →</a>
        </div>
        <div class="articles-grid" id="home-articles"></div>
      </section>

      <!-- QUIZ CTA -->
      <section class="section-sm fade-up">
        <div class="quiz-cta">
          <div class="quiz-cta-text">
            <h2>🎯 Siap Uji Kemampuanmu?</h2>
            <p>Quiz simulasi SSW Peternakan Sapi Perah — 73 soal pilihan ganda berdasarkan materi ujian resmi Saiba. Gratis, langsung, tanpa daftar.</p>
            <div class="quiz-cta-actions">
              <a href="#/quiz" class="btn btn-primary">🚀 Mulai Quiz Sekarang</a>
              <a href="#/artikel" class="btn btn-ghost">Pelajari Materi Dulu</a>
            </div>
          </div>
        </div>
      </section>

      <!-- CATEGORIES QUICK NAV -->
      <section class="section-sm fade-up">
        <div class="section-head">
          <h2 class="section-title">📂 Jelajahi Kategori</h2>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap" id="home-cats"></div>
      </section>
    </div>
  `;

  // Populate latest articles
  const latest = [...articles]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);
  const grid = $('#home-articles');
  latest.forEach((a, i) => {
    const card = document.createElement('a');
    card.href = `#/artikel/${getSlug(a)}`;
    card.className = 'art-card';
    card.innerHTML = `
      ${i < 2 ? '<span class="art-new-badge">NEW</span>' : ''}
      <div class="art-thumb">
        ${a.thumb ? `<img src="${a.thumb}" alt="${a.title}" loading="lazy"/>` : '🐄'}
      </div>
      <div class="art-body">
        <div class="art-meta">
          <span class="art-cat">${a.cat}</span>
          <span class="art-level">${a.level}</span>
          <span class="art-date">${formatDate(a.date)}</span>
        </div>
        <div class="art-title">${a.title}</div>
        <div class="art-tags">
          ${a.tags.slice(0, 3).map(t => `<span class="art-tag">#${t}</span>`).join('')}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Populate categories
  const catsEl = $('#home-cats');
  categories().forEach(([name, count]) => {
    const btn = document.createElement('a');
    btn.href = `#/kategori/${encodeURIComponent(name)}`;
    btn.className = 'btn btn-outline';
    btn.style.cssText = 'font-size:14px;padding:10px 20px;gap:8px';
    btn.innerHTML = `${name} <span style="opacity:.6;font-weight:400">(${count})</span>`;
    catsEl.appendChild(btn);
  });

  // Animate fade-up elements
  setTimeout(initFadeUp, 50);
}

// ================================================================
//  ARTIKEL SPA
// ================================================================
function renderArtikelSPA(app) {
  const filtered = filterArticles();

  app.innerHTML = `
    <div class="container section-sm">
      <div class="section-head">
        <h2 class="section-title">📚 Artikel & Panduan SSW</h2>
        <p class="section-sub">Semua yang kamu butuhkan untuk persiapan Tokutei Ginou sektor peternakan</p>
      </div>

      <!-- Search -->
      <div class="spa-search">
        <input id="spa-q" type="search" placeholder="Cari artikel... mis. 'sapi perah', 'JFT', 'dokumen'" value="${state.q}" />
        <button id="spa-search-btn">🔍 Cari</button>
      </div>

      <!-- Active filter -->
      ${state.cat ? `
        <div class="filter-bar">
          <span style="font-size:13px;color:var(--c-ink-2);font-weight:600">Filter:</span>
          <span class="filter-chip active">${state.cat} <span onclick="clearCat()" style="cursor:pointer;margin-left:4px">✕</span></span>
        </div>
      ` : ''}

      <div class="spa-layout">
        <div>
          <div class="spa-art-grid" id="spa-list"></div>
          ${filtered.length === 0 ? '<div class="not-found"><h2>Tidak ada artikel ditemukan 😔</h2><p>Coba kata kunci lain atau reset filter</p></div>' : ''}
        </div>
        <aside>
          <!-- Popular -->
          <div class="sidebar-card">
            <h3>📈 Artikel Populer</h3>
            <ol class="popular-list" id="sidebar-popular"></ol>
          </div>
          <!-- Categories -->
          <div class="sidebar-card">
            <h3>📂 Kategori</h3>
            <ul class="cat-list" id="sidebar-cats"></ul>
          </div>
          <!-- Quiz CTA -->
          <div class="sidebar-card" style="background:var(--grad-hero);border:none;color:white;text-align:center">
            <h3 style="color:white;justify-content:center">🎯 Quiz SSW</h3>
            <p style="font-size:14px;opacity:.85;margin-bottom:16px">Uji pengetahuanmu dengan 73 soal simulasi ujian resmi</p>
            <a href="#/quiz" class="btn btn-primary" style="width:100%;justify-content:center">Mulai Quiz</a>
          </div>
        </aside>
      </div>
    </div>
  `;

  // Populate article list
  const list = $('#spa-list');
  filtered.forEach((a, i) => {
    const card = document.createElement('a');
    card.href = `#/artikel/${getSlug(a)}`;
    card.className = 'art-card';
    card.innerHTML = `
      ${i < 2 && !state.cat && !state.q ? '<span class="art-new-badge">NEW</span>' : ''}
      <div class="art-thumb">
        ${a.thumb ? `<img src="${a.thumb}" alt="${a.title}" loading="lazy"/>` : '🐄'}
      </div>
      <div class="art-body">
        <div class="art-meta">
          <span class="art-cat">${a.cat}</span>
          <span class="art-level">${a.level}</span>
          <span class="art-date">${formatDate(a.date)}</span>
        </div>
        <div class="art-title">${a.title}</div>
        <div class="art-tags">
          ${a.tags.slice(0, 3).map(t => `<span class="art-tag">#${t}</span>`).join('')}
        </div>
      </div>
    `;
    list.appendChild(card);
  });

  // Popular sidebar
  const pop = $('#sidebar-popular');
  [...articles].sort((a, b) => b.views - a.views).slice(0, 5).forEach((a, i) => {
    pop.innerHTML += `<li>
      <span class="pop-num">${i + 1}</span>
      <a href="#/artikel/${getSlug(a)}">${a.title}</a>
    </li>`;
  });

  // Categories sidebar
  const catsEl = $('#sidebar-cats');
  categories().forEach(([name, count]) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${name}</span><span class="cat-count">${count}</span>`;
    li.addEventListener('click', () => {
      state.cat = name;
      state.q = '';
      location.hash = `#/kategori/${encodeURIComponent(name)}`;
    });
    catsEl.appendChild(li);
  });

  // Search events
  $('#spa-search-btn').addEventListener('click', doSpaSearch);
  $('#spa-q').addEventListener('keydown', e => { if (e.key === 'Enter') doSpaSearch(); });
}

function filterArticles() {
  const q = state.q.toLowerCase();
  return articles.filter(a =>
    (!state.cat || a.cat === state.cat) &&
    (!q || a.title.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q) ||
      a.tags.some(t => t.toLowerCase().includes(q)))
  ).sort((a, b) => new Date(b.date) - new Date(a.date));
}

function doSpaSearch() {
  state.q = $('#spa-q')?.value?.trim() || '';
  state.cat = '';
  location.hash = '#/artikel';
  if (location.hash === '#/artikel') renderArtikelSPA($('#app'));
}

window.clearCat = function () {
  state.cat = '';
  state.q = '';
  location.hash = '#/artikel';
};

// ================================================================
//  SINGLE ARTICLE PAGE
// ================================================================
function renderArticlePage(app, slug) {
  const a = articles.find(x => getSlug(x) === slug);
  if (!a) {
    app.innerHTML = `<div class="container section-sm not-found">
      <h2>😔 Artikel tidak ditemukan</h2>
      <p>Artikel dengan alamat ini tidak tersedia.</p>
      <a href="#/artikel" class="btn btn-brand" style="margin-top:20px;display:inline-flex">← Kembali ke Artikel</a>
    </div>`;
    return;
  }

  // Related (same cat)
  const related = articles.filter(x => x.cat === a.cat && getSlug(x) !== slug).slice(0, 3);

  app.innerHTML = `
    <div class="container section-sm">
      <div class="article-breadcrumb">
        <a href="#/">Beranda</a> ›
        <a href="#/artikel">Artikel</a> ›
        <a href="#/kategori/${encodeURIComponent(a.cat)}">${a.cat}</a> ›
        <span>${a.title}</span>
      </div>
      <div class="article-page">
        <div class="article-content">
          <h1>${a.title}</h1>
          <div class="article-meta-bar">
            <span class="art-cat">${a.cat}</span>
            <span class="tag-pill">${a.level}</span>
            <span style="font-size:13px;color:var(--c-ink-3)">🗓️ ${formatDate(a.date)}</span>
            <span style="font-size:13px;color:var(--c-ink-3)">👁️ ${a.views?.toLocaleString('id-ID')} views</span>
          </div>
          <div class="article-body">${a.body}</div>
          <div class="article-source">📌 Sumber: ${a.src || 'Info Tokutei Ginou Peternakan'}</div>
        </div>

        ${related.length > 0 ? `
          <div style="margin-top:32px">
            <h3 style="font-family:var(--font-head);font-weight:700;margin-bottom:20px;font-size:18px">Artikel Terkait</h3>
            <div class="spa-art-grid">
              ${related.map(r => `
                <a href="#/artikel/${getSlug(r)}" class="art-card">
                  <div class="art-thumb">${r.thumb ? `<img src="${r.thumb}" alt="${r.title}" loading="lazy"/>` : '🐄'}</div>
                  <div class="art-body">
                    <div class="art-meta"><span class="art-cat">${r.cat}</span><span class="art-date">${formatDate(r.date)}</span></div>
                    <div class="art-title">${r.title}</div>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div style="margin-top:28px">
          <a href="#/artikel" class="btn btn-outline">← Kembali ke Daftar Artikel</a>
        </div>
      </div>
    </div>
  `;
}

// ================================================================
//  QUIZ PAGE
// ================================================================
function renderQuizPage(app) {
  app.innerHTML = `
    <div class="container section-sm">
      <div class="section-head">
        <h2 class="section-title">🎯 Quiz SSW Peternakan</h2>
        <p class="section-sub">Simulasi ujian keterampilan sektor peternakan sapi perah — 73 soal resmi</p>
      </div>
      <div class="quiz-wrapper">
        <div id="quiz-container"></div>
      </div>
    </div>
  `;

  // Initialize quiz engine
  if (typeof quizSapiPerah !== 'undefined') {
    window.quiz = new QuizEngine(quizSapiPerah, 'quiz-container');
  } else {
    $('#quiz-container').innerHTML = `<div class="not-found"><h2>Quiz tidak tersedia</h2><p>Pastikan file quiz-data.js sudah dimuat dengan benar.</p></div>`;
  }
}

// ================================================================
//  FAQ PAGE
// ================================================================
function renderFAQPage(app) {
  const faqs = [
    { q: 'Apa itu SSW (Tokutei Ginou)?', a: 'SSW (特定技能 / Tokutei Ginou) adalah skema izin tinggal kerja di Jepang untuk tenaga asing yang memiliki keahlian tertentu. Tersedia di 12 sektor industri yang mengalami kekurangan tenaga kerja, termasuk sektor peternakan dan agrikultur.' },
    { q: 'Apa bedanya SSW(1) dan SSW(2)?', a: 'SSW(1) adalah level dasar–menengah dengan masa tinggal maksimal 5 tahun dan tidak bisa membawa keluarga. SSW(2) adalah level mahir yang dapat diperpanjang lebih lama dan memungkinkan membawa keluarga ke Jepang (dengan syarat tertentu).' },
    { q: 'Ujian apa saja yang perlu lulus untuk SSW Peternakan?', a: 'Kamu perlu lulus: (1) Ujian bahasa Jepang minimal JFT-Basic atau JLPT N4, dan (2) Ujian keterampilan sektor pertanian/peternakan. Quiz di website ini mensimulasikan materi ujian keterampilan tersebut.' },
    { q: 'Berapa gaji pekerja SSW di Jepang?', a: 'Gaji pekerja SSW mengikuti standar upah minimum daerah (prefektur) di Jepang dan setara dengan pekerja lokal di posisi yang sama. Rata-rata berkisar antara ¥160.000–¥220.000 per bulan tergantung daerah dan perusahaan.' },
    { q: 'Apakah bisa langsung mendaftar tanpa pengalaman kerja di bidang peternakan?', a: 'Bisa, selama kamu lulus ujian keterampilan dan bahasa Jepang yang dipersyaratkan. Penting juga memiliki kontrak kerja dari perusahaan Jepang yang terdaftar sebagai penerima SSW.' },
    { q: 'Dokumen apa saja yang perlu disiapkan?', a: 'Dokumen umum yang perlu disiapkan antara lain: paspor, ijazah terakhir, sertifikat lulus ujian bahasa Jepang, sertifikat lulus ujian keterampilan, kontrak kerja dari perusahaan Jepang, dan dokumen tambahan dari lembaga pengirim resmi (LPMI/Sendagisha).' },
    { q: 'Apakah quiz di website ini sama persis dengan ujian resmi?', a: 'Quiz di sini adalah simulasi berdasarkan materi ujian resmi dari Saiba (Agricultural Skills Evaluation Center). Soal asli mungkin sedikit berbeda, namun materi dan cakupannya sangat relevan sebagai bahan latihan.' },
    { q: 'Berapa lama waktu yang dibutuhkan untuk persiapan SSW Peternakan?', a: 'Umumnya 6–12 bulan persiapan intensif: 3–6 bulan untuk bahasa Jepang ke level N4/JFT-Basic, dan 2–4 bulan untuk mempersiapkan ujian keterampilan teknis peternakan. Sangat disarankan mengikuti kursus resmi.' },
  ];

  app.innerHTML = `
    <div class="container section-sm">
      <div class="section-head">
        <h2 class="section-title">❓ FAQ — Pertanyaan Sering Ditanya</h2>
        <p class="section-sub">Jawaban atas pertanyaan umum seputar SSW Peternakan Jepang</p>
      </div>
      <div class="faq-list">
        ${faqs.map((f, i) => `
          <div class="faq-item" id="faq-${i}">
            <div class="faq-q" onclick="toggleFaq(${i})">
              ${f.q}
              <span class="faq-arrow">▼</span>
            </div>
            <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
          </div>
        `).join('')}
      </div>
      <div style="margin-top:40px;text-align:center">
        <p style="color:var(--c-ink-2);margin-bottom:20px">Masih ada pertanyaan lain? Hubungi kami via media sosial.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <a href="https://instagram.com/" target="_blank" class="social-btn ig">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            Instagram Kami
          </a>
          <a href="https://facebook.com/" target="_blank" class="social-btn fb">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            Facebook Kami
          </a>
        </div>
      </div>
    </div>
  `;
}

window.toggleFaq = function(i) {
  const item = document.getElementById(`faq-${i}`);
  item.classList.toggle('open');
};

// ================================================================
//  QUIZ ENGINE
// ================================================================
class QuizEngine {
  constructor(quizData, containerId) {
    this.quizData = quizData;
    this.containerId = containerId;
    this.currentQuestion = 0;
    this.userAnswers = [];
    this.score = 0;
    this.startTime = null;
    this.endTime = null;
    this.init();
  }

  get container() { return document.getElementById(this.containerId); }

  init() {
    this.currentQuestion = 0;
    this.userAnswers = new Array(this.quizData.questions.length).fill(null);
    this.score = 0;
    this.renderStart();
  }

  renderStart() {
    const c = this.container;
    if (!c) return;
    c.innerHTML = `
      <div class="quiz-start-screen">
        <div class="quiz-start-hero">
          <h2>${this.quizData.title}</h2>
          <p>${this.quizData.subtitle}</p>
        </div>
        <div class="quiz-start-body">
          <p style="color:var(--c-ink-2);margin-bottom:24px;font-size:15px">${this.quizData.description}</p>
          <div class="quiz-info-grid">
            <div class="quiz-info-box">
              <div class="qi-icon">📝</div>
              <div class="qi-val">${this.quizData.totalQuestions}</div>
              <div class="qi-label">Total Soal</div>
            </div>
            <div class="quiz-info-box">
              <div class="qi-icon">✅</div>
              <div class="qi-val">${this.quizData.passingScore}%</div>
              <div class="qi-label">Passing Score</div>
            </div>
            <div class="quiz-info-box">
              <div class="qi-icon">⏱️</div>
              <div class="qi-val">${this.quizData.timeLimit ? this.quizData.timeLimit + ' mnt' : '∞'}</div>
              <div class="qi-label">Waktu</div>
            </div>
          </div>
          <div class="quiz-instructions-box">
            <h4>📌 Petunjuk Pengerjaan</h4>
            <ul>
              <li>Baca setiap soal dengan teliti sebelum memilih jawaban</li>
              <li>Pilih satu jawaban yang paling tepat dari setiap soal</li>
              <li>Gunakan navigasi cepat untuk loncat antar soal</li>
              <li>Kamu bisa kembali dan mengubah jawaban sebelum selesai</li>
              <li>Klik "Selesai" di soal terakhir untuk melihat hasil</li>
            </ul>
          </div>
          <button class="btn-start-quiz" onclick="window.quiz.startQuiz()">🚀 Mulai Quiz Sekarang</button>
        </div>
      </div>
    `;
  }

  startQuiz() {
    this.startTime = new Date();
    this.currentQuestion = 0;
    this.userAnswers = new Array(this.quizData.questions.length).fill(null);
    this.renderQuestion();
  }

  renderQuestion() {
    const q = this.quizData.questions[this.currentQuestion];
    const total = this.quizData.totalQuestions;
    const curr = this.currentQuestion;
    const pct = ((curr + 1) / total * 100).toFixed(1);
    const c = this.container;
    if (!c) return;

    c.innerHTML = `
      <!-- Progress -->
      <div class="quiz-progress-wrap">
        <div class="quiz-progress-label">
          <span>Soal ${curr + 1} dari ${total}</span>
          <span>${pct}%</span>
        </div>
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <!-- Question -->
      <div class="q-card">
        <div class="q-header">
          <span class="q-num">Soal #${q.id}</span>
          <span class="q-pts">${q.points} poin</span>
        </div>
        <div class="q-text">${q.question}</div>
        ${q.image ? `<div style="text-align:center;margin:16px 0"><img src="${q.image}" style="max-width:100%;border-radius:12px" alt="Gambar soal"/></div>` : ''}
        <div class="q-options">
          ${q.options.map(opt => `
            <label class="q-option ${this.userAnswers[curr] === opt.id ? 'selected' : ''}">
              <input type="radio" name="q${curr}" value="${opt.id}"
                ${this.userAnswers[curr] === opt.id ? 'checked' : ''}
                onchange="window.quiz.selectAnswer('${opt.id}')"/>
              <span>${opt.text}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <!-- Navigation -->
      <div class="quiz-nav">
        <button class="btn-quiz-nav btn-quiz-prev" onclick="window.quiz.prevQ()" ${curr === 0 ? 'disabled' : ''}>← Sebelumnya</button>
        ${curr === total - 1
          ? `<button class="btn-quiz-nav btn-quiz-finish" onclick="window.quiz.finish()" ${!this.userAnswers[curr] ? 'disabled' : ''}>✅ Selesai & Lihat Hasil</button>`
          : `<button class="btn-quiz-nav btn-quiz-next" onclick="window.quiz.nextQ()" ${!this.userAnswers[curr] ? 'disabled' : ''}>Selanjutnya →</button>`
        }
      </div>

      <!-- Quick Nav -->
      <div class="quick-nav-box">
        <div class="quick-nav-label">🗺️ Navigasi Cepat:</div>
        <div class="quick-nav-grid">
          ${this.quizData.questions.map((_, idx) => `
            <button class="qn-btn ${idx === curr ? 'active' : ''} ${this.userAnswers[idx] ? 'answered' : ''}"
              onclick="window.quiz.jumpTo(${idx})">${idx + 1}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  selectAnswer(id) {
    this.userAnswers[this.currentQuestion] = id;
    this.renderQuestion();
  }
  nextQ() { if (this.currentQuestion < this.quizData.totalQuestions - 1) { this.currentQuestion++; this.renderQuestion(); window.scrollTo(0,0); } }
  prevQ() { if (this.currentQuestion > 0) { this.currentQuestion--; this.renderQuestion(); window.scrollTo(0,0); } }
  jumpTo(i) { this.currentQuestion = i; this.renderQuestion(); window.scrollTo(0,0); }

  finish() {
    const unanswered = this.userAnswers.filter(a => a === null).length;
    if (unanswered > 0 && !confirm(`Masih ada ${unanswered} soal belum dijawab. Yakin selesai?`)) return;
    this.endTime = new Date();
    this.calcScore();
    this.renderResults();
  }

  calcScore() {
    this.score = 0; this.correctCount = 0;
    this.quizData.questions.forEach((q, i) => {
      const correct = q.options.find(o => o.correct);
      if (this.userAnswers[i] === correct.id) { this.score += q.points; this.correctCount++; }
    });
    this.totalPoints = this.quizData.questions.reduce((s, q) => s + q.points, 0);
    this.percentage = ((this.score / this.totalPoints) * 100).toFixed(1);
  }

  renderResults() {
    const passed = parseFloat(this.percentage) >= this.quizData.passingScore;
    const mins = Math.floor((this.endTime - this.startTime) / 60000);
    const dashArr = (this.percentage * 2.83).toFixed(0);
    const c = this.container;
    if (!c) return;

    c.innerHTML = `
      <div class="quiz-result-screen">
        <div class="result-hero ${passed ? 'passed' : 'failed'}">
          <div class="result-hero-icon">${passed ? '🎉' : '😔'}</div>
          <h2>${passed ? 'Selamat! Kamu Lulus!' : 'Belum Lulus'}</h2>
          <p>${passed ? 'Kerja keras kamu terbayar! Terus pertahankan!' : 'Jangan menyerah — pelajari materi lagi dan coba sekali lagi!'}</p>
        </div>
        <div class="result-body">
          <div class="result-score-center">
            <div class="score-ring">
              <svg viewBox="0 0 100 100" width="160" height="160">
                <circle cx="50" cy="50" r="45" class="score-ring-bg"></circle>
                <circle cx="50" cy="50" r="45" class="score-ring-fill"
                  style="stroke-dasharray:${dashArr} 283;stroke:${passed ? 'var(--c-green)' : 'var(--c-red)'}"></circle>
              </svg>
              <div class="score-ring-text">${this.percentage}%</div>
            </div>
          </div>
          <div class="result-stats">
            <div class="r-stat"><div class="r-stat-val">${this.correctCount}/${this.quizData.totalQuestions}</div><div class="r-stat-label">Jawaban Benar</div></div>
            <div class="r-stat"><div class="r-stat-val">${this.score}/${this.totalPoints}</div><div class="r-stat-label">Total Poin</div></div>
            <div class="r-stat"><div class="r-stat-val">${mins} mnt</div><div class="r-stat-label">Waktu Pengerjaan</div></div>
          </div>
          <div class="result-actions">
            <button class="btn-result btn-result-review" onclick="window.quiz.renderReview()">📝 Review Jawaban</button>
            <button class="btn-result btn-result-retry" onclick="window.quiz.init()">🔄 Coba Lagi</button>
          </div>
        </div>
      </div>
    `;
  }

  renderReview() {
    const c = this.container;
    if (!c) return;
    c.innerHTML = `
      <div class="review-screen">
        <div style="margin-bottom:24px">
          <h2 style="font-family:var(--font-head);font-size:24px;font-weight:800;margin-bottom:8px">📝 Review Jawaban</h2>
          <p style="color:var(--c-ink-2)">Pelajari jawaban benar dan penjelasannya</p>
        </div>
        <div class="review-summary-bar">
          <span class="rsb-chip correct">✅ Benar: ${this.correctCount}</span>
          <span class="rsb-chip wrong">❌ Salah: ${this.quizData.totalQuestions - this.correctCount}</span>
        </div>
        <div class="review-list">
          ${this.quizData.questions.map((q, i) => {
            const correct = q.options.find(o => o.correct);
            const userAns = this.userAnswers[i];
            const isCorrect = userAns === correct.id;
            const userOpt = q.options.find(o => o.id === userAns);
            return `
              <div class="review-item ${isCorrect ? 'correct' : 'wrong'}">
                <div class="review-item-top">
                  <span class="review-q-num">Soal #${q.id}</span>
                  <span class="review-status">${isCorrect ? '✅ Benar' : '❌ Salah'}</span>
                </div>
                <div class="review-q-text">${q.question}</div>
                ${!isCorrect ? `<div class="review-ans-box your"><strong>Jawaban kamu:</strong> ${userOpt ? userOpt.text : 'Tidak dijawab'}</div>` : ''}
                <div class="review-ans-box correct-ans"><strong>Jawaban benar:</strong> ${correct.text}</div>
                <div class="review-explanation">💡 <strong>Penjelasan:</strong> ${q.explanation}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <button class="btn-result btn-result-retry" onclick="window.quiz.renderResults()">← Kembali ke Hasil</button>
          <button class="btn-result btn-result-review" onclick="window.quiz.init()">🔄 Coba Lagi</button>
        </div>
      </div>
    `;
    window.scrollTo(0, 0);
  }
}

// ================================================================
//  FADE-UP ANIMATION
// ================================================================
function initFadeUp() {
  const els = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ================================================================
//  INIT
// ================================================================
document.getElementById('year').textContent = new Date().getFullYear();
router();
