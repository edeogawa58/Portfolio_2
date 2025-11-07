/*
  AstraLive Production Main JS

  カスタマイズの入口（ここを編集すればデータが増減できます）:
  - SITE_CONFIG: 事務所名・説明・ソーシャルURL
  - talents: 所属メンバー（ここに追加すればカードが自動生成）
  - newsList: NEWSカード
  - schedule: 配信スケジュール（talentId を talents.id と一致させる）
  - blogPosts: ブログ/アップデート
*/

const SITE_CONFIG = {
  officeName: "AstraLive Production",
  tagline: "星空から、あなたの夜に物語を。",
  description: "配信プラットフォームを横断して活躍する次世代Vtuber事務所です。",
  socials: {
    x: "https://x.com/example",
    youtube: "https://www.youtube.com/@example",
    tiktok: "https://www.tiktok.com/@example",
  },
};

const talents = [
  {
    id: "tsukasa",
    name: "星ノ 宙司（ほしの つかさ）",
    color: "#7C5CFF",
    role: "ゲーム＆歌枠メインVtuber",
    concept: "真面目そうに見えてゲームでは豹変する、ギャップ系お兄さんライバー。",
    tags: ["ゲーム", "歌", "お兄さん"],
    status: "配信中",
    thumbnail: "img/talents/tsukasa-thumb.webp",
  },
  {
    id: "mira",
    name: "月見 ミラ（つきみ みら）",
    color: "#FF8AD6",
    role: "雑談＆ASMRライバー",
    concept: "眠れない夜にそっと寄り添う、月明かり系お姉さんライバー。",
    tags: ["雑談", "ASMR", "癒やし"],
    status: "準備中",
    thumbnail: "img/talents/mira-thumb.webp",
  },
  {
    id: "alto",
    name: "流星 アルト（りゅうせい あると）",
    color: "#5FD4FF",
    role: "歌＆雑談ライバー",
    concept: "夜空を駆ける流星のように、聴く人の心を射抜く爽やかボイスの青年。",
    tags: ["歌", "雑談", "爽やか"],
    status: "配信中",
    thumbnail: "img/talents/alto-thumb.webp",
  },
  {
    id: "luna",
    name: "霧島 ルナ（きりしま るな）",
    color: "#C49BFF",
    role: "ゲーム＆朗読ライバー",
    concept: "霧のように静かでミステリアス。深夜に物語を語る幻想派ストリーマー。",
    tags: ["朗読", "ゲーム", "ミステリアス"],
    status: "準備中",
    thumbnail: "img/talents/luna-thumb.webp",
  },
  // ここに新メンバーを追加すると、自動的にカードが生成されます
];

const newsList = [
  { date: "2025-03-01", category: "INFO", title: "公式サイト公開のお知らせ", url: "#", image: "img/news/news-01.webp" },
  { date: "2025-03-10", category: "EVENT", title: "所属Vtuber 2名の3Dお披露目配信決定", url: "#", image: "img/news/news-02.webp", titleImage: "img/news/news-02-thumb.webp" },
];

const schedule = [
  { date: "2025-03-15", time: "21:00", talentId: "tsukasa", platform: "YouTube", title: "耐久ゲーム配信「○○クリアまで終われません」" },
];

const blogPosts = [
  { date: "2025-02-28", title: "運営スタッフよりご挨拶", excerpt: "AstraLive Productionの公式ブログへようこそ。運営チームよりご挨拶です。", url: "#", image: "img/blog/blog-01.webp" },
];

/* 追加セクション用データ（ここを編集すれば更新できます） */
const recruitPositions = [
  { id: 'manager', title: 'タレントマネージャー', description: 'タレントのスケジュール管理、案件調整、配信サポートを担当。', tag: '正社員/契約', link: '#' },
  { id: 'operator', title: '配信サポート/オペレーター', description: '機材・配信オペ/トラブル対応。番組進行のサポート。', tag: 'アルバイト/契約', link: '#' },
  { id: 'designer', title: 'デザイナー/クリエイター', description: 'サムネ/ロゴ/ビジュアル制作。番組のアートディレクション。', tag: '正社員/業務委託', link: '#' },
  { id: 'corporate', title: 'コーポレート', description: 'バックオフィス（経理/法務/人事）。組織運営の基盤づくり。', tag: '正社員', link: '#' },
];

