/* ==========================================================================
   최준환 (CHOI JUNHWAN) — PR Portfolio & Archive Script
   Pure Vanilla JS: Header Nav, Scroll Reveal, Story Tabs, Competency & Character Modals
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. COMPETENCY & CREDENTIAL DATA
     ------------------------------------------------------------------------ */
  const COMPETENCIES = {
    bodybuilding: {
      id: 'bodybuilding',
      code: 'ROLE // 01',
      shortTitle: '생활체육스포츠지도사 2급',
      issuer: '문화체육관광부 · 보디빌딩 종목',
      type: 'STRENGTH & POSTURE DESIGN',
      title: '근력·자세 설계자 (보디빌딩 2급)',
      image: 'assets/images/coaching.png',
      imageAlt: '야구부 선수들의 훈련을 지도하는 최준환 코치',
      desc: '종목에 앞서 몸의 기초 체력을 다루는 역할입니다. 성장기 선수나 일반인이 무리 없이 중량을 다루고, 필요한 근육을 정확히 쓰도록 기본 동작부터 세팅합니다.',
      capabilities: [
        { num: '01', name: '부위별 기초 근력 및 균형 루틴 구성', core: true, tag: 'PROGRAM' },
        { num: '02', name: '스쿼트·데드리프트 등 복합 동작 정렬 교정', core: false, tag: 'FORM' },
        { num: '03', name: '하체 지지력과 코어 안정성 집중 강화', core: true, tag: 'BASE' },
        { num: '04', name: '운동 강도·휴식 간격 조절 가이드', core: false, tag: 'RECOVERY' }
      ],
      fieldNote:
        '“힘을 키우는 것보다 힘을 제대로 쓰는 자세가 먼저입니다. 관절에 부담을 주지 않는 선에서 반복 가능한 루틴을 잡아주는 데 집중합니다.”'
    },
    kacep: {
      id: 'kacep',
      code: 'ROLE // 02',
      shortTitle: 'KACEP 운동사',
      issuer: '대한운동사협회 · 건강운동전문가',
      type: 'CONDITIONING & INJURY PREVENTION',
      title: '컨디션 감별사 (KACEP 운동사)',
      image: 'assets/images/hero.png',
      imageAlt: '야구장 그라운드에 서 있는 최준환 코치',
      desc: '움직임의 이상 신호를 먼저 포착해 부상을 막는 역할입니다. 훈련 전후 상태 점검부터 회복 단계의 운동 강도 조절까지 과학적 근거를 기준으로 판단합니다.',
      capabilities: [
        { num: '01', name: '관절 가동범위(ROM) 및 좌우 불균형 체크', core: true, tag: 'SCREEN' },
        { num: '02', name: '어깨·팔꿈치·무릎 과사용 부하 관리', core: true, tag: 'PREVENT' },
        { num: '03', name: '컨디션 수준별 맞춤 워밍업·보강 운동 처방', core: false, tag: 'RX' },
        { num: '04', name: '경기·훈련 일정에 맞춘 피로도 모니터링', core: false, tag: 'LOAD' }
      ],
      fieldNote:
        '“선수가 아프다고 말하기 전에 폼의 미세한 변화를 먼저 알아채는 것이 중요합니다. 작은 불편을 초기에 정리해야 시즌을 끝까지 완주할 수 있습니다.”'
    },
    management: {
      id: 'management',
      code: 'ROLE // 03',
      shortTitle: '컴퓨터활용능력 2급 × 스포츠산업경영',
      issuer: '대한상공회의소 · 전공 연계 실무',
      type: 'DATA & TEAM OPERATIONS',
      title: '데이터·운영 실무자 (컴활 2급 × 전공)',
      image: 'assets/images/golf.png',
      imageAlt: '골프 연습장에서 집중하고 있는 최준환',
      desc: '현장에서 쌓인 경험을 누구나 읽을 수 있는 기록으로 정리하는 역할입니다. 훈련 수치 관리와 팀 운영에 필요한 문서·일정 시스템을 깔끔하게 구조화합니다.',
      capabilities: [
        { num: '01', name: '선수별 체력 측정·출석·훈련 일지 시트화', core: true, tag: 'SHEET' },
        { num: '02', name: '훈련 스케줄 및 팀 운영 체크리스트 관리', core: true, tag: 'OPS' },
        { num: '03', name: '스포츠 시장·시설 운영 기초 분석 리포트', core: false, tag: 'MGMT' },
        { num: '04', name: '현장 피드백 요약 및 개선안 문서화', core: false, tag: 'DOC' }
      ],
      fieldNote:
        '“감으로만 기억하던 훈련 내용을 표와 숫자로 남겨 두면 어제와 오늘의 차이가 선명해집니다. 팀이 같은 그림을 보게 만드는 것이 기록의 힘입니다.”'
    }
  };

  const COMP_ORDER = ['bodybuilding', 'kacep', 'management'];

  /* ------------------------------------------------------------------------
     2. HEADER SCROLL, ACTIVE NAV & MOBILE MENU
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

  function onScrollHeader() {
    if (window.scrollY > 30) {
      siteHeader.classList.add('is-scrolled');
    } else {
      siteHeader.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('is-open', !expanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('is-open');
    });
  });

  // Highlight active section in navigation
  const sectionIds = ['profile', 'field-daily', 'competency', 'vision', 'notes'];
  const sectionEls = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sectionEls.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE STORY TABS
     ------------------------------------------------------------------------ */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === `tab-${target}`);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. COMPETENCY DETAIL MODAL
     ------------------------------------------------------------------------ */
  const compModal = document.getElementById('competencyModal');
  const closeCompModalBtn = document.getElementById('closeCompModal');
  const modalCompCode = document.getElementById('modalCompCode');
  const modalCompShortTitle = document.getElementById('modalCompShortTitle');
  const modalCompIssuer = document.getElementById('modalCompIssuer');
  const modalCompImg = document.getElementById('modalCompImg');
  const modalCompType = document.getElementById('modalCompType');
  const modalCompTitle = document.getElementById('modalCompTitle');
  const modalCompDesc = document.getElementById('modalCompDesc');
  const modalCapabilities = document.getElementById('modalCapabilities');
  const modalFieldNote = document.getElementById('modalFieldNote');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');

  let currentCompId = null;

  function renderCompetencyModal(compId) {
    const data = COMPETENCIES[compId];
    if (!data) return;

    currentCompId = compId;
    modalCompCode.textContent = data.code;
    modalCompShortTitle.textContent = data.shortTitle;
    modalCompIssuer.textContent = data.issuer;
    modalCompImg.src = data.image;
    modalCompImg.alt = data.imageAlt;
    modalCompType.textContent = data.type;
    modalCompTitle.textContent = data.title;
    modalCompDesc.textContent = data.desc;
    modalFieldNote.textContent = data.fieldNote;

    modalCapabilities.innerHTML = data.capabilities
      .map(
        (item) => `
          <li>
            <span>
              <span class="mono" style="color: var(--ink-muted); margin-right: 0.65rem;">${item.num}</span>
              ${item.name}
              ${item.core ? '<span class="track-badge">CORE</span>' : ''}
            </span>
            <span class="track-time">${item.tag}</span>
          </li>
        `
      )
      .join('');
  }

  function openCompModal(compId) {
    renderCompetencyModal(compId);
    compModal.classList.add('is-open');
    compModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCompModal() {
    compModal.classList.remove('is-open');
    compModal.setAttribute('aria-hidden', 'true');
    currentCompId = null;
    document.body.style.overflow = '';
  }

  function cycleComp(direction) {
    if (!currentCompId) return;
    const idx = COMP_ORDER.indexOf(currentCompId);
    const nextIdx = (idx + direction + COMP_ORDER.length) % COMP_ORDER.length;
    renderCompetencyModal(COMP_ORDER[nextIdx]);
  }

  document.querySelectorAll('.comp-card').forEach((card) => {
    const id = card.dataset.comp;
    card.addEventListener('click', () => openCompModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCompModal(id);
      }
    });
  });

  modalPrevBtn.addEventListener('click', () => cycleComp(-1));
  modalNextBtn.addEventListener('click', () => cycleComp(1));
  closeCompModalBtn.addEventListener('click', closeCompModal);
  compModal.addEventListener('click', (e) => {
    if (e.target === compModal) closeCompModal();
  });

  /* ------------------------------------------------------------------------
     6. 3-ANGLE CHARACTER SHEET LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  const identityModal = document.getElementById('identityModal');
  const openIdentityBtn = document.getElementById('openIdentitySheet');
  const headerSheetBtn = document.getElementById('headerSheetBtn');
  const closeIdentityBtn = document.getElementById('closeIdentityModal');

  function openIdentityModal() {
    identityModal.classList.add('is-open');
    identityModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeIdentityModal() {
    identityModal.classList.remove('is-open');
    identityModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openIdentityBtn.addEventListener('click', openIdentityModal);
  headerSheetBtn.addEventListener('click', openIdentityModal);
  closeIdentityBtn.addEventListener('click', closeIdentityModal);
  identityModal.addEventListener('click', (e) => {
    if (e.target === identityModal) closeIdentityModal();
  });

  // Global ESC key handler for all modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (compModal.classList.contains('is-open')) closeCompModal();
      if (identityModal.classList.contains('is-open')) closeIdentityModal();
    }
  });
})();
