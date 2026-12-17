// PharmaDeck · Dr. Gulyás Dóra Zita – Fő alkalmazás logika
(function() {
  const STORAGE_KEY = "pharmadeck_dori_v1";
  const CARDS = window.PHARMA_CARDS || [];
  const CATEGORIES = window.PHARMA_CATEGORIES || [];
  const QUOTES = window.PHARMA_QUOTES || [];
  const ILLUSTRATIONS = window.PHARMA_ILLUSTRATIONS || {};

  // Kis minimalista orvosi SVG ikonok a Mellékhatások dobozhoz
  const SE_ICONS = {
    heart: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
    wind: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>`,
    snowflake: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="M20 16l-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/></svg>`,
    moon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    alert: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    zap: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    droplet: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    flame: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    pill: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5 19 12a4.95 4.95 0 1 0-7-7l-8.5 8.5a4.95 4.95 0 1 0 7 7z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/></svg>`,
    ear: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/></svg>`,
    sun: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>`,
    brain: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    bone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5z"/></svg>`,
    baby: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    shield: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
  };

  // Állapot betöltése localStorage-ból
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      currentIndex: 0,
      learned: [],
      favs: [],
      bestQuizPct: null,
      lastQuoteIdx: -1,
      darkCards: false
    };
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // Segédfüggvények
  function getCategory(catId) {
    return CATEGORIES.find(c => c.id === catId) || { name: "Farmakológia", color: "#0d9488" };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ===== TÉMA VÁLTÁS =====
  if (state.darkCards) document.body.classList.add("dark-cards");
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.darkCards = !state.darkCards;
    document.body.classList.toggle("dark-cards", state.darkCards);
    saveState();
  });

  // ===== NÉZETVÁLTÁS =====
  const views = {
    home: document.getElementById("view-home"),
    cards: document.getElementById("view-cards"),
    list: document.getElementById("view-list"),
    quiz: document.getElementById("view-quiz")
  };
  const navItems = document.querySelectorAll(".nav-item");

  function switchView(name) {
    Object.keys(views).forEach(k => views[k].classList.toggle("active", k === name));
    navItems.forEach(btn => btn.classList.toggle("active", btn.dataset.view === name));
    window.scrollTo({ top: 0, behavior: "instant" });
    if (name === "home") updateHomeStats();
    if (name === "cards") renderCard();
    if (name === "list") renderList();
  }

  navItems.forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));
  document.getElementById("brandHomeBtn").addEventListener("click", () => switchView("home"));

  // ===== KEZDŐKÉPERNYŐ & IDÉZET ROTÁCIÓ =====
  function showRandomQuote() {
    if (!QUOTES.length) return;
    let idx = Math.floor(Math.random() * QUOTES.length);
    if (QUOTES.length > 1 && idx === state.lastQuoteIdx) {
      idx = (idx + 1 + Math.floor(Math.random() * (QUOTES.length - 1))) % QUOTES.length;
    }
    state.lastQuoteIdx = idx;
    saveState();
    const q = QUOTES[idx];
    document.getElementById("dailyQuoteText").textContent = `„${q.text}”`;
    document.getElementById("dailyQuoteAuthor").textContent = `— ${q.author}`;
  }

  document.getElementById("newQuoteBtn").addEventListener("click", showRandomQuote);

  function updateHomeStats() {
    document.getElementById("statLearned").textContent = `${state.learned.length} / ${CARDS.length}`;
    document.getElementById("statFavs").textContent = `${state.favs.length}`;
    document.getElementById("statBestQuiz").textContent = state.bestQuizPct !== null ? `${state.bestQuizPct}%` : "–";
    document.getElementById("homeCatTotal").textContent = `${CARDS.length} kártya · ${CATEGORIES.length} terület`;
  }

  function renderHomeCategories() {
    const container = document.getElementById("homeCategoryTiles");
    container.innerHTML = CATEGORIES.map(cat => {
      const count = CARDS.filter(c => c.categoryId === cat.id).length;
      return `
        <button class="cat-tile" type="button" data-cat="${cat.id}">
          <div class="cat-tile-top">
            <span class="cat-dot" style="background:${cat.color}"></span>
            <span class="cat-count">${count} kártya</span>
          </div>
          <div class="cat-tile-title">${escapeHtml(cat.name)}</div>
        </button>
      `;
    }).join("");

    container.querySelectorAll(".cat-tile").forEach(tile => {
      tile.addEventListener("click", () => {
        activeListCategory = tile.dataset.cat;
        document.getElementById("listSearchInput").value = "";
        updateSearchClear();
        renderFilterChips();
        switchView("list");
      });
    });
  }

  document.getElementById("homeOpenCardsBtn").addEventListener("click", () => switchView("cards"));
  document.getElementById("homeStartQuizBtn").addEventListener("click", () => switchView("quiz"));

  // ===== KÁRTYA NÉZET (8 DOBOZOS STRUKTÚRA) =====
  function renderCard() {
    if (!CARDS.length) return;
    if (state.currentIndex < 0) state.currentIndex = CARDS.length - 1;
    if (state.currentIndex >= CARDS.length) state.currentIndex = 0;
    const card = CARDS[state.currentIndex];
    const cat = getCategory(card.categoryId);
    const isLearned = state.learned.includes(card.id);
    const isFav = state.favs.includes(card.id);

    document.getElementById("deckCounterText").textContent = `${card.number} / ${CARDS.length}`;
    const learnedBtn = document.getElementById("toggleLearnedBtn");
    learnedBtn.classList.toggle("is-learned", isLearned);
    learnedBtn.textContent = isLearned ? "✓ Megtanulva" : "✓ Megvan";

    const favBtn = document.getElementById("toggleFavBtn");
    favBtn.classList.toggle("is-fav", isFav);
    favBtn.textContent = isFav ? "★ Kedvenc" : "☆";

    const svgArt = ILLUSTRATIONS[card.mechanism.svg] || ILLUSTRATIONS.heart;

    const html = `
      <div class="card-accent-bar" style="background:${cat.color}"></div>
      <div class="card-inner">
        <div class="card-meta-row">
          <div class="card-cat-label" style="color:${cat.color}">
            <span class="card-cat-square" style="background:${cat.color}"></span>
            <span>${escapeHtml(cat.name)} · ${card.number}</span>
          </div>
          <span class="card-chapter">${escapeHtml(card.chapter)}</span>
        </div>

        <h2 class="card-main-title" style="color:${cat.color}">${escapeHtml(card.title)}</h2>

        <div class="card-badges">
          ${card.badges.map((b, idx) => `
            <span class="c-badge ${idx === 0 ? "c-badge-primary" : "c-badge-outline"}">${escapeHtml(b)}</span>
          `).join("")}
        </div>

        <!-- 2. MIRE VALÓ -->
        <div class="card-box">
          <div class="card-box-head">
            <span class="box-num">2</span>
            <span class="box-title">Mire való</span>
          </div>
          <ul class="bullet-list">
            ${card.indications.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>

        <!-- 3. HOGYAN HAT -->
        <div class="card-box">
          <div class="card-box-head">
            <span class="box-num">3</span>
            <span class="box-title">Hogyan hat</span>
          </div>
          <div class="mech-illustration">${svgArt}</div>
          <p class="mech-text">${escapeHtml(card.mechanism.text)}</p>
          <p class="mech-simple">${escapeHtml(card.mechanism.simple)}</p>
        </div>

        <!-- 4. MELLÉKHATÁSOK -->
        <div class="card-box">
          <div class="card-box-head">
            <span class="box-num">4</span>
            <span class="box-title">Mellékhatások</span>
          </div>
          <div class="se-grid">
            ${card.sideEffects.map(se => `
              <div class="se-item">
                <span class="se-ico">${SE_ICONS[se.icon] || SE_ICONS.alert}</span>
                <span>${escapeHtml(se.text)}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- 5. MIRE FIGYELJ -->
        <div class="card-box">
          <div class="card-box-head">
            <span class="box-num">5</span>
            <span class="box-title">Mire figyelj</span>
          </div>
          <div class="watch-cols">
            <div>
              <div class="watch-col-title">Adás előtt</div>
              <ul class="watch-list">
                ${card.watchBefore.map(w => `<li>${escapeHtml(w)}</li>`).join("")}
              </ul>
            </div>
            <div>
              <div class="watch-col-title">Adás után</div>
              <ul class="watch-list">
                ${card.watchAfter.map(w => `<li>${escapeHtml(w)}</li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="critical-strip">${escapeHtml(card.criticalBanner)}</div>
        </div>

        <!-- 6. FIGYELEM & INTERAKCIÓK -->
        <div class="card-box box-warn">
          <div class="card-box-head">
            <span class="box-num">6</span>
            <span class="box-title">Figyelem & Interakciók</span>
          </div>
          <ul class="bullet-list">
            ${card.interactions.map(inter => `<li>${escapeHtml(inter)}</li>`).join("")}
          </ul>
        </div>

        <!-- 7. KERESKEDELMI NEVEK MAGYARORSZÁGON -->
        <div class="card-box">
          <div class="card-box-head">
            <span class="box-num">7</span>
            <span class="box-title">Kereskedelmi nevek Magyarországon</span>
          </div>
          <div class="brand-rows">
            ${card.brandNames.map(bn => `
              <div class="brand-row">
                <span class="brand-generic">${escapeHtml(bn.generic)}</span>
                <span class="brand-trade">${escapeHtml(bn.names)}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- 8. ÍGY JEGYEZD MEG -->
        <div class="card-box box-mnemonic">
          <div class="card-box-head">
            <span class="box-num">8</span>
            <span class="box-title">Így jegyezd meg</span>
          </div>
          <p class="mnemonic-text">${escapeHtml(card.mnemonic)}</p>
        </div>

        <div class="card-disclaimer">
          PharmaDeck · Dr. Gulyás Dóra Zita, gyógyszerész részére · Forrás: M. J. Neal – Rövid farmakológia (magyar kiadás és függelék). Tanulási segédanyag, nem helyettesíti az alkalmazási előírást (OGYÉI).
        </div>
      </div>
    `;

    document.getElementById("studyCardContainer").innerHTML = html;
    saveState();
  }

  function stepCard(delta) {
    state.currentIndex = (state.currentIndex + delta + CARDS.length) % CARDS.length;
    renderCard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("prevCardBtn").addEventListener("click", () => stepCard(-1));
  document.getElementById("nextCardBtn").addEventListener("click", () => stepCard(1));
  document.getElementById("openListFromDeckBtn").addEventListener("click", () => switchView("list"));

  document.getElementById("toggleLearnedBtn").addEventListener("click", () => {
    const id = CARDS[state.currentIndex].id;
    const i = state.learned.indexOf(id);
    if (i >= 0) state.learned.splice(i, 1);
    else state.learned.push(id);
    saveState();
    renderCard();
  });

  document.getElementById("toggleFavBtn").addEventListener("click", () => {
    const id = CARDS[state.currentIndex].id;
    const i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1);
    else state.favs.push(id);
    saveState();
    renderCard();
  });

  document.getElementById("quizThisCatBtn").addEventListener("click", () => {
    const catId = CARDS[state.currentIndex].categoryId;
    document.getElementById("quizCategorySelect").value = catId;
    switchView("quiz");
    showQuizSetup();
  });

  // Touch swipe balra/jobbra a kártyán
  let touchStartX = 0;
  let touchStartY = 0;
  const cardEl = document.getElementById("studyCardContainer");
  cardEl.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  cardEl.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) stepCard(1);
      else stepCard(-1);
    }
  }, { passive: true });

  // Billentyűzet nyilak (asztali nézetnél is kényelmes)
  document.addEventListener("keydown", e => {
    if (!views.cards.classList.contains("active")) return;
    if (e.key === "ArrowRight") stepCard(1);
    if (e.key === "ArrowLeft") stepCard(-1);
  });

  // ===== LISTA & KERESÉS =====
  let activeListCategory = "all";
  const searchInput = document.getElementById("listSearchInput");
  const searchClear = document.getElementById("listSearchClear");

  function updateSearchClear() {
    searchClear.style.display = searchInput.value.trim() ? "grid" : "none";
  }

  searchInput.addEventListener("input", () => {
    updateSearchClear();
    renderList();
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    updateSearchClear();
    renderList();
    searchInput.focus();
  });

  function renderFilterChips() {
    const chips = [
      { id: "all", label: "Mind (42)" },
      { id: "favs", label: "★ Kedvencek" },
      { id: "todo", label: "Még hátravan" },
      ...CATEGORIES.map(c => ({ id: c.id, label: c.short }))
    ];
    const wrap = document.getElementById("listFilterChips");
    wrap.innerHTML = chips.map(ch => `
      <button type="button" class="filter-chip ${activeListCategory === ch.id ? "active" : ""}" data-filter="${ch.id}">
        ${escapeHtml(ch.label)}
      </button>
    `).join("");

    wrap.querySelectorAll(".filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        activeListCategory = btn.dataset.filter;
        renderFilterChips();
        renderList();
      });
    });
  }

  function renderList() {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = CARDS.filter(card => {
      if (activeListCategory === "favs" && !state.favs.includes(card.id)) return false;
      if (activeListCategory === "todo" && state.learned.includes(card.id)) return false;
      if (activeListCategory !== "all" && activeListCategory !== "favs" && activeListCategory !== "todo" && card.categoryId !== activeListCategory) return false;
      if (!q) return true;
      const haystack = [
        card.title,
        card.number,
        card.chapter,
        ...card.badges,
        ...card.indications,
        card.mechanism.text,
        ...card.brandNames.map(b => `${b.generic} ${b.names}`),
        card.mnemonic
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });

    document.getElementById("listResultCount").textContent = `${filtered.length} kártya található`;

    const container = document.getElementById("cardListContainer");
    if (!filtered.length) {
      container.innerHTML = `<div class="quiz-panel" style="text-align:center; padding:24px;">Nincs találat a keresésre. Próbálj másik hatóanyagot vagy kereskedelmi nevet!</div>`;
      return;
    }

    container.innerHTML = filtered.map(card => {
      const cat = getCategory(card.categoryId);
      const learned = state.learned.includes(card.id);
      const fav = state.favs.includes(card.id);
      const sampleBrands = card.brandNames.slice(0, 2).map(b => b.names.split(",")[0]).join(", ");
      return `
        <button class="list-item" type="button" data-id="${card.id}">
          <span class="list-num" style="background:${cat.color}">${card.number}</span>
          <div class="list-body">
            <div class="list-title">${escapeHtml(card.title)}</div>
            <div class="list-sub">${escapeHtml(cat.short)} · pl. ${escapeHtml(sampleBrands)}</div>
          </div>
          <div class="list-badges">
            ${fav ? `<span style="color:#f5c96b">★</span>` : ""}
            ${learned ? `<span style="color:#34d399">✓</span>` : ""}
          </div>
        </button>
      `;
    }).join("");

    container.querySelectorAll(".list-item").forEach(item => {
      item.addEventListener("click", () => {
        const idx = CARDS.findIndex(c => c.id === item.dataset.id);
        if (idx >= 0) {
          state.currentIndex = idx;
          switchView("cards");
        }
      });
    });
  }

  // ===== KVÍZ MOTOR (2 ÉS 4 OPCIÓS) =====
  let quizMode = 4;
  let quizCount = 10;
  let quizQuestions = [];
  let quizPos = 0;
  let quizScore = 0;
  let quizMistakes = [];

  const quizSetupPanel = document.getElementById("quizSetupPanel");
  const quizActivePanel = document.getElementById("quizActivePanel");
  const quizResultPanel = document.getElementById("quizResultPanel");
  const quizCatSelect = document.getElementById("quizCategorySelect");

  // Kategória lenyíló feltöltése
  quizCatSelect.innerHTML = `<option value="all">Összes csoport vegyesen (teljes tananyag)</option>` +
    CATEGORIES.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");

  document.querySelectorAll(".mode-card").forEach(btn => {
    btn.addEventListener("click", () => {
      quizMode = Number(btn.dataset.mode);
      document.querySelectorAll(".mode-card").forEach(b => b.classList.toggle("selected", Number(b.dataset.mode) === quizMode));
    });
  });

  document.querySelectorAll(".count-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      quizCount = Number(btn.dataset.count);
      document.querySelectorAll(".count-btn").forEach(b => b.classList.toggle("selected", Number(b.dataset.count) === quizCount));
    });
  });

  function showQuizSetup() {
    quizSetupPanel.classList.remove("hidden");
    quizActivePanel.classList.add("hidden");
    quizResultPanel.classList.add("hidden");
  }

  function startQuiz() {
    const cat = quizCatSelect.value;
    quizQuestions = window.buildQuizDeck(quizMode, cat, quizCount);
    if (!quizQuestions.length) {
      alert("Ehhez a szűréshez most nem találtam kérdést, válassz másik csoportot!");
      return;
    }
    quizPos = 0;
    quizScore = 0;
    quizMistakes = [];
    quizSetupPanel.classList.add("hidden");
    quizResultPanel.classList.add("hidden");
    quizActivePanel.classList.remove("hidden");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const item = quizQuestions[quizPos];
    const pct = Math.round(((quizPos) / quizQuestions.length) * 100);
    document.getElementById("quizProgressFill").style.width = `${pct}%`;
    document.getElementById("quizStepText").textContent = `${quizPos + 1} / ${quizQuestions.length}`;
    document.getElementById("quizTopicPill").textContent = `${quizMode} opciós · ${item.topic}`;
    document.getElementById("quizScoreLive").textContent = `Pont: ${quizScore}`;
    document.getElementById("quizQuestionText").textContent = item.q;

    const fbBox = document.getElementById("quizFeedbackBox");
    fbBox.classList.add("hidden");

    const letters = ["A", "B", "C", "D"];
    const optWrap = document.getElementById("quizOptionsContainer");
    optWrap.innerHTML = item.options.map((opt, idx) => `
      <button type="button" class="quiz-opt" data-idx="${idx}">
        <span class="opt-letter">${letters[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `).join("");

    optWrap.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => handleQuizAnswer(Number(btn.dataset.idx)));
    });
  }

  function handleQuizAnswer(chosenIdx) {
    const item = quizQuestions[quizPos];
    const buttons = document.querySelectorAll("#quizOptionsContainer .quiz-opt");
    buttons.forEach((b, idx) => {
      b.disabled = true;
      if (idx === item.answer) b.classList.add("correct");
      else if (idx === chosenIdx) b.classList.add("wrong");
    });

    const isRight = chosenIdx === item.answer;
    if (isRight) {
      quizScore++;
    } else {
      quizMistakes.push(item);
    }

    document.getElementById("quizScoreLive").textContent = `Pont: ${quizScore}`;
    const fbTitle = document.getElementById("quizFeedbackTitle");
    fbTitle.textContent = isRight ? "✓ Helyes válasz!" : "✗ Most nem ez volt a jó válasz";
    fbTitle.style.color = isRight ? "#34d399" : "#fda4af";
    document.getElementById("quizFeedbackExplain").textContent = item.explain;

    const nextBtn = document.getElementById("quizNextBtn");
    nextBtn.textContent = quizPos + 1 >= quizQuestions.length ? "Eredmény megtekintése →" : "Következő kérdés →";

    document.getElementById("quizFeedbackBox").classList.remove("hidden");
  }

  document.getElementById("quizJumpCardBtn").addEventListener("click", () => {
    const item = quizQuestions[quizPos];
    if (!item) return;
    const idx = CARDS.findIndex(c => c.id === item.cardId);
    if (idx >= 0) {
      state.currentIndex = idx;
      switchView("cards");
    }
  });

  document.getElementById("quizNextBtn").addEventListener("click", () => {
    quizPos++;
    if (quizPos >= quizQuestions.length) showQuizResult();
    else renderQuizQuestion();
  });

  function showQuizResult() {
    quizActivePanel.classList.add("hidden");
    quizResultPanel.classList.remove("hidden");

    const pct = Math.round((quizScore / quizQuestions.length) * 100);
    if (state.bestQuizPct === null || pct > state.bestQuizPct) {
      state.bestQuizPct = pct;
      saveState();
    }

    document.getElementById("quizResultPercent").textContent = `${pct}%`;
    let headline = "Szép munka, Dóri!";
    if (pct === 100) headline = "Hibátlan, 100%, Dóri! ✦";
    else if (pct >= 80) headline = "Kiváló eredmény, Dóri!";
    else if (pct < 60) headline = "Remek gyakorlás – máris tisztább a kép!";

    document.getElementById("quizResultHeadline").textContent = headline;
    document.getElementById("quizResultSub").textContent = `${quizQuestions.length} kérdésből ${quizScore} helyes válasz (${quizMode} opciós mód).`;

    const mistakesWrap = document.getElementById("quizMistakesWrap");
    const mistakesList = document.getElementById("quizMistakesList");
    const uniqueCardIds = [...new Set(quizMistakes.map(m => m.cardId))];
    if (uniqueCardIds.length) {
      mistakesWrap.classList.remove("hidden");
      mistakesList.innerHTML = uniqueCardIds.map(cid => {
        const card = CARDS.find(c => c.id === cid);
        if (!card) return "";
        const cat = getCategory(card.categoryId);
        return `
          <button class="list-item" type="button" data-id="${card.id}">
            <span class="list-num" style="background:${cat.color}">${card.number}</span>
            <div class="list-body">
              <div class="list-title">${escapeHtml(card.title)}</div>
              <div class="list-sub">Koppints az összefoglaló kártyához →</div>
            </div>
          </button>
        `;
      }).join("");
      mistakesList.querySelectorAll(".list-item").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = CARDS.findIndex(c => c.id === btn.dataset.id);
          if (idx >= 0) {
            state.currentIndex = idx;
            switchView("cards");
          }
        });
      });
    } else {
      mistakesWrap.classList.add("hidden");
    }
  }

  document.getElementById("startQuizRunBtn").addEventListener("click", startQuiz);
  document.getElementById("quizRetryBtn").addEventListener("click", startQuiz);
  document.getElementById("quizBackSetupBtn").addEventListener("click", showQuizSetup);

  // Service Worker regisztráció (offline működéshez és PWA telepítéshez)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Indítás
  showRandomQuote();
  updateHomeStats();
  renderHomeCategories();
  renderFilterChips();
  renderCard();
})();
