const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyaQYWBiijRDFapY69tcPCR5M5JNswlHs82G8wP8wen-lS32TEz6S7EnqxduG8jb2SW-A/exec";
const THEDAL_DATA = {
  articles: [
    {
      id: "art-1",
      title: "குவாண்டம் ஒளியியலும் ஒளிப் பட்டகத்தின் இரகசியமும்",
      category: "இயற்கை விஞ்ஞானம்",
      author: "முனைவர் அருண் குமார்",
      date: "24 டிசம்பர் 2026",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
      excerpt: "ஒளியின் அலை-துகள் இரட்டைத் தன்மையை நவீன ஆய்வக சோதனைகள் எவ்வாறு உறுதி செய்கின்றன என்பதை விளக்கும் கட்டுரை.",
      body: "ஒளி என்பது அலையா அல்லது துகளா என்ற நூற்றாண்டு கேள்விக்கு குவாண்டம் ஒளியியல் துல்லியமான விடை தருகிறது. நவீன பட்டக மற்றும் குறுக்கீட்டு ஆய்வுகள் ஒளியின் நுணுக்கமான பண்புகளை வெளிப்படுத்துகின்றன."
    },
    {
      id: "art-2",
      title: "தாவர இலைகளில் ஒளிச்சேர்க்கையும் கணித ஒழுங்கும்",
      category: "சூழலியல்",
      author: "கலைச்செல்வி மாறன்",
      date: "23 டிசம்பர் 2026",
      image: "https://images.unsplash.com/photo-1459411552884-841db9b35cc3?auto=format&fit=crop&w=900&q=80",
      excerpt: "இலைகளின் நரம்பமைப்பு எவ்வாறு நீரையும் சூரிய ஒளியையும் மிகச் சிறப்பாகப் பகிர்ந்தளிக்கிறது.",
      body: "இயற்கையின் வடிவமைப்பில் பிபனோச்சி மற்றும் பிராக்டல் அமைப்புகள் முக்கியப் பங்கு வகிக்கின்றன. தாவர இலைகளின் நரம்பு வலைப்பின்னல் ஆற்றல் சேமிப்பில் சிறந்த உதாரணமாகும்."
    },
    {
      id: "art-3",
      title: "நுண்ணுயிரிகளும் மனித நோய் எதிர்ப்பு மண்டலமும்",
      category: "சுகாதாரம் மருத்துவம்",
      author: "மரு. செந்தில்நாதன்",
      date: "21 டிசம்பர் 2026",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80",
      excerpt: "நமது குடலில் வாழும் நன்மை செய்யும் பாக்டீரியாக்கள் எவ்வாறு உடலின் பாதுகாப்பை வலுப்படுத்துகின்றன.",
      body: "மனித உடலில் உள்ள நுண்ணுயிரி சமநிலை நோய் எதிர்ப்பு சக்தி, செரிமானம் மற்றும் மனநலத்துடன் ஆழமாக இணைந்துள்ளது."
    },
    {
      id: "art-4",
      title: "தொலைநோக்கிகள் கண்ட தொலைதூர விண்மீன் திரள்கள்",
      category: "விண்வெளி ஆய்வு",
      author: "கலாநிதி மீனாட்சி",
      date: "19 டிசம்பர் 2026",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
      excerpt: "ஆரம்பகால பிரபஞ்சத்தின் ஒளியை ஆய்வு செய்து விண்மீன்களின் பிறப்பைப் புரிந்துகொள்ளும் புதிய முயற்சிகள்.",
      body: "அகச்சிவப்பு தொலைநோக்கிகள் பிரபஞ்சத்தின் தொடக்கக் கால தூசி மண்டலங்களை ஊடுருவிப் பார்த்து புதிய தரவுகளை வழங்குகின்றன."
    },
    {
      id: "art-5",
      title: "பண்டைய துறைமுகங்களும் கடல்வழித் தொல்லியல் தடயங்களும்",
      category: "தொல் பொருளியல்",
      author: "முனைவர் கதிரேசன்",
      date: "17 டிசம்பர் 2026",
      image: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=900&q=80",
      excerpt: "மண்பாண்ட ஓடுகள், நாணயங்கள் மற்றும் கல்வெட்டுகள் காட்டும் பண்டைய வணிகப் பாதைகள்.",
      body: "கடலோர அகழ்வாய்வுகள் தென்னிந்தியா மற்றும் ஈழத்தின் பண்டைய கடல் வணிகத் தொடர்புகளைத் தெளிவாகக் காட்டுகின்றன."
    }
  ],

  publications: [
    {
      id: "pub-1",
      title: "தேடல் அறிவியல் இதழ் 2 ",
      issue: "டிசம்பர் 2026",
      pages: "64 பக்கங்கள் • PDF",
      cover: "cover.jpg",
      summary: "ஆண்டு இறுதி சிறப்பு இதழ்: இயற்பியல், சூழலியல் மற்றும் தொல்லியல் ஆய்வுக் கட்டுரைகள்.",
      driveDownloadUrl: "https://drive.google.com/uc?export=download&id=REPLACE_FILE_ID_1"
    },
    {
      id: "pub-2",
      title: "தேடல் அறிவியல் சஞ்சிகை — இதழ் 13",
      issue: "செப்டம்பர் 2026",
      pages: "56 பக்கங்கள் • PDF",
      cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
      summary: "பொது மருத்துவம், தடுப்புச் சுகாதாரம் மற்றும் மாணவர் ஆராய்ச்சிக் குறிப்புகள்.",
      driveDownloadUrl: "https://drive.google.com/uc?export=download&id=REPLACE_FILE_ID_2"
    },
    {
      id: "pub-3",
      title: "தேடல் சிறப்பு மலர் — விண்வெளி",
      issue: "ஜூன் 2026",
      pages: "72 பக்கங்கள் • PDF",
      cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
      summary: "வானியல் வரலாறு, கோள்கள் மற்றும் நவீன விண்வெளித் திட்டங்களின் தமிழ்க் கையேடு.",
      driveDownloadUrl: "https://drive.google.com/uc?export=download&id=REPLACE_FILE_ID_3"
    }
  ],

  events: [
    {
      id: "ev-1",
      title: "தமிழ் அறிவியல் எழுத்துப் பட்டறை",
      type: "பட்டறை",
      date: "10 ஜனவரி 2027",
      location: "பொது நூலக அரங்கம்",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
      description: "பல்கலைக்கழக மாணவர்கள் மற்றும் இளம் எழுத்தாளர்களுக்கான அறிவியல் கட்டுரை பயிற்சி."
    },
    {
      id: "ev-2",
      title: "சஞ்சிகை வெளியீட்டு விழா — இதழ் 14",
      type: "வெளியீட்டு விழா",
      date: "28 டிசம்பர் 2026",
      location: "தேடல் கலாச்சார மையம்",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80",
      description: "புதிய சஞ்சிகை அறிமுகம், ஆய்வாளர்களின் உரைகள் மற்றும் புத்தகக் கண்காட்சி."
    },
    {
      id: "ev-3",
      title: "கடற்கரை சூழலியல் கள ஆய்வு",
      type: "களப் பயணம்",
      date: "15 நவம்பர் 2026",
      location: "கிழக்கு கடற்கரை",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      description: "சதுப்புநிலக் காடுகள் மற்றும் கடல் வாழ் உயிரினங்களின் ஆவணப்படுத்தல்."
    }
  ]
};

