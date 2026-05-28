const AI_RECOMMEND_URL = "/recommend/";

const banners = [
  {
    id: "jeju",
    name: "제주감귤",
    image: "assets/banner_jeju.png",
    detailImage: "assets/jeju.webp",
    orderTop: 506,
    giftTop: 556,
  },
  {
    id: "yeoju",
    name: "여주고구마",
    image: "assets/banner_yeoju.png",
    detailImage: "assets/yeoju.webp",
    orderTop: 504,
    giftTop: 554,
  },
  {
    id: "nonsan",
    name: "논산딸기",
    image: "assets/banner_nonsan.png",
    detailImage: "assets/nonsan.webp",
    orderTop: 506,
    giftTop: 555,
  },
  {
    id: "pyeongchang",
    name: "평창감자",
    image: "assets/banner_pyeongchang.png",
    detailImage: "assets/pyeongchang.webp",
    orderTop: 529,
    giftTop: 578,
  },
  {
    id: "naju",
    name: "나주배",
    image: "assets/banner_naju.png",
    detailImage: "assets/naju.webp",
    orderTop: 531,
    giftTop: 574,
  },
  {
    id: "seongju",
    name: "성주참외",
    image: "assets/banner_seongju.png",
    detailImage: "assets/seongju.webp",
    orderTop: 515,
    giftTop: 565,
  },
];

const app = document.getElementById("app");
let currentSlide = 0;
let carouselTimer = null;