const events = [
  { id: 'event-01', date: '2025.08.10', title: 'AstraLive 1st ONLINE LIVE', place: 'オンライン配信', status: 'TICKET OPEN', url: '#' },
  { id: 'event-02', date: '2025.09.21', title: 'AstraNight in TOKYO', place: '都内ライブハウス', status: 'COMING SOON', url: '#' },
];

const calendarItems = [
  { date: '2025-08-01', label: '20:00 つかさ / 歌枠' },
  { date: '2025-08-02', label: '21:00 ミラ & つかさ / コラボ配信' },
  { date: '2025-08-03', label: '20:30 ミラ / 雑談' },
  { date: '2025-08-04', label: '22:00 つかさ / ゲーム' },
];

const fanclubPlans = [
  { id: 'basic', title: '推し活プラン', price: '¥500/月', features: ['限定投稿', '壁紙', '限定お知らせ'], url: '#' },
  { id: 'premium', title: 'プレミアム', price: '¥1,000/月', features: ['限定配信', '先行チケット', '壁紙・投稿'], url: '#' },
  { id: 'star', title: 'スター', price: '¥3,000/月', features: ['ミート&グリート抽選', '限定配信', '先行チケット'], url: '#' },
];

/*
  応募関連のデータ定義（ここを編集すれば要件やFAQを更新できます）
*/
const requirements = {
  must: [
    "18歳以上で、日本在住であること",
    "1年以上継続的にオンライン活動ができること",
    "他の芸能事務所・レーベル等と専属契約を結んでいないこと",
  ],
  welcome: [
    "すでに配信者・動画投稿者として活動経験がある方",
    "歌・ダンス・演技など表現活動の経験がある方",
  ],
  notes: [
    "選考過程で費用はいただきませんが、通信費や交通費はご負担いただきます。",
    "審査状況や結果に関する個別のお問い合わせにはお答えできません。",
  ],
};

const flowSteps = [
  { step: 1, title: "エントリー", desc: "フォームから必要情報とポートフォリオをお送りください。" },
  { step: 2, title: "オンライン面談", desc: "オンライン通話にて活動方針やご希望をお伺いします。" },
  { step: 3, title: "最終面談", desc: "都内またはオンラインにて詳細な打ち合わせを行います。" },
  { step: 4, title: "合格・準備期間", desc: "活動開始に向けたレッスン・環境構築などを一緒に進めます。" },
];

const faqItems = [
  { q: "応募の締め切りはありますか？", a: "現時点で締切は設けていません。募集を終了する際は本サイトで事前にお知らせします。" },
  { q: "年齢上限はありますか？", a: "応募は18歳以上を条件としています。上限は設けていません。" },
  { q: "合否の連絡タイミングは？", a: "エントリーから1〜2週間程度で順次ご連絡します。状況により前後します。" },
  { q: "個人情報の取り扱いは？", a: "応募情報は採用選考の目的にのみ使用し、規定に従い安全に管理します。" },
];

/*
  オーディショントラック（カテゴリタブ）。ここを編集してカテゴリを増減
*/
const auditionTracks = [
  {
    id: 'jp',
    label: 'Japanese Creator',
    description: '日本語での配信・動画制作をメインとする方向けの募集。',
    points: [
      '日本語でのコミュニケーションが可能であること',
      'ゲーム実況・歌・雑談など、定期的な配信活動が可能な方',
    ],
    ctaLabel: '日本向け応募フォーム',
    url: '#',
  },
  {
    id: 'en',
    label: 'English Creator',
    description: '英語話者向けの海外ファンコミュニティ開拓枠。',
    points: [
      '英語での配信・コミュニケーションが可能であること',
      'グローバル展開に興味がある方',
    ],
    ctaLabel: '英語向け応募フォーム',
    url: '#',
  },
];