const ARTICLE_CATEGORIES = [
  { key: "ALL", label: "அனைத்து (All)" },
  { key: "இயற்கை விஞ்ஞானம்", label: "இயற்கை விஞ்ஞானம்" },
  { key: "சுகாதாரம் மருத்துவம்", label: "சுகாதாரம் மருத்துவம்" },
  { key: "தொல் பொருளியல்", label: "தொல் பொருளியல்" },
  { key: "சூழலியல்", label: "சூழலியல்" },
  { key: "விண்வெளி ஆய்வு", label: "விண்வெளி ஆய்வு" }
];

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function createArticleCard(article) {
  const card = document.createElement("article");
  card.className = "card";
  card.style.cursor = "pointer";
  card.innerHTML = `
    <img class="card-thumb" src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" loading="lazy">
    <div class="card-body">
      <span class="badge">${escapeHtml(article.category)}</span>
      <h3 class="card-title">${escapeHtml(article.title)}</h3>
      <p class="card-excerpt">${escapeHtml(article.excerpt)}</p>
      <div class="card-meta">
        <span>${escapeHtml(article.author)}</span>
        <span>${escapeHtml(article.date)}</span>
      </div>
    </div>
  `;
  card.addEventListener("click", () => openArticleModal(article));
  return card;
}

function openArticleModal(article) {
  let backdrop = document.getElementById("articleModal");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "articleModal";
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-top">
          <span class="badge" id="modalCategory"></span>
          <button class="modal-close" id="modalCloseBtn" type="button">மூடு</button>
        </div>
        <h2 id="modalTitle" style="margin:0 0 8px;font-size:24px;"></h2>
        <p id="modalMeta" style="margin:0 0 16px;color:var(--muted);font-size:13px;"></p>
        <img id="modalImage" style="width:100%;height:260px;object-fit:cover;border-radius:6px;margin-bottom:16px;" alt="">
        <p id="modalBody" style="margin:0;font-size:15px;line-height:1.75;white-space:pre-line;"></p>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.id === "modalCloseBtn") {
        backdrop.classList.remove("open");
      }
    });
  }

  document.getElementById("modalCategory").textContent = article.category || "";
  document.getElementById("modalTitle").textContent = article.title || "";
  document.getElementById("modalMeta").textContent = `${article.author || ""} • ${article.date || ""}`;
  const img = document.getElementById("modalImage");
  img.src = article.image || "";
  img.alt = article.title || "";
  document.getElementById("modalBody").textContent = article.body || "";
  backdrop.classList.add("open");
}

