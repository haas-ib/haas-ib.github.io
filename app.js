/**
 * Bespoke Portfolio Interactions:
 * 1. Cinema Stage Switcher + On-Demand Cloned Live 3D Configurator Mount
 * 2. Floating Cursor-Tracked Preview on Archive Index (Awwwards signature)
 * 3. Quiet Client Quote Switcher
 * 4. One-Click Email Copy + Smooth Section Reveals + Active Floating Dock
 */
(function () {
  /* 1. CINEMA STAGE SWITCHER & LIVE CLONED 3D LAUNCH */
  const stages = {
    dakkapel: {
      title: 'Dakkapel Fabriek — Real-Time 3D Quote Studio',
      desc: 'Homeowners adjust dormer width, roof pitch, RAL cladding, and options live while m² telemetry and 5-step pricing update in real time.',
      poster: './assets/projects/dakkapel-hero.webp',
      liveSrc: './demos/dakkapel-3d.html',
      externalUrl: 'https://dakkapel.brxify.com/',
      canEmbed: true
    },
    modform: {
      title: 'MODFORM Studio — 3D Container Home & Commercial CPQ',
      desc: 'Configure 10ft–40ft container homes, offices, cafés & workshops with live wall cutouts, roof cutaway, solar/deck rules, USD/EUR/GBP pricing, and instant CAD spec sheets.',
      poster: './assets/projects/container-studio-hero.webp',
      liveSrc: './demos/container-studio.html',
      externalUrl: 'https://container.brxify.com/',
      canEmbed: true
    },
    axial: {
      title: 'AXIAL Studio — 3D Floating Mono-Stringer Staircase CPQ',
      desc: 'Real-time US IRC & UK Part K building-code solver across Straight, L-Turn & U-Turn flights with sawtooth steel spines, oak/walnut treads, frameless glass & 2700K under-tread LEDs.',
      poster: './assets/projects/staircase-studio-hero.webp',
      liveSrc: './demos/staircase-studio.html',
      externalUrl: 'https://staircase.brxify.com/',
      canEmbed: true
    },
    budget: {
      title: 'Budget Dakkapellen — 7-Chapter Scroll Narrative',
      desc: 'A standardized €4,450 one-day dormer turned into a quiet, scroll-scrubbed editorial story with live RAL material switches.',
      poster: './assets/projects/budget-dakkapel-hero.webp',
      liveSrc: 'https://budget-dakkapel.brxify.com/v4/',
      externalUrl: 'https://budget-dakkapel.brxify.com/v4/',
      canEmbed: true
    },
    threadcraft: {
      title: 'ThreadCraft — Live Garment & Print Production Studio',
      desc: 'Interactive apparel & DTF transfer studio with live artwork scaling, bulk tier pricing, and automated Roland VersaWorks print specs.',
      poster: './assets/projects/threadcraft-hero.webp',
      liveSrc: 'https://threadcraft.evalstack.tech/',
      externalUrl: 'https://threadcraft.evalstack.tech/',
      canEmbed: true
    }
  };

  let currentKey = 'dakkapel';
  const stageFrame = document.getElementById('stageFrame');
  const stagePosterImg = document.getElementById('stagePosterImg');
  const stageTitle = document.getElementById('stageTitle');
  const stageDesc = document.getElementById('stageDesc');
  const stageLaunchBtn = document.getElementById('stageLaunchBtn');
  const stageExternalBtn = document.getElementById('stageExternalBtn');
  const stageIframe = document.getElementById('stageIframe');
  const stageExitBtn = document.getElementById('stageExitBtn');
  const stageExitTitle = document.getElementById('stageExitTitle');
  const tabBtns = document.querySelectorAll('.stage-tab');

  function closeLiveStage() {
    if (!stageFrame) return;
    stageFrame.classList.remove('is-live');
    if (stageIframe) stageIframe.src = 'about:blank';
  }

  function selectStage(key) {
    const item = stages[key];
    if (!item) return;
    currentKey = key;
    closeLiveStage();

    tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.stage === key));
    if (stagePosterImg) {
      stagePosterImg.src = item.poster;
      stagePosterImg.alt = item.title;
    }
    if (stageTitle) stageTitle.textContent = item.title;
    if (stageDesc) stageDesc.textContent = item.desc;
    if (stageExternalBtn) stageExternalBtn.href = item.externalUrl;

    if (stageLaunchBtn) {
      stageLaunchBtn.style.display = item.canEmbed ? 'inline-flex' : 'none';
      stageLaunchBtn.textContent = (key === 'dakkapel' || key === 'modform' || key === 'axial')
        ? 'Interact Live in 3D'
        : 'Interact Live Here';
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectStage(btn.dataset.stage));
  });

  if (stageLaunchBtn) {
    stageLaunchBtn.addEventListener('click', () => {
      const item = stages[currentKey];
      if (!item || !item.canEmbed || !stageFrame || !stageIframe) return;
      stageIframe.src = item.liveSrc;
      if (stageExitTitle) stageExitTitle.textContent = item.title;
      stageFrame.classList.add('is-live');
    });
  }
  if (stageExitBtn) {
    stageExitBtn.addEventListener('click', closeLiveStage);
  }

  /* 2. FLOATING CURSOR-TRACKED PREVIEW ON ARCHIVE INDEX */
  const previewCard = document.getElementById('hoverPreview');
  const previewImg = document.getElementById('hoverPreviewImg');
  const indexRows = document.querySelectorAll('.index-row');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (previewCard && previewImg && finePointer && !reducedMotion) {
    let targetX = -400, targetY = -400, curX = -400, curY = -400;
    let hovering = false;

    indexRows.forEach((row) => {
      row.addEventListener('mouseenter', () => {
        const src = row.getAttribute('data-preview');
        if (!src) return;
        previewImg.src = src;
        hovering = true;
        previewCard.classList.add('is-visible');
      });
      row.addEventListener('mousemove', (e) => {
        targetX = Math.min(window.innerWidth - 335, e.clientX + 26);
        targetY = Math.max(20, Math.min(window.innerHeight - 230, e.clientY - 105));
      });
      row.addEventListener('mouseleave', () => {
        hovering = false;
        previewCard.classList.remove('is-visible');
      });
    });

    const tick = () => {
      if (hovering) {
        curX += (targetX - curX) * 0.16;
        curY += (targetY - curY) * 0.16;
        previewCard.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* 3. QUIET VERIFIED QUOTE SWITCHER */
  const quotes = [
    {
      text: '“A hidden gem. A WordPress expert with clear communication, transparent process, and always willing to help. Very happy to have worked with him.”',
      author: 'Verified Client',
      loc: 'Greece · 5.0 / 5.0'
    },
    {
      text: '“Complete professional. Delivered the entire site cleanly to specification on time, and I’m already planning the next project with Hasib.”',
      author: 'Verified Client',
      loc: 'United States · 5.0 / 5.0'
    },
    {
      text: '“Super reliable execution. I’ve ordered again and again because he understands what a business actually needs and ships without friction.”',
      author: 'Repeat Agency & Direct Clients',
      loc: 'Australia & Asia · 5.0 / 5.0'
    }
  ];
  let qIdx = 0;
  const qText = document.getElementById('quoteText');
  const qAuthor = document.getElementById('quoteAuthor');
  const qPrev = document.getElementById('quotePrev');
  const qNext = document.getElementById('quoteNext');

  function renderQuote(next) {
    qIdx = (next + quotes.length) % quotes.length;
    if (!qText || !qAuthor) return;
    qText.style.opacity = '0';
    setTimeout(() => {
      qText.textContent = quotes[qIdx].text;
      qAuthor.innerHTML = `<strong>${quotes[qIdx].author}</strong> &nbsp;·&nbsp; ${quotes[qIdx].loc}`;
      qText.style.opacity = '1';
    }, 170);
  }
  if (qPrev) qPrev.addEventListener('click', () => renderQuote(qIdx - 1));
  if (qNext) qNext.addEventListener('click', () => renderQuote(qIdx + 1));

  /* 4. ONE-CLICK COPY EMAIL */
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyMsg = document.getElementById('copyMsg');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('hasibraihan.du@gmail.com');
        if (copyMsg) copyMsg.textContent = 'Copied hasibraihan.du@gmail.com';
      } catch {
        if (copyMsg) copyMsg.textContent = 'hasibraihan.du@gmail.com';
      }
      setTimeout(() => { if (copyMsg) copyMsg.textContent = ''; }, 3200);
    });
  }

  /* 5. CALM SCROLL REVEAL + ACTIVE DOCK HIGHLIGHT */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  const dockLinks = document.querySelectorAll('.dock-link[data-section]');
  const sections = ['stage', 'work', 'approach', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dockLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === entry.target.id));
        }
      });
    }, { rootMargin: '-38% 0px -48% 0px' });
    sections.forEach((s) => spy.observe(s));
  }
})();