/* 公式SNS（ブランド別リンク集） */
const officialSocials = [
  {
    group: 'AstraLive JP',
    channels: [
      { platform: 'YouTube', url: SITE_CONFIG.socials.youtube, icon: 'yt' },
      { platform: 'X', url: SITE_CONFIG.socials.x, icon: 'x' },
      { platform: 'TikTok', url: SITE_CONFIG.socials.tiktok, icon: 'tiktok' },
    ],
  },
  {
    group: 'AstraLive EN',
    channels: [
      { platform: 'YouTube', url: '#', icon: 'yt' },
      { platform: 'X', url: '#', icon: 'x' },
    ],
  },
];

// ユーティリティ
const qs = (sel, el = document) => el.querySelector(sel);
const qsa = (sel, el = document) => Array.from(el.querySelectorAll(sel));

// ヘッダーのスクロール挙動
function setupHeaderSolid() {
  const header = qs('[data-header]');
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add('is-solid');
    else header.classList.remove('is-solid');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// オーディショントラック（タブ切替）
function renderAuditionTracks() {
  const root = qs('[data-audition-root]');
  if (!root) return;
  const tabs = `<div class="audition-tabs">${auditionTracks.map((t,i)=>`<button class=\"audition-tab ${i===0?'is-active':''}\" data-track=\"${t.id}\">${t.label}</button>`).join('')}</div>`;
  const panel = `<div class="audition-track" data-audition-panel></div>`;
  root.innerHTML = tabs + panel;

  const renderPanel = (id) => {
    const t = auditionTracks.find(x=>x.id===id) || auditionTracks[0];
    const html = `
      <div class="audition-track__title">${t.label}</div>
      <div class="audition-track__desc">${t.description}</div>
      <ul class="audition-track__list">${t.points.map(p=>`<li>${p}</li>`).join('')}</ul>
      <a href="${t.url}" class="btn btn--primary">${t.ctaLabel}</a>
    `;
    qs('[data-audition-panel]', root).innerHTML = html;
  };
  renderPanel(auditionTracks[0].id);

  qsa('.audition-tab', root).forEach((btn)=>{
    btn.addEventListener('click', ()=>{
      qsa('.audition-tab', root).forEach(b=>b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPanel(btn.getAttribute('data-track'));
    });
  });
}

// 公式SNS生成
function renderOfficialSocials() {
  const root = qs('[data-official-socials-root]');
  if (!root) return;
  root.innerHTML = officialSocials.map((g)=>`
    <div class="official-socials__group" data-animate="fade-up">
      <div class="official-socials__title">${g.group}</div>
      <div class="official-socials__links">
        ${g.channels.map(c=>`<a class=\"btn btn--secondary\" href=\"${c.url}\" target=\"_blank\" rel=\"noopener\">${c.platform}</a>`).join('')}
      </div>
    </div>
  `).join('');
}

// スプラッシュイントロ
function initSplashIntro() {
  const splash = document.querySelector('[data-splash]');
  const pageRoot = document.querySelector('[data-page-root]');
  if (!splash || !pageRoot) return;
  const seen = window.localStorage.getItem('astralive_splash_seen');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (seen || prefersReduced) {
    splash.classList.add('splash--hidden');
    pageRoot.classList.add('page--visible');
    return;
  }
  // フォールバック: DOMContentLoadedからタイマースタート（loadが発火しないケース対策）
  const reveal = () => {
    splash.classList.add('splash--hidden');
    pageRoot.classList.add('page--visible');
    try { window.localStorage.setItem('astralive_splash_seen', '1'); } catch (_) {}
  };
  // 2段階のフェイルセーフ
  let revealed = false;
  const safeReveal = () => { if (!revealed) { revealed = true; reveal(); } };

  // 通常: load後 1.3s で表示
  window.addEventListener('load', () => {
    window.setTimeout(safeReveal, 1300);
  });
  // フォールバック1: DOMContentLoaded後 2.0s で表示
  document.addEventListener('DOMContentLoaded', () => {
    window.setTimeout(safeReveal, 2000);
  });
  // フォールバック2: 3.5s で強制表示（何も発火しない環境向け）
  window.setTimeout(safeReveal, 3500);
  const skip = () => {
    splash.classList.add('splash--hidden');
    pageRoot.classList.add('page--visible');
    window.localStorage.setItem('astralive_splash_seen', '1');
    window.removeEventListener('click', skip);
    window.removeEventListener('keydown', skip);
  };
  window.addEventListener('click', skip);
  window.addEventListener('keydown', skip);
}
// ハンバーガーメニュー
function setupNavToggle() {
  const btn = qs('[data-nav-toggle]');
  const nav = qs('#global-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open');
  });
  // メニュー内リンククリックで閉じる
  qsa('.global-nav__link', nav).forEach((a) => {
    a.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  });
}

// スムーススクロール
function setupSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  qsa('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#' || !id.startsWith('#')) return;
      const target = qs(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 56;
      if (prefersReduced) {
        window.scrollTo(0, top);
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// Intersection Observer（下からフェードイン）
function setupObserver() {
  const groups = qsa('.js-observe');
  if (!('IntersectionObserver' in window) || groups.length === 0) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // 子要素に data-animate がある場合は個別に可視化クラスを付与
        qsa('[data-animate]', entry.target).forEach((el) => el.classList.add('is-visible'));
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  groups.forEach((el) => io.observe(el));
}

// 年の自動更新 / ソーシャルリンク適用 / ヒーローテキスト適用
function applySiteConfig() {
  const yearEl = qs('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const titleEl = document.querySelector('title');
  if (titleEl) titleEl.textContent = `${SITE_CONFIG.officeName} | ${SITE_CONFIG.tagline}`;

  // Hero テキスト
  const heroTitle = qs('#hero .hero__title');
  const heroDesc = qs('#hero .hero__desc');
  if (heroTitle) heroTitle.textContent = SITE_CONFIG.tagline;
  if (heroDesc) heroDesc.textContent = SITE_CONFIG.description;

  // Hero 背景画像（存在すれば自動適用）
  const heroBg = qs('#hero .hero__bg');
  if (heroBg) {
    const testImg = new Image();
    testImg.onload = () => {
      // フルブリード: CSSで cover/center を適用する前提で画像のみ指定
      heroBg.style.backgroundImage = "url('img/hero/kv-hero.webp')";
      heroBg.style.opacity = '1';
    };
    testImg.src = 'img/hero/kv-hero.webp';
  }

  // Social リンク
  const xBtn = qs('.social-button--x');
  const ytBtn = qs('.social-button--yt');
  const ttBtn = qs('.social-button--tt');
  if (xBtn) xBtn.href = SITE_CONFIG.socials.x;
  if (ytBtn) ytBtn.href = SITE_CONFIG.socials.youtube;
  if (ttBtn) ttBtn.href = SITE_CONFIG.socials.tiktok;

  // Social 風カード画像（存在すれば背景に適用）
  const socialMediaEls = qsa('.postcard__media');
  const cardImages = ['img/social/x-card-01.webp', 'img/social/x-card-02.webp'];
  socialMediaEls.forEach((el, index) => {
    if (cardImages[index]) {
      const img = new Image();
      img.onload = () => {
        el.style.background = `url('${cardImages[index]}') center/cover no-repeat`;
      };
      img.src = cardImages[index];
    }
  });
}

// REQUIREMENTS 生成
function renderRequirements() {
  const root = qs('[data-requirements-root]');
  if (!root) return;
  const item = (title, arr) => `
    <div class="requirements__group" data-animate="fade-up">
      <h3 class="requirements__title">${title}</h3>
      <ul class="requirements__list">${arr.map((t)=>`<li>${t}</li>`).join('')}</ul>
    </div>`;
  root.innerHTML = [
    item('応募条件', requirements.must),
    item('歓迎する経験', requirements.welcome),
    item('注意事項', requirements.notes),
  ].join('');
}

// FLOW 生成
function renderFlow() {
  const root = qs('[data-flow-root]');
  if (!root) return;
  root.innerHTML = flowSteps.map((s) => `
    <div class="flow__item" data-animate="fade-up">
      <div class="flow__step">STEP ${String(s.step).padStart(2,'0')}</div>
      <div class="flow__title">${s.title}</div>
      <div class="flow__desc">${s.desc}</div>
    </div>`).join('');
}

// FAQ 生成 + アコーディオン
function renderFaq() {
  const root = qs('[data-faq-root]');
  if (!root) return;
  root.innerHTML = faqItems.map(({q,a}, i) => `
    <div class="faq__item" data-animate="fade-up">
      <button class="faq__q" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
        <span>${q}</span>
        <span aria-hidden="true">＋</span>
      </button>
      <div class="faq__a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">${a}</div>
    </div>`).join('');

  qsa('.faq__q', root).forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      item.classList.toggle('is-open');
    });
  });
}

// NEWS カード生成
function renderNews() {
  const wrap = qs('[data-news-grid]');
  if (!wrap) return;
  wrap.innerHTML = newsList.map((n) => {
    const topImg = n.image ? `<img src="${n.image}" alt="${n.title} の画像" onerror="this.style.display='none'" class="news-card__image">` : '';
    const titleImg = n.titleImage ? `<img src="${n.titleImage}" alt="${n.title} のサムネイル" onerror="this.style.display='none'" class="news-card__titleimg">` : '';
    return `
    <a class="news-card" href="${n.url}">
      ${topImg}
      <div class="news-card__meta">
        <time datetime="${n.date}">${n.date}</time>
        <span class="badge badge--cat">${n.category}</span>
      </div>
      <div class="news-card__title">${titleImg}<span class="news-card__titletext">${n.title}</span></div>
    </a>`;
  }).join('');
}

// TALENT カード生成
function renderTalents() {
  const wrap = qs('[data-talent-grid]');
  if (!wrap) return;
  const html = talents.map((t) => {
    const isLive = t.status === '配信中';
    const statusColor = isLive ? '#FF4444' : 'rgba(255,255,255,0.1)';
    const statusText = isLive ? 'LIVE' : t.status;
    const alt = `${t.name} のイラスト`;
    return `
    <article class="talent-card" style="--talent-color: ${t.color};">
      <div class="talent-card__status badge ${isLive ? 'badge--live' : ''}" style="background:${statusColor}; color:${isLive ? '#fff' : '#0b0f1d'};">${statusText}</div>
      <div class="talent-card__thumb">
        <img src="${t.thumbnail}" alt="${alt}" onerror="this.style.display='none'" />
      </div>
      <div class="talent-card__body">
        <h3 class="talent-card__name">${t.name}</h3>
        <div class="talent-card__role">${t.role}</div>
        <div class="talent-card__concept">${t.concept}</div>
        <div class="talent-card__tags">
          ${t.tags.map((tag) => `<span class=\"tag\">${tag}</span>`).join('')}
        </div>
        <div class="talent-card__action">
          <button class="btn btn--secondary" data-profile-btn data-id="${t.id}">プロフィールを見る</button>
        </div>
      </div>
    </article>`;
  }).join('');
  wrap.innerHTML = html;

  // ホバー時のグロー（ボーダー色をtalent.colorで発光）
  qsa('.talent-card').forEach((card) => {
    const accent = getComputedStyle(card).getPropertyValue('--talent-color') || '#7C5CFF';
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = accent.trim();
      card.style.boxShadow = `0 10px 28px ${hexToRgba(accent.trim(), 0.35)}`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = 'var(--c-border)';
      card.style.boxShadow = '';
    });
  });
}

// SCHEDULE カード生成
function renderSchedule() {
  const wrap = qs('[data-schedule-grid]');
  if (!wrap) return;
  const talentMap = new Map(talents.map((t) => [t.id, t]));
  wrap.innerHTML = schedule.map((s) => {
    const t = talentMap.get(s.talentId);
    const color = t ? t.color : '#888';
    const name = t ? t.name : s.talentId;
    return `
    <article class="schedule-card">
      <div class="schedule-card__meta">
        <time datetime="${s.date}">${s.date}</time>
        <span>${s.time}</span>
        <span>on ${s.platform}</span>
      </div>
      <div class="schedule-card__title">
        <span class="dot" style="background:${color}"></span>${name}
      </div>
      <div class="schedule-card__desc">${s.title}</div>
    </article>`;
  }).join('');
}

// BLOG カード生成
function renderBlog() {
  const wrap = qs('[data-blog-grid]');
  if (!wrap) return;
  wrap.innerHTML = blogPosts.map((b) => {
    const img = b.image ? `<img src="${b.image}" alt="${b.title} の画像" onerror="this.style.display='none'" style="width:100%;border-radius:12px;margin-bottom:10px;">` : '';
    return `
    <a class="blog-card" href="${b.url}">
      ${img}
      <div class="blog-card__meta"><time datetime="${b.date}">${b.date}</time></div>
      <div class="blog-card__title">${b.title}</div>
      <p class="blog-card__excerpt">${b.excerpt}</p>
    </a>`;
  }).join('');
}

// 16進カラーをRGBAへ
function hexToRgba(hex, alpha = 1) {
  const clean = hex.replace('#','');
  const bigint = parseInt(clean.length === 3 ? clean.split('').map((c)=>c+c).join('') : clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// 初期化
function init() {
  initSplashIntro();
  applySiteConfig();
  setupHeaderSolid();
  setupNavToggle();
  setupSmoothScroll();
  setupObserver();
  renderNews();
  renderTalents();
  renderSchedule();
  renderBlog();
  renderRecruit();
  renderEvents();
  renderCalendar();
  renderFanclubs();
  renderRequirements();
  renderFlow();
  renderFaq();
  renderAuditionTracks();
  renderOfficialSocials();
}

document.addEventListener('DOMContentLoaded', init);


// RECRUIT 生成
function renderRecruit() {
  const root = qs('[data-recruit-root]');
  if (!root) return;
  root.innerHTML = recruitPositions.map((p)=>`
    <article class="recruit-card" data-animate="fade-up">
      <div class="recruit-card__title">${p.title}</div>
      <div class="recruit-card__desc">${p.description}</div>
      <div class="recruit-card__meta"><span class="badge">${p.tag}</span></div>
      <a class="btn btn--secondary" href="${p.link}">詳細・応募</a>
    </article>
  `).join('');
}

// EVENTS 生成
function renderEvents() {
  const root = qs('[data-events-root]');
  if (!root) return;
  const badgeClass = (s)=> s.includes('OPEN') ? 'badge--open' : s.includes('SOON') ? 'badge--soon' : 'badge--end';
  root.innerHTML = events.map((e)=>`
    <a class="event-card" href="${e.url}">
      <div class="event-card__meta">
        <time>${e.date}</time>
        <span class="badge badge--status ${badgeClass(e.status)}">${e.status}</span>
      </div>
      <div class="event-card__title">${e.title}</div>
      <div class="event-card__place">${e.place}</div>
    </a>
  `).join('');
}

// CALENDAR 生成
function renderCalendar() {
  const root = qs('#calendar-root');
  if (!root) return;
  const days = calendarItems.map((c)=>{
    const d = new Date(c.date);
    const w = ['日','月','火','水','木','金','土'][d.getDay()];
    const label = `${d.getMonth()+1}/${d.getDate()} (${w})`;
    return `<div class=\"calendar__day\"><h4>${label}</h4><div>${c.label}</div></div>`;
  }).join('');
  root.innerHTML = days;
}

// FANCLUBS 生成
function renderFanclubs() {
  const root = qs('[data-fanclubs-root]');
  if (!root) return;
  root.innerHTML = fanclubPlans.map((p)=>`
    <article class="plan-card">
      <div class="plan-card__title">${p.title}</div>
      <div class="plan-card__price">${p.price}</div>
      <div class="plan-card__features">${p.features.map(f=>`<div>・${f}</div>`).join('')}</div>
      <a class="btn btn--primary" href="${p.url}">入会する</a>
    </article>
  `).join('');
}