function createBookSparkles() {
  const container = document.getElementById("bookSparkles");
  if (!container || container.childElementCount > 0) return;

  const count = 24;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle";
    const dx = (Math.random() - 0.5) * 240;
    const dy = 70 + Math.random() * 130;
    const size = 4 + Math.random() * 7;
    const dur = 1.8 + Math.random() * 1.6;
    const delay = 1.0 + Math.random() * 1.4;

    dot.style.setProperty("--dx", `${dx.toFixed(0)}px`);
    dot.style.setProperty("--dy", `${dy.toFixed(0)}px`);
    dot.style.setProperty("--size", `${size.toFixed(1)}px`);
    dot.style.setProperty("--dur", `${dur.toFixed(2)}s`);
    dot.style.setProperty("--delay", `${delay.toFixed(2)}s`);
    container.appendChild(dot);
  }
}

function initBookReplay() {
  createBookSparkles();

  const bookEl = document.getElementById("heroBook");
  const replayBtn = document.getElementById("replayBookBtn");
  if (!bookEl) return;

  setTimeout(() => {
    bookEl.classList.add("is-open");
  }, 500);

  bookEl.addEventListener("click", () => {
    bookEl.classList.toggle("is-open");
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      bookEl.classList.toggle("is-open");
    });
  }
}

function renderHomePage() {
  initBookReplay();

  const recentGrid = document.getElementById("recentArticlesGrid");
  if (recentGrid) {
    recentGrid.innerHTML = "";
    THEDAL_DATA.articles.slice(0, 3).forEach((art) => {
      recentGrid.appendChild(createArticleCard(art));
    });
  }

  const latestPubBox = document.getElementById("latestPublicationBox");
  const latestPub = THEDAL_DATA.publications[0];
  if (latestPubBox && latestPub) {
    const coverImg = latestPub.cover || "Cover.jpg";
    latestPubBox.innerHTML = `
      <article class="pub-spotlight-card">
        <div class="pub-book-stage" aria-label="விரியும் சஞ்சிகை புத்தகம்">
          <div class="book-card-3d" id="heroBook">
            <div class="book-inner-page">
              <span class="book-tag">${escapeHtml(latestPub.issue)}</span>
              <h3>${escapeHtml(latestPub.title)}</h3>
              <p>${escapeHtml(latestPub.pages)}</p>
              <a class="btn btn-primary" href="${escapeHtml(latestPub.driveDownloadUrl)}" target="_blank" rel="noopener noreferrer" style="padding:6px 10px;font-size:11px;">
                PDF
              </a>
            </div>
            <div class="book-front-cover has-cover-img">
              <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(latestPub.title)}" class="book-cover-photo">
            </div>
          </div>
          <button class="book-replay" id="replayBookBtn" type="button">திற / மூடு</button>
        </div>
        <div>
          <span class="badge">${escapeHtml(latestPub.issue)}</span>
          <h3 class="card-title" style="margin-top:8px;font-size:22px;">${escapeHtml(latestPub.title)}</h3>
          <p class="card-excerpt" style="margin-top:8px;">${escapeHtml(latestPub.summary)}</p>
          <p class="section-sub" style="margin-top:8px;">${escapeHtml(latestPub.pages)}</p>
          <div class="btn-row" style="margin-top:16px;">
            <a class="btn btn-primary" href="${escapeHtml(latestPub.driveDownloadUrl)}" target="_blank" rel="noopener noreferrer">
              PDF பதிவிறக்கம்
            </a>
            <a class="btn btn-secondary" href="publications.html">அனைத்து வெளியீடுகள்</a>
          </div>
        </div>
      </article>
    `;
    initBookReplay();
  }

  const latestEventBox = document.getElementById("latestEventBox");
  const latestEvent = THEDAL_DATA.events[0];
  if (latestEventBox && latestEvent) {
    latestEventBox.innerHTML = `
      <article class="spotlight-card">
        <img class="spotlight-img" src="${escapeHtml(latestEvent.image)}" alt="${escapeHtml(latestEvent.title)}" loading="lazy">
        <div>
          <span class="badge">${escapeHtml(latestEvent.type)}</span>
          <h3 class="card-title" style="margin-top:8px;font-size:20px;">${escapeHtml(latestEvent.title)}</h3>
          <p class="card-excerpt" style="margin-top:6px;">${escapeHtml(latestEvent.description)}</p>
          <div class="card-meta" style="margin-top:12px;">
            <span>${escapeHtml(latestEvent.location)}</span>
            <span>${escapeHtml(latestEvent.date)}</span>
          </div>
          <div class="btn-row" style="margin-top:14px;">
            <a class="btn btn-secondary" href="media.html">அனைத்து நிகழ்வுகள்</a>
          </div>
        </div>
      </article>
    `;
  }
}

