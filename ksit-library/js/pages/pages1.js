// ═══════════════════════════════════════════
// KSIT Library Portal — Page Renderers (Part 1)
// Home, Books, Digital Library
// ═══════════════════════════════════════════

// ── Helpers ──────────────────────────────────
function getIcon(name) {
  const icons = {
    heart: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    heartSolid: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    clock: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
    arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`
  };
  return icons[name] || '';
}

function bookCard(book, compact=false) {
  const wished = State.wishlist.includes(book.id);
  return `
  <div class="book-card" data-id="${book.id}">
    <div class="book-cover-wrap">
      <img src="${book.cover}" alt="${book.title}" class="book-cover" loading="lazy" onerror="this.src='https://via.placeholder.com/150x200/F4F3F0/1C1C1E?text=Cover'">
      <button class="wish-btn ${wished?'active':''}" data-id="${book.id}" onclick="toggleWishlist(${book.id})">${wished?getIcon('heartSolid'):getIcon('heart')}</button>
      <span class="badge ${book.available?'badge-available':'badge-unavailable'}">${book.available?'Available':'Checked Out'}</span>
    </div>
    <div class="book-info">
      <span class="book-cat">${book.category}</span>
      <h3 class="book-title">${book.title}</h3>
      <p class="book-author">${book.author}</p>
      ${!compact?`<button class="btn-reserve ${book.available?'':'btn-disabled'}" onclick="${book.available?`showToast('Reservation confirmed.','success')`:`showToast('Added to waitlist.','info')`}">${book.available?'Reserve':'Waitlist'}</button>`:''}
    </div>
  </div>`;
}

// ═══════════════════════════════════════════
// HOME PAGE
// ═══════════════════════════════════════════

function renderHome() {
  document.getElementById('page-home').innerHTML = `
  <!-- HERO -->
  <section class="hero">
    <div class="container" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-20); align-items: center; width: 100%;">
      <div class="hero-content">
        <div class="hero-badge reveal">KSIT Library Portal &mdash; Est. 1986</div>
        <h1 class="hero-title reveal anim-delay-1">The Art of<br><em>Academic</em><br>Discovery.</h1>
        <p class="hero-tagline reveal anim-delay-2">An institutional-grade platform for 12,500+ volumes, curated digital archives, and a research collection built for tomorrow's engineers.</p>
        <div class="hero-actions reveal anim-delay-3">
          <button class="btn-primary" data-page="books">Browse Collection</button>
          <button class="btn-outline" data-page="digital">Digital Archive</button>
        </div>
        <div class="hero-stats reveal anim-delay-4">
          <div class="hero-stat"><span class="hero-stat-num" data-count="12500">0</span><span>Volumes</span></div>
          <div class="hero-stat"><span class="hero-stat-num" data-count="450">0</span><span>Journals</span></div>
          <div class="hero-stat"><span class="hero-stat-num" data-count="2800">0</span><span>Scholars</span></div>
        </div>
      </div>
      <!-- Architectural Library Blueprint Visual -->
      <div class="hero-visual reveal anim-delay-2">
        <div class="blueprint-container">
          <!-- Tracing paper overlay card -->
          <div class="blueprint-overlay-card">
            <span class="bp-doc-title">KSIT LIBRARY ELEVATION & PLANNING</span>
            <span class="bp-doc-scale">DRAFT v2.4 // SCALE 1:50</span>
          </div>
          <!-- The main SVG blueprint -->
          <svg class="blueprint-svg" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Grid pattern background -->
            <defs>
              <pattern id="blueprint-grid" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(244, 243, 240, 0.04)" stroke-width="0.75" />
                <circle cx="0" cy="0" r="1.2" fill="rgba(244, 243, 240, 0.12)" />
              </pattern>
            </defs>
            <rect width="500" height="500" fill="url(#blueprint-grid)" />

            <!-- Outer border of drafting sheet -->
            <rect x="15" y="15" width="470" height="470" stroke="rgba(244, 243, 240, 0.08)" stroke-width="1" />
            <rect x="20" y="20" width="460" height="460" stroke="rgba(244, 243, 240, 0.04)" stroke-width="0.5" />

            <!-- Isometric Bookcase 1 (Left background) -->
            <path d="M 60,180 L 180,120 L 180,340 L 60,400 Z" stroke="rgba(197, 168, 128, 0.25)" stroke-width="1" />
            <path d="M 60,180 L 180,120 M 60,225 L 180,165 M 60,270 L 180,210 M 60,315 L 180,255 M 60,360 L 180,300" stroke="rgba(197, 168, 128, 0.25)" stroke-width="1" />
            <path d="M 100,160 L 100,380 M 140,140 L 140,360" stroke="rgba(197, 168, 128, 0.15)" stroke-width="0.75" />

            <!-- Isometric Study Table / Columns (Center-Right foreground) -->
            <polygon points="200,320 360,240 420,270 260,350" stroke="rgba(244, 243, 240, 0.3)" stroke-width="1.2" fill="rgba(13, 17, 23, 0.4)" />
            <!-- Table legs -->
            <line x1="200" y1="320" x2="200" y2="380" stroke="rgba(244, 243, 240, 0.2)" stroke-width="1" />
            <line x1="360" y1="240" x2="360" y2="300" stroke="rgba(244, 243, 240, 0.2)" stroke-width="1" />
            <line x1="420" y1="270" x2="420" y2="330" stroke="rgba(244, 243, 240, 0.2)" stroke-width="1" />
            <line x1="260" y1="350" x2="260" y2="410" stroke="rgba(244, 243, 240, 0.2)" stroke-width="1" />
            <!-- Table central dividers -->
            <line x1="280" y1="280" x2="340" y2="310" stroke="rgba(197, 168, 128, 0.4)" stroke-width="0.8" />
            
            <!-- Seating wireframe (Chairs) -->
            <!-- Chair 1 -->
            <polygon points="175,325 215,305 235,315 195,335" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />
            <line x1="175" y1="325" x2="175" y2="355" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />
            <line x1="215" y1="305" x2="215" y2="335" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />
            <!-- Chair backrest -->
            <path d="M 175,325 L 175,295 L 215,275 L 215,305" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />

            <!-- Chair 2 -->
            <polygon points="280,375 320,355 340,365 300,385" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />
            <line x1="280" y1="375" x2="280" y2="405" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />
            <line x1="320" y1="355" x2="320" y2="385" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />
            <!-- Chair backrest -->
            <path d="M 280,375 L 280,345 L 320,325 L 320,355" stroke="rgba(197, 168, 128, 0.3)" stroke-width="0.8" />

            <!-- Curved ceiling arch wireframes (Top architectural framework) -->
            <path d="M 60,100 C 120,40 240,40 300,100" stroke="rgba(244, 243, 240, 0.15)" stroke-width="0.75" stroke-dasharray="4,4" />
            <path d="M 180,100 C 240,40 360,40 420,100" stroke="rgba(244, 243, 240, 0.15)" stroke-width="0.75" stroke-dasharray="4,4" />
            <!-- Columns/Supports -->
            <line x1="60" y1="100" x2="60" y2="180" stroke="rgba(244, 243, 240, 0.1)" stroke-width="0.75" />
            <line x1="180" y1="100" x2="180" y2="120" stroke="rgba(244, 243, 240, 0.1)" stroke-width="0.75" />
            <line x1="300" y1="100" x2="300" y2="210" stroke="rgba(244, 243, 240, 0.1)" stroke-width="0.75" />
            <line x1="420" y1="100" x2="420" y2="270" stroke="rgba(244, 243, 240, 0.1)" stroke-width="0.75" />

            <!-- Coordinate systems / Rulers -->
            <!-- Left axis tick marks -->
            <path d="M 15,50 L 25,50 M 15,100 L 25,100 M 15,150 L 25,150 M 15,200 L 25,200 M 15,250 L 25,250 M 15,300 L 25,300 M 15,350 L 25,350 M 15,400 L 25,400 M 15,450 L 25,450" stroke="rgba(244, 243, 240, 0.2)" stroke-width="0.75" />
            <!-- Tiny labels for ticks -->
            <text x="28" y="53" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">00.50</text>
            <text x="28" y="103" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">01.00</text>
            <text x="28" y="153" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">01.50</text>
            <text x="28" y="203" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">02.00</text>
            <text x="28" y="253" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">02.50</text>
            <text x="28" y="303" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">03.00</text>
            <text x="28" y="353" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">03.50</text>
            <text x="28" y="403" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">04.00</text>
            <text x="28" y="453" fill="rgba(244,243,240,0.3)" font-size="6" font-family="monospace">04.50</text>

            <!-- North Arrow Indicator (animated rotation via CSS) -->
            <g class="blueprint-compass" transform="translate(420, 60)">
              <circle r="25" fill="none" stroke="rgba(197, 168, 128, 0.4)" stroke-width="0.75" />
              <circle r="22" fill="none" stroke="rgba(197, 168, 128, 0.1)" stroke-width="0.5" stroke-dasharray="2,2" />
              <!-- Needle -->
              <line x1="0" y1="-28" x2="0" y2="28" stroke="var(--clr-brass)" stroke-width="1" />
              <polygon points="0,-28 -5,-15 5,-15" fill="var(--clr-brass)" />
              <text x="8" y="-12" fill="rgba(197, 168, 128, 0.5)" font-size="8" font-family="serif">N</text>
              <line x1="-28" y1="0" x2="28" y2="0" stroke="rgba(197, 168, 128, 0.2)" stroke-width="0.5" />
            </g>

            <!-- Technical Callouts & Annotations -->
            <!-- Elevation Indicator -->
            <g transform="translate(320, 160)">
              <line x1="0" y1="0" x2="60" y2="0" stroke="rgba(244, 243, 240, 0.4)" stroke-width="0.75" />
              <line x1="0" y1="0" x2="-15" y2="-15" stroke="rgba(244, 243, 240, 0.4)" stroke-width="0.75" />
              <circle cx="0" cy="0" r="3" fill="var(--clr-brass)" />
              <text x="10" y="-8" fill="rgba(244,243,240,0.7)" font-size="8" font-family="monospace">EL. +3,450</text>
              <text x="10" y="8" fill="var(--clr-brass)" font-size="6" font-family="monospace">ROOF LINE T.O.B.</text>
            </g>

            <!-- Bookcase Dimension line -->
            <g transform="translate(60, 430)">
              <line x1="0" y1="0" x2="120" y2="-60" stroke="rgba(197, 168, 128, 0.6)" stroke-width="0.75" />
              <!-- Dimension ticks -->
              <line x1="0" y1="-5" x2="0" y2="5" stroke="rgba(197, 168, 128, 0.6)" stroke-width="1" />
              <line x1="120" y1="-65" x2="120" y2="-55" stroke="rgba(197, 168, 128, 0.6)" stroke-width="1" />
              <text x="40" y="-30" fill="var(--clr-brass)" font-size="8" font-family="monospace" transform="rotate(-26.5)">18,400 mm</text>
            </g>

            <!-- Dynamic dashed layout path (drawn via stroke-dashoffset animation) -->
            <path class="blueprint-flow-path" d="M 60,340 C 120,380 200,350 260,350 C 320,350 360,290 420,270" stroke="rgba(197, 168, 128, 0.5)" stroke-width="1" stroke-dasharray="5,5" fill="none" />
            
            <!-- Tiny detailed label details -->
            <rect x="350" y="445" width="130" height="30" fill="rgba(13, 17, 23, 0.8)" stroke="rgba(244, 243, 240, 0.15)" stroke-width="0.75" />
            <text x="356" y="455" fill="rgba(244,243,240,0.8)" font-size="6" font-family="monospace" font-weight="bold">KSIT ACADEMIC HALLS</text>
            <text x="356" y="463" fill="rgba(244,243,240,0.5)" font-size="5" font-family="monospace">DWG NO: AR-EIT-2026</text>
            <text x="356" y="471" fill="rgba(244,243,240,0.5)" font-size="5" font-family="monospace">SHEET: 01 OF 04</text>
          </svg>
          <div class="blueprint-legend">
            <span class="bp-legend-item"><span class="bp-dot bp-pulse"></span>ACTIVE DRAFTING SYSTEM</span>
            <span class="bp-legend-item">SHEET_REF: AR-04.CSE</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- QUICK SEARCH -->
  <section class="quick-search-section">
    <div class="container">
      <p class="search-eyebrow reveal">Search the Collection</p>
      <div class="quick-search-wrap reveal">
        <div class="quick-search-box">
          <span class="qs-icon">${getIcon('search')}</span>
          <input type="text" id="qs-input" placeholder="Search by title, author, subject or ISBN…" class="quick-search-input" oninput="liveSearch(this.value)">
          <button class="qs-btn" onclick="navigate('books')">Search</button>
        </div>
        <div class="qs-suggestions" id="qs-suggestions"></div>
      </div>
    </div>
  </section>

  <!-- HOURS & ANNOUNCEMENTS -->
  <section class="section-sm">
    <div class="container grid-2col">
      <div class="card hours-card reveal">
        <div class="card-header-row">
          <h3>Library Hours</h3>
          <div class="hours-status" id="lib-status"></div>
        </div>
        <div class="hours-row"><span>Monday – Saturday</span><strong>8:30 AM – 4:00 PM</strong></div>
        <div class="hours-row"><span>Examination Period</span><strong>8:30 AM – 8:00 PM</strong></div>
        <div class="hours-row"><span>Sunday & Holidays</span><strong class="text-muted">Closed</strong></div>
      </div>
      
      <div class="card announcements-card reveal anim-delay-1">
        <div class="card-header-row">
          <h3>Bulletin</h3>
          <span class="badge badge-new">Updates</span>
        </div>
        <div class="announce-list">
          ${ANNOUNCEMENTS.map(a=>`
          <div class="announce-item">
            <div>
              <strong>${a.title}</strong>
              <p class="text-xs text-secondary mt-1">${a.date}</p>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURED BOOKS CAROUSEL -->
  <section class="section">
    <div class="container">
      <div class="section-label">Curated</div>
      <div class="flex-between mb-6">
        <h2 class="section-title">Featured Editions</h2>
        <button class="btn-ghost" data-page="books">View Directory ${getIcon('arrowRight')}</button>
      </div>
      <div class="carousel-wrap">
        <div class="books-carousel" id="featured-carousel">
          ${BOOKS.slice(0,8).map(b=>bookCard(b,false)).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- BOOK OF THE WEEK -->
  <section class="section-sm book-of-week-section">
    <div class="container">
      <div class="botw-card reveal">
        <img src="${BOOK_OF_WEEK.cover}" alt="${BOOK_OF_WEEK.title}" class="botw-cover" onerror="this.src='https://via.placeholder.com/300x450/F4F3F0/1C1C1E?text=Cover'">
        <div class="botw-info">
          <div class="botw-label">Volume of the Week</div>
          <h2>${BOOK_OF_WEEK.title}</h2>
          <p class="botw-author">${BOOK_OF_WEEK.author}</p>
          <p class="botw-desc">${BOOK_OF_WEEK.description}</p>
          <div class="botw-meta">
            <span>Available</span>
            <span>•</span>
            <span>${BOOK_OF_WEEK.pages} pages</span>
            <span>•</span>
            <span>${BOOK_OF_WEEK.year}</span>
          </div>
          <div class="botw-actions">
            <button class="btn-primary" onclick="showToast('Reservation confirmed.','success')">Reserve Now</button>
            <button class="btn-outline" onclick="toggleWishlist(${BOOK_OF_WEEK.id})">Add to List</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CATEGORIES -->
  <section class="section">
    <div class="container">
      <div class="section-label">Directory</div>
      <h2 class="section-title reveal">Disciplines</h2>
      <div class="categories-grid">
        ${[
          {name:'Computer Science',count:312},
          {name:'Electronics & Communication',count:241},
          {name:'Mechanical Engineering',count:198},
          {name:'Civil Engineering',count:176},
          {name:'Applied Mathematics',count:143},
          {name:'Core Sciences',count:289},
          {name:'Competitive Exams',count:421},
          {name:'Aptitude & Logic',count:187}
        ].map((c,i)=>`
        <div class="cat-card reveal anim-delay-${(i%4)}" onclick="filterByCategory('${c.name}')">
          <h4>${c.name}</h4>
          <span class="cat-count">${c.count} volumes</span>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- QUOTE BANNER -->
  <section class="section quote-section">
    <div class="container">
      <div class="quote-card reveal">
        <blockquote>"The more that you read, the more things you will know. The more that you learn, the more places you'll go."</blockquote>
        <cite>Dr. Seuss</cite>
      </div>
    </div>
  </section>

  <!-- LEADERBOARD -->
  <section class="section-sm">
    <div class="container">
      <div class="section-label reveal">Community</div>
      <h2 class="section-title reveal">Top Scholars</h2>
      <div class="leaderboard-card reveal">
        ${TOP_READERS.map(r=>`
        <div class="leader-row ${r.isUser?'is-user':''}">
          <span class="leader-rank">${r.badge.replace(/🥇|🥈|🥉|🏅|🎖️/g, (m, o) => {
            if(m==='🥇') return '01'; if(m==='🥈') return '02'; if(m==='🥉') return '03'; return '04';
          })}</span>
          <div class="leader-avatar">${r.name.split(' ').map(n=>n[0]).join('')}</div>
          <div class="leader-info"><strong>${r.name}</strong><span>${r.dept}</span></div>
          <div class="leader-bar"><div class="leader-fill" style="width:${(r.booksRead/48)*100}%"></div></div>
          <span class="leader-count">${r.booksRead} vols</span>
        </div>`).join('')}
      </div>
    </div>
  </section>`;

  // Wire up nav links inside rendered page
  document.querySelectorAll('#page-home [data-page]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); navigate(el.dataset.page); });
  });

  // Hero stats animation
  setTimeout(() => {
    document.querySelectorAll('.hero-stat-num').forEach(el => {
      animateCounter(el, parseInt(el.dataset.count));
    });
  }, 500);

  // Library status
  const now = new Date();
  const h = now.getHours(), m = now.getMinutes();
  const open = (h > 8 || (h===8 && m>=30)) && h < 16;
  document.getElementById('lib-status').innerHTML =
    `<span class="lib-status-dot" style="background:${open?'var(--clr-olive)':'var(--clr-charcoal)'}"></span> ${open?'Open':'Closed'}`;

  // Quick search live
  window.liveSearch = function(val) {
    const sug = document.getElementById('qs-suggestions');
    if (!val.trim()) { sug.innerHTML=''; return; }
    const results = BOOKS.filter(b => b.title.toLowerCase().includes(val.toLowerCase()) || b.author.toLowerCase().includes(val.toLowerCase())).slice(0,5);
    sug.innerHTML = results.length
      ? results.map(b=>`<div class="qs-item" onclick="navigate('books')"><span style="color:var(--text-secondary)">${b.available?'•':'◦'}</span> <strong>${b.title}</strong> <span class="text-secondary">— ${b.author}</span></div>`).join('')
      : `<div class="qs-item text-muted">No records found.</div>`;
  };

  window.filterByCategory = function(cat) { navigate('books'); setTimeout(()=>filterBooks(cat),100); };
}

// ═══════════════════════════════════════════
// BOOK EXPLORER
// ═══════════════════════════════════════════

let bookFilter = { search:'', category:'All' };

function filterBooks(cat) {
  if (cat) bookFilter.category = cat;
  const search = bookFilter.search.toLowerCase();
  const filtered = BOOKS.filter(b => {
    const matchCat = bookFilter.category === 'All' || b.category === bookFilter.category || b.category.includes(bookFilter.category);
    const matchSearch = !search || b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search) || b.category.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  const grid = document.getElementById('books-grid');
  if (!grid) return;
  grid.innerHTML = filtered.length
    ? filtered.map(b=>bookCard(b)).join('')
    : `<div class="no-results col-span-full"><h3>No records found.</h3><p>Please try a different query.</p></div>`;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.dataset.cat === bookFilter.category));
  setTimeout(()=>observeReveal(),50);
}

function renderBooks() {
  const cats = ['All','Engineering','CSE','ECE','Mechanical','Civil','Mathematics','Aptitude','Competitive Exams'];
  document.getElementById('page-books').innerHTML = `
  <section class="section">
    <div class="container">
      <div class="section-label">Directory</div>
      <h1 class="section-title">Book Discovery</h1>
      
      <div class="books-toolbar">
        <div class="search-box">
          <span style="color:var(--text-secondary)">${getIcon('search')}</span>
          <input type="text" id="book-search" placeholder="Search by title, author, or ISBN..." oninput="bookFilter.search=this.value;filterBooks()">
        </div>
        <div class="result-count" id="result-count">${BOOKS.length} volumes</div>
      </div>
      
      <div class="filter-chips">
        ${cats.map(c=>`<button class="filter-chip ${c==='All'?'active':''}" data-cat="${c}" onclick="bookFilter.category='${c}';filterBooks()">${c}</button>`).join('')}
      </div>
      
      <div class="books-grid" id="books-grid">
        ${BOOKS.map(b=>bookCard(b)).join('')}
      </div>
    </div>
  </section>`;
}

// ═══════════════════════════════════════════
// DIGITAL LIBRARY
// ═══════════════════════════════════════════

function renderDigital() {
  const tabs = ['eBooks','Journals','Question Papers','Lecture Notes','Syllabus','Research'];
  document.getElementById('page-digital').innerHTML = `
  <section class="section">
    <div class="container">
      <div class="section-label">Archive</div>
      <h1 class="section-title">Digital Archive</h1>
      
      <div class="tab-bar">
        ${tabs.map((t,i)=>`<button class="tab-btn ${i===0?'active':''}" onclick="switchDigitalTab(${i},this)">${t}</button>`).join('')}
      </div>
      
      <div id="digital-content"></div>
    </div>
  </section>`;
  renderDigitalTab(0);
  window.switchDigitalTab = function(i, btn) {
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderDigitalTab(i);
  };
}

function renderDigitalTab(i) {
  const el = document.getElementById('digital-content');
  const tabData = [
    { key:'ebooks', title:'eBooks', renderer: r => `
      <div class="digital-card reveal">
        <div class="dc-info">
          <span class="dc-badge">${r.format}</span>
          <h4>${r.title}</h4>
          <p class="text-sm text-secondary">${r.author} • ${r.size}</p>
        </div>
        <button class="btn-download" onclick="showToast('Initiating download...','info')">Download</button>
      </div>` },
    { key:'journals', title:'Journals', renderer: r => `
      <div class="digital-card reveal">
        <div class="dc-info">
          <span class="dc-badge">${r.access}</span>
          <h4>${r.title}</h4>
          <p class="text-sm text-secondary">${r.publisher} • ${r.year}</p>
        </div>
        <button class="btn-download" onclick="showToast('Redirecting to journal...','info')">Access</button>
      </div>` },
    { key:'questionPapers', title:'Question Papers', renderer: r => `
      <div class="digital-card reveal">
        <div class="dc-info">
          <h4>${r.title}</h4>
          <p class="text-sm text-secondary">${r.sem} • ${r.subject} • ${r.year}</p>
        </div>
        <button class="btn-download" onclick="showToast('Initiating download...','info')">Download</button>
      </div>` },
    { key:'lectureNotes', title:'Lecture Notes', renderer: r => `
      <div class="digital-card reveal">
        <div class="dc-info">
          <h4>${r.title}</h4>
          <p class="text-sm text-secondary">${r.author} • ${r.sem} • ${r.size}</p>
        </div>
        <button class="btn-download" onclick="showToast('Initiating download...','info')">Download</button>
      </div>` },
    { key:'syllabus', title:'Syllabus', renderer: r => `
      <div class="digital-card reveal">
        <div class="dc-info">
          <h4>${r.title}</h4>
          <p class="text-sm text-secondary">${r.dept} • ${r.scheme} • Semesters ${r.sems}</p>
        </div>
        <button class="btn-download" onclick="showToast('Initiating download...','info')">Download</button>
      </div>` },
    { key:'research', title:'Research', renderer: r => `
      <div class="digital-card reveal">
        <div class="dc-info">
          <span class="dc-badge">${r.type}</span>
          <h4>${r.title}</h4>
          <p class="text-sm text-secondary">${r.author} • ${r.year}</p>
        </div>
        <button class="btn-download" onclick="showToast('Redirecting...','info')">Access Paper</button>
      </div>` }
  ];
  const tab = tabData[i];
  const items = DIGITAL_RESOURCES[tab.key];
  el.innerHTML = `<div class="digital-grid">${items.map(tab.renderer).join('')}</div>`;
  setTimeout(()=>observeReveal(),50);
}