function trackEvent(eventName, params = {}) {
  // GA4 연결 후 gtag가 있으면 자동으로 이벤트를 보냅니다.
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

function setHash(hash) {
  if (window.location.hash === hash) {
    renderByRoute();
    return;
  }
  window.location.hash = hash;
}

function goHome() {
  trackEvent("home_click", {
    event_category: "navigation",
    event_label: "하단 홈 버튼",
  });
  setHash("#home");
}

function goDetail(id) {
  const selected = banners.find((banner) => banner.id === id);
  if (selected) {
    trackEvent("banner_click", {
      event_category: "carousel",
      event_label: selected.name,
      menu_id: selected.id,
    });
  }
  setHash(`#detail-${id}`);
}

function goRecommend() {
  trackEvent("ai_recommend_click", {
    event_category: "button",
    event_label: "AI 추천받기",
  });
  setHash("#recommend");
}

function renderFooter() {
  return `
    <nav class="fixed-footer" aria-label="하단 메뉴">
      <img src="assets/footer.png" alt="하단 메뉴" />
      <button class="footer-home-button" type="button" aria-label="홈으로 이동"></button>
    </nav>
  `;
}

function renderMain() {
  stopCarousel();
  app.innerHTML = `
    <section class="page main-page">
      <img class="page-image" src="assets/main.png" alt="써브웨이 로컬 메뉴 메인페이지" />

      <div class="carousel-shell" id="carouselShell" aria-label="로컬 메뉴 배너 캐러셀">
        <div class="carousel-track" id="carouselTrack">
          ${banners
            .map(
              (banner) => `
                <button class="banner-button" type="button" data-banner-id="${banner.id}" aria-label="${banner.name} 상세페이지로 이동">
                  <img src="${banner.image}" alt="${banner.name} 배너" />
                </button>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="dots-wrap" aria-hidden="true">
        ${banners.map((_, index) => `<span class="dot" data-dot-index="${index}"></span>`).join("")}
      </div>

      <button class="tap-area ai-button-area" type="button" aria-label="AI 추천받기"></button>
      <button class="tap-area main-pick-area main-pick-area-1" type="button" data-pick-rank="1" data-pick-name="여주 고구마 아보카도" aria-label="여주 고구마 아보카도 주문하기"></button>
      <button class="tap-area main-pick-area main-pick-area-2" type="button" data-pick-rank="2" data-pick-name="평창 감자 로스트 포테이토 에그" aria-label="평창 감자 로스트 포테이토 에그 주문하기"></button>
      <button class="tap-area main-pick-area main-pick-area-3" type="button" data-pick-rank="3" data-pick-name="제주 감귤 쉬림프" aria-label="제주 감귤 쉬림프 주문하기"></button>
    </section>
    ${renderFooter()}
  `;

  // 배너 이동은 드래그/탭 로직에서 통합 처리합니다.
  // 기존 click 이벤트와 pointer 이벤트가 충돌하지 않도록 별도 click 리스너를 두지 않습니다.

  app.querySelector(".ai-button-area").addEventListener("click", goRecommend);
  app.querySelectorAll(".main-pick-area").forEach((pickButton) => {
    pickButton.addEventListener("click", () => {
      trackEvent("main_pick_order_click", {
        event_category: "order",
        event_label: pickButton.dataset.pickName,
        pick_rank: pickButton.dataset.pickRank,
        menu_name: pickButton.dataset.pickName,
      });
      showActionModal("주문이 완료되었습니다!");
    });
  });
  app.querySelector(".footer-home-button").addEventListener("click", goHome);

  currentSlide = 0;
  updateCarousel();
  enableCarouselDrag();
  startCarousel();
  window.scrollTo({ top: 0, behavior: "auto" });

  trackEvent("main_view", {
    event_category: "page_view",
    event_label: "메인페이지",
  });
}

function getCarouselOffset() {
  // 앱 기준: 좌측 16px 여백 + 배너 343px + 간격 12px
  return 16 - currentSlide * 355;
}

function updateCarousel(extraOffset = 0) {
  const track = document.getElementById("carouselTrack");
  if (!track) return;

  track.style.transform = `translateX(${getCarouselOffset() + extraOffset}px)`;

  document.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % banners.length;
  updateCarousel();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + banners.length) % banners.length;
  updateCarousel();
}

function startCarousel() {
  stopCarousel();
  carouselTimer = window.setInterval(nextSlide, 2600);
}

function stopCarousel() {
  if (carouselTimer) {
    window.clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

function enableCarouselDrag() {
  const shell = document.getElementById("carouselShell");
  const track = document.getElementById("carouselTrack");
  if (!shell || !track) return;

  let isPointerDown = false;
  let startX = 0;
  let deltaX = 0;
  let suppressClick = false;

  function finishDrag(event) {
    if (!isPointerDown) return;

    isPointerDown = false;
    shell.classList.remove("is-dragging");
    track.style.transition = "";

    try {
      shell.releasePointerCapture(event.pointerId);
    } catch (_) {
      // 일부 브라우저에서는 이미 capture가 해제되어 있을 수 있습니다.
    }

    const absDelta = Math.abs(deltaX);

    if (absDelta > 45) {
      if (deltaX < 0) {
        nextSlide();
      } else {
        prevSlide();
      }

      suppressClick = true;
      window.setTimeout(() => {
        suppressClick = false;
      }, 220);

      startCarousel();
      deltaX = 0;
      return;
    }

    // 드래그가 아니라 탭/클릭이면 현재 중앙에 보이는 배너의 상세페이지로 이동합니다.
    updateCarousel();
    const selectedBanner = banners[currentSlide];
    deltaX = 0;

    if (selectedBanner) {
      goDetail(selectedBanner.id);
    }
  }

  shell.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    isPointerDown = true;
    startX = event.clientX;
    deltaX = 0;
    stopCarousel();
    shell.classList.add("is-dragging");
    track.style.transition = "none";

    try {
      shell.setPointerCapture(event.pointerId);
    } catch (_) {
      // pointer capture를 지원하지 않는 브라우저에서도 click fallback이 동작합니다.
    }
  });

  shell.addEventListener("pointermove", (event) => {
    if (!isPointerDown) return;

    deltaX = event.clientX - startX;
    updateCarousel(deltaX);
  });

  shell.addEventListener("pointerup", finishDrag);

  shell.addEventListener("pointercancel", () => {
    if (!isPointerDown) return;

    isPointerDown = false;
    shell.classList.remove("is-dragging");
    track.style.transition = "";
    updateCarousel();
    startCarousel();
  });

  shell.addEventListener("pointerleave", (event) => {
    if (isPointerDown && event.pointerType === "mouse") {
      finishDrag(event);
    }
  });

  // 키보드/일부 데스크톱 브라우저용 fallback입니다.
  shell.addEventListener("click", (event) => {
    if (suppressClick) {
      event.preventDefault();
      return;
    }
  });
}

function renderRecommend() {
  stopCarousel();
  app.innerHTML = `
    <section class="page recommend-page">
      <div class="recommend-frame-mask">
        <iframe class="recommend-frame" src="${AI_RECOMMEND_URL}" title="AI 추천 알고리즘 페이지"></iframe>
      </div>
    </section>
    ${renderFooter()}
  `;

  // 외부 알고리즘 페이지 안에 있는 footer는 iframe 높이를 늘리고 mask로 잘라서 숨깁니다.
  // 화면에는 이 프로토타입의 fixed footer 하나만 보이게 하고, 홈 버튼으로 메인페이지에 돌아옵니다.
  app.querySelector(".footer-home-button").addEventListener("click", goHome);
  window.scrollTo({ top: 0, behavior: "auto" });

  trackEvent("recommend_view", {
    event_category: "page_view",
    event_label: "AI 추천 알고리즘 페이지",
  });
}

function showActionModal(message) {
  const previousModal = document.querySelector(".modal-layer");
  if (previousModal) previousModal.remove();

  const modal = document.createElement("div");
  modal.className = "modal-layer";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.innerHTML = `
    <div class="modal-card">
      <div class="modal-icon" aria-hidden="true">✓</div>
      <p class="modal-message">${message}</p>
      <button class="modal-confirm" type="button">확인</button>
    </div>
  `;

  document.body.appendChild(modal);

  const closeModal = () => modal.remove();
  modal.querySelector(".modal-confirm").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
}

function renderDetail(id) {
  stopCarousel();
  const selected = banners.find((banner) => banner.id === id);

  if (!selected) {
    setHash("#home");
    return;
  }

  app.innerHTML = `
    <section class="page detail-page">
      <img class="page-image" src="${selected.detailImage}" alt="${selected.name} 상세페이지" />
      <button class="tap-area detail-exit-area" type="button" aria-label="메인페이지로 이동"></button>
      <button class="tap-area detail-order-area" style="top: ${selected.orderTop}px;" type="button" aria-label="주문하러 가기"></button>
      <button class="tap-area detail-gift-area" style="top: ${selected.giftTop}px;" type="button" aria-label="선물하러 가기"></button>
    </section>
    ${renderFooter()}
  `;

  app.querySelector(".detail-exit-area").addEventListener("click", () => {
    trackEvent("detail_exit_click", {
      event_category: "navigation",
      event_label: `${selected.name} 상세페이지 나가기`,
      menu_id: selected.id,
    });
    setHash("#home");
  });

  app.querySelector(".detail-order-area").addEventListener("click", () => {
    trackEvent("order_click", {
      event_category: "button",
      event_label: `${selected.name} 주문하러 가기`,
      menu_id: selected.id,
    });
    showActionModal("주문완료되었습니다!");
  });

  app.querySelector(".detail-gift-area").addEventListener("click", () => {
    trackEvent("gift_click", {
      event_category: "button",
      event_label: `${selected.name} 선물하러 가기`,
      menu_id: selected.id,
    });
    showActionModal("선물완료되었습니다!");
  });

  app.querySelector(".footer-home-button").addEventListener("click", goHome);

  window.scrollTo({ top: 0, behavior: "auto" });

  trackEvent("detail_view", {
    event_category: "page_view",
    event_label: `${selected.name} 상세페이지`,
    menu_id: selected.id,
  });
}

function renderByRoute() {
  const hash = window.location.hash || "#home";

  if (hash.startsWith("#detail-")) {
    const id = hash.replace("#detail-", "");
    renderDetail(id);
    return;
  }

  if (hash === "#recommend") {
    renderRecommend();
    return;
  }

  renderMain();
}

window.addEventListener("hashchange", renderByRoute);
window.addEventListener("pagehide", stopCarousel);
window.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopCarousel();
  } else if ((window.location.hash || "#home") === "#home") {
    startCarousel();
  }
});

renderByRoute();
