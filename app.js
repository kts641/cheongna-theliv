(function () {
  'use strict';

  const DATA = window.THELIV_DATA;
  if (!DATA) return;

  // App state
  const state = {
    heroUnit: '76',
    heroMode: 'planBase', // planBase | planOpt | isoBase
    heroPlanOpen: false,
    locationIdx: 0,
    vrUnit: '84A',
    vrLoaded: false,
    fpUnit: '76',
    fpMode: 'planBase', // planBase | planOpt | isoBase | isoOpt
    interiorFilter: 'ALL',
    videoUnit: '76'
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // =========================================================================
  // 0. EAGER ASSET PRELOADING (0ms Switching for 평면도 / 옵션 / 3D 아이소)
  // =========================================================================
  const preloadedImages = new Map();

  function preloadImage(src) {
    if (!src || preloadedImages.has(src)) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
    preloadedImages.set(src, img);
  }

  function preloadAllPlansAndLocation() {
    Object.values(DATA.units).forEach((u) => {
      preloadImage(u.planBase);
      preloadImage(u.planOpt);
      preloadImage(u.isoBase);
      preloadImage(u.isoOpt);
    });
    DATA.locationViews.forEach((v) => preloadImage(v.image));
    DATA.interiors.forEach((item) => preloadImage(item.src));
  }

  // =========================================================================
  // 1. HEADER — LOGO RETURNS TO FIRST PAGE (NO POPUP ON LOGO CLICK)
  // =========================================================================
  const siteHeader = $('#siteHeader');
  const brandHomeBtn = $('#brandHomeBtn');
  const footerHomeBtn = $('#footerHomeBtn');
  const mobileMenuBtn = $('#mobileMenuBtn');
  const popoverBackdrop = $('#mountPopoverBackdrop');
  const closePopoverBtn = $('#closePopoverBtn');
  const popoverMenuGrid = $('#popoverMenuGrid');
  const popoverBookBtn = $('#popoverBookBtn');

  function renderMobileMenu() {
    popoverMenuGrid.innerHTML = DATA.menus
      .map(
        (m) => `
      <a href="#${m.id}" class="popover-item" data-popover-link="${m.id}">
        <span class="popover-item-head">
          <span class="popover-item-name">${m.label}</span>
          <span class="popover-item-en">${m.en}</span>
        </span>
        <span class="popover-item-desc">${m.desc}</span>
      </a>`
      )
      .join('');

    $$('[data-popover-link]', popoverMenuGrid).forEach((el) => {
      el.addEventListener('click', () => closeMobileMenu());
    });
  }

  function openMobileMenu() {
    popoverBackdrop.classList.add('open');
  }

  function closeMobileMenu() {
    popoverBackdrop.classList.remove('open');
  }

  function returnToFirstPage(e) {
    if (e) e.preventDefault();
    closeMobileMenu();
    closeHeroPlan();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  brandHomeBtn.addEventListener('click', returnToFirstPage);
  if (footerHomeBtn) footerHomeBtn.addEventListener('click', returnToFirstPage);
  mobileMenuBtn.addEventListener('click', openMobileMenu);
  closePopoverBtn.addEventListener('click', closeMobileMenu);
  popoverBackdrop.addEventListener('click', (e) => {
    if (e.target === popoverBackdrop) closeMobileMenu();
  });
  popoverBookBtn.addEventListener('click', () => {
    closeMobileMenu();
    $('#contact').scrollIntoView({ behavior: 'smooth' });
  });

  window.addEventListener(
    'scroll',
    () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 36);
    },
    { passive: true }
  );

  // =========================================================================
  // 2. HERO STAGE — BUILDING SHAPE -> FLOOR 3-TYPE SELECTOR -> FLOOR PLAN
  // =========================================================================
  const heroStage = $('#heroStage');
  const backToBuildingBtn = $('#backToBuildingBtn');
  const heroPlanFrame = $('#heroPlanFrame');
  const heroPlanImg = $('#heroPlanImg');
  const heroRoomPins = $('#heroRoomPins');
  const heroPlanCameraBadge = $('#heroPlanCameraBadge');
  const heroPlanLineInfo = $('#heroPlanLineInfo');
  const heroPlanZoomBtn = $('#heroPlanZoomBtn');
  const heroUnitGroup = $('#heroUnitGroup');
  const heroUnitTitle = $('#heroUnitTitle');
  const heroUnitCount = $('#heroUnitCount');
  const heroUnitSub = $('#heroUnitSub');
  const heroUnitSpecs = $('#heroUnitSpecs');
  const heroUnitFeatures = $('#heroUnitFeatures');
  const heroConsultBtn = $('#heroConsultBtn');
  const heroWatchVideoBtn = $('#heroWatchVideoBtn');
  const heroOpenVrBtn = $('#heroOpenVrBtn');

  function getPlanImageByMode(unit, mode) {
    if (mode === 'planOpt') return unit.planOpt;
    if (mode === 'isoBase') return unit.isoBase;
    if (mode === 'isoOpt') return unit.isoOpt;
    return unit.planBase;
  }

  function setHoverUnit(unitId, isHover) {
    $$(`.lit-room-hotspot[data-unit="${unitId}"]`).forEach((el) =>
      el.classList.toggle('hovered', isHover)
    );
    $$(`.lit-room-poly[data-unit="${unitId}"]`).forEach((el) =>
      el.classList.toggle('hovered', isHover)
    );
    $$(`.hero-type-btn[data-unit="${unitId}"]`).forEach((el) =>
      el.classList.toggle('hovered', isHover)
    );
  }

  function renderHeroUnitPlan(unitId, mode, animateFrame = true) {
    const unit = DATA.units[unitId];
    if (!unit) return;
    state.heroUnit = unitId;
    state.heroMode = mode;

    const imgSrc = getPlanImageByMode(unit, mode);
    const modeLabel =
      mode === 'planBase'
        ? 'PLAN VIEW · 평면도 (기본)'
        : mode === 'planOpt'
        ? 'PLAN VIEW · 옵션 평면도'
        : '3D ISOMETRIC · 3D 아이소';

    heroPlanCameraBadge.textContent = modeLabel;
    heroPlanLineInfo.textContent = `${unit.line} · ${unit.floorSlot}`;
    heroPlanImg.src = imgSrc;
    heroPlanImg.alt = `${unit.displayTitle} ${modeLabel}`;

    if (animateFrame) {
      heroPlanFrame.style.animation = 'none';
      void heroPlanFrame.offsetWidth;
      heroPlanFrame.style.animation = '';
    }

    if (mode === 'planBase' || mode === 'planOpt') {
      heroRoomPins.innerHTML = unit.roomPins
        .map(
          (p) =>
            `<span class="room-pin" style="left:${p.x}%; top:${p.y}%;">${p.label}</span>`
        )
        .join('');
    } else {
      heroRoomPins.innerHTML = '';
    }

    heroUnitGroup.textContent = `${unit.group} · ${unit.floorSlot}`;
    heroUnitTitle.textContent = unit.displayTitle;
    heroUnitCount.textContent = unit.count;
    heroUnitSub.textContent = unit.subtitle;

    heroUnitSpecs.innerHTML = unit.specs
      .slice(0, 6)
      .map(
        (s) => `
      <div class="unit-spec-box${s.highlight ? ' highlight' : ''}">
        <div class="unit-spec-lbl">${s.label}</div>
        <div class="unit-spec-val">${s.value}</div>
      </div>`
      )
      .join('');

    heroUnitFeatures.innerHTML = unit.features.map((f) => `<li>${f}</li>`).join('');

    $$('[data-hero-unit]').forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.heroUnit === unitId)
    );
    $$('[data-hero-mode]').forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.heroMode === mode)
    );

    if (unit.vrUrl) {
      heroOpenVrBtn.textContent = `${unit.name} e모델하우스 VR`;
      heroOpenVrBtn.dataset.vrTarget = unitId;
    } else {
      heroOpenVrBtn.textContent = '평면정보 상세 비교';
      heroOpenVrBtn.dataset.vrTarget = '';
    }
  }

  function openHeroPlan(unitId) {
    state.heroPlanOpen = true;
    heroStage.classList.add('is-plan-view');
    renderHeroUnitPlan(unitId, 'planBase', true);
    renderFloorplanSection(unitId, 'planBase');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeHeroPlan() {
    state.heroPlanOpen = false;
    heroStage.classList.remove('is-plan-view');
  }

  $$('.lit-room-hotspot, .hero-type-btn').forEach((el) => {
    const unitId = el.dataset.unit;
    el.addEventListener('mouseenter', () => setHoverUnit(unitId, true));
    el.addEventListener('mouseleave', () => setHoverUnit(unitId, false));
    el.addEventListener('click', () => openHeroPlan(unitId));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHeroPlan(unitId);
      }
    });
  });

  backToBuildingBtn.addEventListener('click', closeHeroPlan);

  $$('[data-hero-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderHeroUnitPlan(btn.dataset.heroUnit, state.heroMode, true);
      renderFloorplanSection(btn.dataset.heroUnit, state.fpMode);
    });
  });

  $$('[data-hero-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderHeroUnitPlan(state.heroUnit, btn.dataset.heroMode, false);
    });
  });

  heroPlanZoomBtn.addEventListener('click', () => {
    openLightbox(heroPlanImg.src, heroPlanImg.alt);
  });
  heroPlanImg.addEventListener('click', () => {
    openLightbox(heroPlanImg.src, heroPlanImg.alt);
  });

  heroConsultBtn.addEventListener('click', () => {
    selectContactUnit(DATA.units[state.heroUnit].name);
    $('#contact').scrollIntoView({ behavior: 'smooth' });
  });

  heroWatchVideoBtn.addEventListener('click', () => {
    selectUnitVideo(state.heroUnit, false);
    $('#video').scrollIntoView({ behavior: 'smooth' });
  });

  heroOpenVrBtn.addEventListener('click', () => {
    const target = heroOpenVrBtn.dataset.vrTarget;
    if (target) {
      selectVrUnit(target, true);
      $('#emodel').scrollIntoView({ behavior: 'smooth' });
    } else {
      renderFloorplanSection(state.heroUnit, 'planBase');
      $('#floorplan').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // =========================================================================
  // 3. 사업개요 (OVERVIEW SPEC LIST)
  // =========================================================================
  function renderOverviewSpecs() {
    $('#overviewSpecList').innerHTML = DATA.overviewSpecs
      .map(
        (item) => `
      <div class="spec-row">
        <span class="spec-key">${item.label}</span>
        <span class="spec-val">${item.value}</span>
      </div>`
      )
      .join('');
  }

  // =========================================================================
  // 4. 입지안내 (입지환경 / 광역 조감도 / 7호선 초역세권)
  // =========================================================================
  const locationTabs = $('#locationTabs');
  const locationStage = $('#locationStage');
  const locationStageImg = $('#locationStageImg');
  const locationStageTitle = $('#locationStageTitle');
  const locationStageDesc = $('#locationStageDesc');

  function renderLocation(idx) {
    state.locationIdx = idx;
    const item = DATA.locationViews[idx];
    locationStage.classList.toggle('is-infographic', item.fit === 'contain');
    locationStageImg.src = item.image;
    locationStageImg.alt = item.title;
    locationStageTitle.textContent = item.title;
    locationStageDesc.textContent = item.desc;

    $$('[data-loc-idx]', locationTabs).forEach((btn) =>
      btn.classList.toggle('active', Number(btn.dataset.locIdx) === idx)
    );
  }

  function initLocationSection() {
    locationTabs.innerHTML = DATA.locationViews
      .map(
        (v, i) =>
          `<button type="button" class="tab-pill${i === 0 ? ' active' : ''}" data-loc-idx="${i}">${v.label}</button>`
      )
      .join('');

    $$('[data-loc-idx]', locationTabs).forEach((btn) => {
      btn.addEventListener('click', () => renderLocation(Number(btn.dataset.locIdx)));
    });

    locationStage.addEventListener('click', () => {
      const item = DATA.locationViews[state.locationIdx];
      openLightbox(item.image, `${item.label} — ${item.title}`);
    });
    renderLocation(0);
  }

  // =========================================================================
  // 5. e모델하우스 (VR TOUR)
  // =========================================================================
  const vrIframe = $('#vrIframe');
  const vrCover = $('#vrCover');
  const vrCoverBg = $('#vrCoverBg');
  const vrCoverTitle = $('#vrCoverTitle');
  const startVrBtn = $('#startVrBtn');
  const vrExternalLink = $('#vrExternalLink');

  function selectVrUnit(unitId, autoLoad = false) {
    const unit = DATA.units[unitId];
    if (!unit || !unit.vrUrl) return;
    state.vrUnit = unitId;

    $$('[data-vr-unit]').forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.vrUnit === unitId)
    );

    vrExternalLink.href = unit.vrUrl;
    vrCoverTitle.textContent = `${unit.name} 사이버 견본세대`;
    vrCoverBg.src = unitId === '84A' ? 'assets/interior/84a-1.jpg' : 'assets/interior/84b-2.jpg';

    if (autoLoad || state.vrLoaded) {
      state.vrLoaded = true;
      vrIframe.src = unit.vrUrl;
      vrCover.classList.add('hidden');
    } else {
      vrIframe.src = 'about:blank';
      vrCover.classList.remove('hidden');
    }
  }

  $$('[data-vr-unit]').forEach((btn) => {
    btn.addEventListener('click', () => selectVrUnit(btn.dataset.vrUnit, state.vrLoaded));
  });

  startVrBtn.addEventListener('click', () => {
    selectVrUnit(state.vrUnit, true);
  });

  // =========================================================================
  // 6. 평면정보 (FLOOR PLAN EXPLORER)
  // =========================================================================
  const fpImg = $('#fpImg');
  const fpLineLabel = $('#fpLineLabel');
  const fpGroupLabel = $('#fpGroupLabel');
  const fpTitle = $('#fpTitle');
  const fpCountPill = $('#fpCountPill');
  const fpSubtitle = $('#fpSubtitle');
  const fpSpecGrid = $('#fpSpecGrid');
  const fpFeatureList = $('#fpFeatureList');
  const fpZoomBtn = $('#fpZoomBtn');
  const fpConsultBtn = $('#fpConsultBtn');

  function renderFloorplanSection(unitId, mode) {
    const unit = DATA.units[unitId];
    if (!unit) return;
    state.fpUnit = unitId;
    state.fpMode = mode;

    const src = getPlanImageByMode(unit, mode);
    fpImg.src = src;
    fpImg.alt = `${unit.displayTitle} 평면도`;
    fpLineLabel.textContent = unit.line;
    fpGroupLabel.textContent = `${unit.group} · FLOOR PLAN SPECIFICATION`;
    fpTitle.textContent = unit.displayTitle;
    fpCountPill.textContent = unit.count;
    fpSubtitle.textContent = unit.subtitle;

    fpSpecGrid.innerHTML = unit.specs
      .slice(0, 6)
      .map(
        (s) => `
      <div class="unit-spec-box${s.highlight ? ' highlight' : ''}">
        <div class="unit-spec-lbl">${s.label}</div>
        <div class="unit-spec-val">${s.value}</div>
      </div>`
      )
      .join('');

    fpFeatureList.innerHTML = unit.features.map((f) => `<li>${f}</li>`).join('');

    $$('[data-fp-unit]').forEach((b) =>
      b.classList.toggle('active', b.dataset.fpUnit === unitId)
    );
    $$('[data-fp-mode]').forEach((b) =>
      b.classList.toggle('active', b.dataset.fpMode === mode)
    );
    $$('[data-row-unit]').forEach((tr) =>
      tr.classList.toggle('active-row', tr.dataset.rowUnit === unitId)
    );
  }

  $$('[data-fp-unit]').forEach((btn) => {
    btn.addEventListener('click', () => renderFloorplanSection(btn.dataset.fpUnit, state.fpMode));
  });
  $$('[data-fp-mode]').forEach((btn) => {
    btn.addEventListener('click', () => renderFloorplanSection(state.fpUnit, btn.dataset.fpMode));
  });
  fpZoomBtn.addEventListener('click', () => openLightbox(fpImg.src, fpImg.alt));
  fpImg.addEventListener('click', () => openLightbox(fpImg.src, fpImg.alt));
  fpConsultBtn.addEventListener('click', () => {
    selectContactUnit(DATA.units[state.fpUnit].name);
    $('#contact').scrollIntoView({ behavior: 'smooth' });
  });

  // =========================================================================
  // 7. 인테리어 (ZERO-DELAY FILTERABLE GALLERY — Render Once, Toggle Visibility)
  // =========================================================================
  const interiorGrid = $('#interiorGrid');
  let interiorCardsBuilt = false;

  function buildInteriorCardsOnce() {
    if (interiorCardsBuilt) return;
    interiorCardsBuilt = true;

    interiorGrid.innerHTML = DATA.interiors
      .map(
        (item, idx) => `
      <article class="interior-card${idx === 0 ? ' featured' : ''}" data-int-type="${item.type}" data-int-idx="${idx}" data-int-src="${item.src}" data-int-cap="${item.title} — ${item.caption}">
        <div class="interior-thumb">
          <img src="${item.src}" alt="${item.title}" decoding="sync" />
        </div>
        <div class="interior-meta">
          <span class="interior-tag">${item.type === 'ALL' ? 'COMMUNITY' : `TYPE ${item.type}`}</span>
          <h3 class="interior-title">${item.title}</h3>
          <p class="interior-caption">${item.caption}</p>
        </div>
      </article>`
      )
      .join('');

    $$('.interior-card', interiorGrid).forEach((card) => {
      card.addEventListener('click', () =>
        openLightbox(card.dataset.intSrc, card.dataset.intCap)
      );
    });
  }

  function renderInteriors(filter) {
    state.interiorFilter = filter;
    buildInteriorCardsOnce();

    $$('.interior-card', interiorGrid).forEach((card) => {
      const match = filter === 'ALL' || card.dataset.intType === filter;
      card.style.display = match ? '' : 'none';
      card.classList.toggle('featured', filter === 'ALL' && card.dataset.intIdx === '0');
    });

    $$('[data-int-filter]').forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.intFilter === filter)
    );
  }

  $$('[data-int-filter]').forEach((btn) => {
    btn.addEventListener('click', () => renderInteriors(btn.dataset.intFilter));
  });

  // =========================================================================
  // 8. 세대영상 (FAST-LOADING UNIT VIDEO THEATER)
  // =========================================================================
  const videoPlayer = $('#unitVideoPlayer');
  const videoSource = $('#unitVideoSource');
  const videoActiveTitle = $('#videoActiveTitle');
  const videoPlaylist = $('#videoPlaylist');

  function renderVideoPlaylist() {
    const keys = ['76', '84A', '84B'];
    videoPlaylist.innerHTML = keys
      .map((k) => {
        const u = DATA.units[k];
        return `
        <button type="button" class="video-choice${k === state.videoUnit ? ' active' : ''}" data-video-unit="${k}">
          <span class="video-choice-thumb">
            <img src="${u.poster}" alt="${u.displayTitle} 영상 미리보기" loading="lazy" />
            <span class="video-choice-play" aria-hidden="true">▶</span>
          </span>
          <span>
            <span class="video-choice-title">${u.displayTitle} 세대영상</span>
            <span class="video-choice-sub">${u.count} · 전용 ${u.specs[0].value}</span>
          </span>
        </button>`;
      })
      .join('');

    $$('[data-video-unit]', videoPlaylist).forEach((btn) => {
      btn.addEventListener('click', () => selectUnitVideo(btn.dataset.videoUnit, true));
    });
  }

  function selectUnitVideo(unitId, autoplay) {
    const u = DATA.units[unitId];
    if (!u) return;
    state.videoUnit = unitId;

    videoPlayer.pause();
    videoPlayer.poster = u.poster;
    videoSource.src = u.video;
    videoPlayer.load();
    videoActiveTitle.textContent = `${u.displayTitle} 실사 세대 투어 영상 (${u.count})`;

    $$('[data-video-unit]', videoPlaylist).forEach((b) =>
      b.classList.toggle('active', b.dataset.videoUnit === unitId)
    );

    if (autoplay) {
      videoPlayer.play().catch(() => {});
    }
  }

  // =========================================================================
  // 9. 관심고객등록 (REGISTRATION FORM)
  // =========================================================================
  const interestForm = $('#interestForm');
  const registerFormWrap = $('#registerFormWrap');
  const inquiryConfirmed = $('#inquiryConfirmed');
  const confirmedSummary = $('#confirmedSummary');
  const formError = $('#formError');
  const guestPhoneInput = $('#guestPhone');
  const guestTypeSelect = $('#guestType');
  const resetFormBtn = $('#resetFormBtn');

  function selectContactUnit(unitName) {
    if (!guestTypeSelect) return;
    guestTypeSelect.value = unitName;
  }

  guestPhoneInput.addEventListener('input', (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length > 7) {
      e.target.value = `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
    } else if (digits.length > 3) {
      e.target.value = `${digits.slice(0, 3)}-${digits.slice(3)}`;
    } else {
      e.target.value = digits;
    }
  });

  interestForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.textContent = '';

    const name = $('#guestName').value.trim();
    const phone = guestPhoneInput.value.trim();
    const unitType = guestTypeSelect.value || '상담 후 결정';
    const note = $('#guestNote').value.trim();
    const agreed = $('#privacyAgree').checked;

    if (!name) {
      formError.textContent = '성함을 입력해 주세요.';
      $('#guestName').focus();
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      formError.textContent = '올바른 연락처를 입력해 주세요.';
      guestPhoneInput.focus();
      return;
    }
    if (!agreed) {
      formError.textContent = '개인정보 수집 및 이용에 동의해 주세요.';
      return;
    }

    const submitBtn = $('#submitFormBtn') || interestForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '접수 전송 중...';
    }

    try {
      const payload = {
        성함: name,
        연락처: phone,
        관심평형: unitType,
        문의내용: note,
        _subject: '청라 더리브 관심고객 상담 신청',
        _template: 'table'
      };

      const res = await fetch('https://formsubmit.co/ajax/kts641@hanmail.net', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (!res.ok || !(result.success === true || result.success === 'true')) {
        throw new Error('FormSubmit failed');
      }

      confirmedSummary.textContent = `${name}님(${phone})의 [${unitType}] 관심고객 등록이 정상 접수되었습니다. 전담 매니저(010-4870-0646)가 순차적으로 연락드리겠습니다.`;
      registerFormWrap.style.display = 'none';
      inquiryConfirmed.classList.add('show');
    } catch (_) {
      formError.textContent = '전송을 확인하지 못했습니다. 대표번호 010-4870-0646으로 문의해 주세요.';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });

  resetFormBtn.addEventListener('click', () => {
    interestForm.reset();
    $('#privacyAgree').checked = true;
    inquiryConfirmed.classList.remove('show');
    registerFormWrap.style.display = 'block';
  });

  // =========================================================================
  // 10. LIGHTBOX, SCROLL REVEAL, ACTIVE NAV & SHORTCUTS
  // =========================================================================
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxClose = $('#lightboxClose');

  function openLightbox(src, caption = '') {
    lightboxImg.decoding = 'sync';
    if (lightboxImg.getAttribute('src') !== src) {
      lightboxImg.src = src;
    }
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  $$('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption || '');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeMobileMenu();
      closePhoneModal();
    }
  });

  // =========================================================================
  // 10.5 PC PHONE NUMBER MODAL (Mobile keeps native tel: dialing)
  // =========================================================================
  const phoneModalBackdrop = $('#phoneModalBackdrop');
  const phoneModalClose = $('#phoneModalClose');
  const phoneModalNumber = $('#phoneModalNumber');
  const copyPhoneBtn = $('#copyPhoneBtn');
  const phoneToContactBtn = $('#phoneToContactBtn');
  const phoneCopyStatus = $('#phoneCopyStatus');
  let copyTimer = null;

  function isMobileDevice() {
    return (
      window.matchMedia('(max-width: 900px)').matches ||
      window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    );
  }

  function formatDisplayPhone(rawTel) {
    const digits = rawTel.replace(/\D/g, '');
    if (/^010\d{8}$/.test(digits)) {
      return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
    }
    return DATA.brand.phone;
  }

  function openPhoneModal(numberText) {
    if (!phoneModalBackdrop) return;
    phoneModalNumber.textContent = numberText || DATA.brand.phone;
    phoneCopyStatus.textContent = '';
    copyPhoneBtn.textContent = '번호 복사하기';
    phoneModalBackdrop.classList.add('open');
  }

  function closePhoneModal() {
    if (!phoneModalBackdrop) return;
    phoneModalBackdrop.classList.remove('open');
  }

  document.addEventListener('click', (e) => {
    const telLink = e.target.closest('a[href^="tel:"]');
    if (!telLink) return;
    if (isMobileDevice()) return;
    e.preventDefault();
    closeMobileMenu();
    openPhoneModal(formatDisplayPhone(telLink.getAttribute('href') || ''));
  });

  if (phoneModalClose) {
    phoneModalClose.addEventListener('click', closePhoneModal);
  }
  if (phoneModalBackdrop) {
    phoneModalBackdrop.addEventListener('click', (e) => {
      if (e.target === phoneModalBackdrop) closePhoneModal();
    });
  }
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      const text = phoneModalNumber.textContent.trim();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        copyPhoneBtn.textContent = '복사 완료 ✓';
        phoneCopyStatus.textContent = `${text} 번호가 클립보드에 복사되었습니다.`;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyPhoneBtn.textContent = '번호 복사하기';
        }, 2200);
      } catch (_) {
        phoneCopyStatus.textContent = `대표번호 ${text} 를 확인해 주세요.`;
      }
    });
  }
  if (phoneToContactBtn) {
    phoneToContactBtn.addEventListener('click', () => {
      closePhoneModal();
      const contactSec = $('#contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
      const guestName = $('#guestName');
      if (guestName) {
        setTimeout(() => guestName.focus({ preventScroll: true }), 450);
      }
    });
  }

  $('#scrollTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function initObservers() {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );
    $$('.reveal').forEach((el) => revealObs.observe(el));

    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            $$('.nav-link[data-section]').forEach((link) =>
              link.classList.toggle('active', link.dataset.section === id)
            );
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    DATA.menus.forEach((m) => {
      const sec = document.getElementById(m.id);
      if (sec) navObs.observe(sec);
    });
  }

  // Bootstrap everything
  renderMobileMenu();
  renderOverviewSpecs();
  initLocationSection();
  selectVrUnit('84A', false);
  renderFloorplanSection('76', 'planBase');
  renderInteriors('ALL');
  renderVideoPlaylist();
  initObservers();

  // Immediately preload & decode all plan/ISO & interior images right after first paint
  requestAnimationFrame(() => {
    preloadAllPlansAndLocation();
  });
})();