function renderArticlesPage() {
  const tabsEl = document.getElementById("categoryTabs");
  const listEl = document.getElementById("articlesGrid");
  if (!tabsEl || !listEl) return;

  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get("cat") || "ALL";

  function draw() {
    tabsEl.innerHTML = "";
    ARTICLE_CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tab-btn ${activeCat === cat.key ? "active" : ""}`;
      btn.textContent = cat.label;
      btn.addEventListener("click", () => {
        activeCat = cat.key;
        const url = new URL(window.location.href);
        if (activeCat === "ALL") url.searchParams.delete("cat");
        else url.searchParams.set("cat", activeCat);
        window.history.replaceState({}, "", url);
        draw();
      });
      tabsEl.appendChild(btn);
    });

    listEl.innerHTML = "";
    const filtered =
      activeCat === "ALL"
        ? THEDAL_DATA.articles
        : THEDAL_DATA.articles.filter((a) => a.category === activeCat);

    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="section-sub">இந்தப் பிரிவில் தற்போது கட்டுரைகள் இல்லை.</p>`;
      return;
    }
    filtered.forEach((art) => listEl.appendChild(createArticleCard(art)));
  }

  draw();
}

function renderPublicationsPage() {
  const listEl = document.getElementById("publicationsList");
  if (!listEl) return;

  listEl.innerHTML = "";
  THEDAL_DATA.publications.forEach((pub) => {
    const item = document.createElement("article");
    item.className = "pub-card";
    item.innerHTML = `
      <img class="pub-cover" src="${escapeHtml(pub.cover)}" alt="${escapeHtml(pub.title)}" loading="lazy">
      <div>
        <span class="badge">${escapeHtml(pub.issue)}</span>
        <h3 class="card-title" style="margin-top:8px;">${escapeHtml(pub.title)}</h3>
        <p class="card-excerpt" style="margin-top:6px;">${escapeHtml(pub.summary)}</p>
        <p class="section-sub" style="margin-top:8px;">${escapeHtml(pub.pages)}</p>
        <div class="btn-row" style="margin-top:14px;">
          <a class="btn btn-primary" href="${escapeHtml(pub.driveDownloadUrl)}" target="_blank" rel="noopener noreferrer">
            PDF பதிவிறக்கம் (Drive)
          </a>
        </div>
      </div>
    `;
    listEl.appendChild(item);
  });
}

function renderMediaPage() {
  const gridEl = document.getElementById("eventsGrid");
  if (!gridEl) return;

  gridEl.innerHTML = "";
  THEDAL_DATA.events.forEach((ev) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img class="card-thumb" src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.title)}" loading="lazy">
      <div class="card-body">
        <span class="badge">${escapeHtml(ev.type)}</span>
        <h3 class="card-title">${escapeHtml(ev.title)}</h3>
        <p class="card-excerpt">${escapeHtml(ev.description)}</p>
        <div class="card-meta">
          <span>${escapeHtml(ev.location)}</span>
          <span>${escapeHtml(ev.date)}</span>
        </div>
      </div>
    `;
    gridEl.appendChild(card);
  });
}

function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    const subject = encodeURIComponent(`தேடல் தொடர்பு — ${name}`);
    const body = encodeURIComponent(`பெயர்: ${name}\nமின்னஞ்சல்: ${email}\n\nசெய்தி:\n${message}`);
    window.location.href = `mailto:officialtheidal@gmail.com?subject=${subject}&body=${body}`;
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

async function loadArticlesFromSheet() {
  if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes("REPLACE_WITH_YOUR_DEPLOYMENT_ID")) {
    return;
  }
  try {
    const res = await fetch(APPS_SCRIPT_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch articles");
    const data = await res.json();
    if (Array.isArray(data.articles) && data.articles.length) {
      THEDAL_DATA.articles = data.articles;
    }
  } catch (err) {
    console.warn("Using fallback articles:", err);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const page = document.body.dataset.page;

  if (page === "home" || page === "articles") {
    await loadArticlesFromSheet();
  }

  if (page === "home") renderHomePage();
  if (page === "articles") renderArticlesPage();
  if (page === "publications") renderPublicationsPage();
  if (page === "media") renderMediaPage();
  if (page === "contact") initContactForm();
  initScrollReveal();
});