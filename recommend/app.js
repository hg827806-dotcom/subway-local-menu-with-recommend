const localMenus = [
  {
    id: "nonsan_strawberry",
    name: "논산딸기 리코타 발사믹 샌드위치",
    region: "충청",
    typeName: "상큼한 디저트형",
    image: "images/nonsan_strawberry.png",
    keywords: ["상큼함", "달콤함", "리코타", "부드러움"],
    tags: {
      light: 2,
      filling: 0,
      fresh: 3,
      sweet: 3,
      nutty: 0,
      mild: 1,
      point: 3,
      main: 0,
      crunchy: 0,
      creamy: 3,
      healthy: 1,
      newness: 2,
      familiar: 0,
      umami: 0,
    },
    reason:
      "상큼하고 달콤한 맛을 좋아하며, 리코타의 부드러움과 발사믹의 산뜻한 포인트가 잘 어울리는 취향입니다.",
  },
  {
    id: "yeoju_sweetpotato",
    name: "여주고구마 아보카도 베지 샌드위치",
    region: "경기",
    typeName: "건강한 든든함형",
    image: "images/yeoju_sweetpotato.png",
    keywords: ["건강함", "든든함", "고소함", "베지"],
    tags: {
      light: 1,
      filling: 3,
      fresh: 1,
      sweet: 1,
      nutty: 3,
      mild: 3,
      point: 0,
      main: 3,
      crunchy: 0,
      creamy: 2,
      healthy: 3,
      newness: 1,
      familiar: 2,
      umami: 1,
    },
    reason:
      "건강하면서도 포만감 있는 메뉴를 선호하고, 고구마와 아보카도의 고소하고 담백한 조합에 잘 맞는 취향입니다.",
  },
  {
    id: "pyeongchang_potato",
    name: "평창감자 로스트 포테이토 에그 샌드위치",
    region: "강원",
    typeName: "든든한 안정추구형",
    image: "images/pyeongchang_potato.png",
    keywords: ["든든함", "고소함", "에그", "부드러움"],
    tags: {
      light: 0,
      filling: 3,
      fresh: 0,
      sweet: 0,
      nutty: 3,
      mild: 3,
      point: 0,
      main: 3,
      crunchy: 1,
      creamy: 3,
      healthy: 1,
      newness: 1,
      familiar: 3,
      umami: 2,
    },
    reason:
      "익숙하고 든든한 한 끼를 선호하며, 감자와 에그의 고소하고 부드러운 조합에 잘 맞는 취향입니다.",
  },
  {
    id: "naju_pear",
    name: "나주배 크런치 유자간장 샌드위치",
    region: "전라",
    typeName: "아삭한 새로움 추구형",
    image: "images/naju_pear.png",
    keywords: ["아삭함", "상큼함", "유자간장", "새로움"],
    tags: {
      light: 2,
      filling: 1,
      fresh: 3,
      sweet: 2,
      nutty: 0,
      mild: 1,
      point: 3,
      main: 0,
      crunchy: 3,
      creamy: 0,
      healthy: 1,
      newness: 3,
      familiar: 0,
      umami: 3,
    },
    reason:
      "상큼하고 아삭한 식감을 좋아하며, 나주배와 유자간장의 새로운 로컬 조합에 잘 맞는 취향입니다.",
  },
  {
    id: "jeju_tangerine_shrimp",
    name: "제주감귤 쉬림프 샌드위치",
    region: "제주",
    typeName: "상큼한 라이트형",
    image: "images/jeju_tangerine_shrimp.png",
    keywords: ["산뜻함", "가벼움", "감귤", "건강함"],
    tags: {
      light: 3,
      filling: 1,
      fresh: 3,
      sweet: 1,
      nutty: 0,
      mild: 1,
      point: 2,
      main: 1,
      crunchy: 1,
      creamy: 0,
      healthy: 3,
      newness: 2,
      familiar: 0,
      umami: 2,
    },
    reason:
      "가볍고 산뜻한 한 끼를 선호하며, 감귤의 상큼함과 쉬림프의 감칠맛이 잘 어울리는 취향입니다.",
  },
  {
    id: "seongju_melon",
    name: "성주참외 리코타 썸머 샌드위치",
    region: "경상",
    typeName: "산뜻한 여름감성형",
    image: "images/seongju_melon.png",
    keywords: ["달콤함", "여름감성", "리코타", "산뜻함"],
    tags: {
      light: 3,
      filling: 0,
      fresh: 3,
      sweet: 3,
      nutty: 0,
      mild: 1,
      point: 3,
      main: 0,
      crunchy: 1,
      creamy: 2,
      healthy: 1,
      newness: 3,
      familiar: 0,
      umami: 0,
    },
    reason:
      "달콤하고 산뜻한 맛을 좋아하며, 참외와 리코타의 가볍고 특별한 조합에 잘 맞는 취향입니다.",
  },
];

const answerTags = {
  q1_light: {
    light: 3,
    fresh: 1,
    healthy: 1,
  },
  q1_filling: {
    filling: 3,
    main: 1,
    familiar: 1,
  },

  q2_fresh: {
    fresh: 3,
    light: 1,
    point: 1,
  },
  q2_sweet: {
    sweet: 3,
    fresh: 1,
  },
  q2_nutty: {
    nutty: 3,
    creamy: 1,
    familiar: 1,
  },
  q2_umami: {
    umami: 3,
    point: 1,
    newness: 1,
  },

  q3_point: {
    point: 3,
    newness: 2,
    fresh: 1,
  },
  q3_main: {
    main: 3,
    familiar: 2,
    filling: 1,
  },

  q4_crunchy: {
    crunchy: 3,
    fresh: 1,
  },
  q4_creamy: {
    creamy: 3,
    mild: 1,
  },

  q5_healthy: {
    healthy: 3,
    light: 2,
    mild: 1,
  },
  q5_newness: {
    newness: 3,
    point: 1,
    sweet: 1,
  },
};

const tasteQuestions = [
  {
    title: "오늘은 어떤 한 끼가 끌리나요?",
    options: [
      {
        text: "가볍고 산뜻하게 먹고 싶어요",
        value: "q1_light",
      },
      {
        text: "든든하게 배부른 한 끼가 좋아요",
        value: "q1_filling",
      },
    ],
  },
  {
    title: "소스나 맛의 방향은 어떤 쪽이 좋아요?",
    options: [
      {
        text: "상큼한 맛",
        value: "q2_fresh",
      },
      {
        text: "달콤한 맛",
        value: "q2_sweet",
      },
      {
        text: "고소한 맛",
        value: "q2_nutty",
      },
      {
        text: "감칠맛 있는 맛",
        value: "q2_umami",
      },
    ],
  },
  {
    title: "로컬 재료가 들어간다면 어떤 방식이 좋아요?",
    options: [
      {
        text: "산뜻한 포인트 재료로 특별하게",
        value: "q3_point",
      },
      {
        text: "익숙한 메인 재료로 자연스럽게",
        value: "q3_main",
      },
    ],
  },
  {
    title: "샌드위치에서 중요한 식감은?",
    options: [
      {
        text: "아삭하고 씹히는 식감",
        value: "q4_crunchy",
      },
      {
        text: "부드럽고 크리미한 식감",
        value: "q4_creamy",
      },
    ],
  },
  {
    title: "오늘 메뉴를 고를 때 더 중요한 건?",
    options: [
      {
        text: "건강하고 부담 없는 느낌",
        value: "q5_healthy",
      },
      {
        text: "새롭고 기억에 남는 조합",
        value: "q5_newness",
      },
    ],
  },
];

let currentQuestionIndex = 0;
let selectedAnswers = [];

let latestRecommendation = null;

function getTrackingPageUrl() {
  try {
    if (
      window.parent &&
      window.parent !== window &&
      window.parent.location &&
      window.parent.location.origin === window.location.origin
    ) {
      return window.parent.location.href;
    }
  } catch (_) {
    // iframe이 다른 도메인에서 열릴 때는 부모 URL 접근이 막힐 수 있습니다.
  }

  return window.location.href;
}

function trackEvent(eventName, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    source_path: "recommend_algorithm",
    page_url: getTrackingPageUrl(),
    ...params,
  });
}

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const retryButton = document.getElementById("retry-button");
const orderButton = document.getElementById("order-button");
const orderModal = document.getElementById("order-modal");
const modalCloseButton = document.getElementById("modal-close-button");

const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const questionTitle = document.getElementById("question-title");
const optionContainer = document.getElementById("option-container");

const typeName = document.getElementById("type-name");
const menuRegion = document.getElementById("menu-region");
const menuName = document.getElementById("menu-name");
const menuReason = document.getElementById("menu-reason");
const secondMenuName = document.getElementById("second-menu-name");
const menuImage = document.getElementById("menu-image");
const keywordList = document.getElementById("keyword-list");

function showScreen(screen) {
  quizScreen.classList.remove("active");
  resultScreen.classList.remove("active");

  screen.classList.add("active");
}

function addScores(baseScores, newScores, weight = 1) {
  for (const tag in newScores) {
    if (!baseScores[tag]) {
      baseScores[tag] = 0;
    }

    baseScores[tag] += newScores[tag] * weight;
  }
}

function calculateBonus(menu, answers) {
  let bonus = 0;

  const has = (answerValue) => answers.includes(answerValue);

  // 논산딸기: 달콤함 + 리코타의 부드러움
  if (menu.id === "nonsan_strawberry" && has("q2_sweet") && has("q4_creamy")) {
    bonus += 8;
  }

  // 논산딸기: 상큼함 + 로컬 포인트
  if (menu.id === "nonsan_strawberry" && has("q2_fresh") && has("q3_point")) {
    bonus += 5;
  }

  // 여주고구마: 고소함 + 건강함
  if (menu.id === "yeoju_sweetpotato" && has("q2_nutty") && has("q5_healthy")) {
    bonus += 8;
  }

  // 여주고구마: 든든함 + 건강한 한 끼
  if (
    menu.id === "yeoju_sweetpotato" &&
    has("q1_filling") &&
    has("q5_healthy")
  ) {
    bonus += 8;
  }

  // 평창감자: 든든함 + 익숙한 메인 + 부드러운 식감
  if (
    menu.id === "pyeongchang_potato" &&
    has("q1_filling") &&
    has("q3_main") &&
    has("q4_creamy")
  ) {
    bonus += 10;
  }

  // 평창감자: 고소함 + 익숙한 메인
  if (menu.id === "pyeongchang_potato" && has("q2_nutty") && has("q3_main")) {
    bonus += 6;
  }

  // 나주배: 상큼함 + 포인트 재료 + 아삭한 식감
  if (
    menu.id === "naju_pear" &&
    has("q2_fresh") &&
    has("q3_point") &&
    has("q4_crunchy")
  ) {
    bonus += 8;
  }

  // 나주배: 유자간장의 감칠맛 + 새로운 로컬 조합
  if (
    menu.id === "naju_pear" &&
    has("q2_umami") &&
    has("q3_point") &&
    has("q5_newness")
  ) {
    bonus += 10;
  }

  // 제주감귤: 가벼움 + 상큼함 + 건강함
  if (
    menu.id === "jeju_tangerine_shrimp" &&
    has("q1_light") &&
    has("q2_fresh") &&
    has("q5_healthy")
  ) {
    bonus += 10;
  }

  // 제주감귤 쉬림프: 쉬림프의 감칠맛 + 가벼운 한 끼
  if (
    menu.id === "jeju_tangerine_shrimp" &&
    has("q2_umami") &&
    has("q1_light")
  ) {
    bonus += 5;
  }

  // 성주참외: 달콤함 + 새로움
  if (
    menu.id === "seongju_melon" &&
    has("q1_light") &&
    has("q2_sweet") &&
    has("q5_newness")
  ) {
    bonus += 8;
  }

  // 성주참외: 달콤한 로컬 포인트
  if (menu.id === "seongju_melon" && has("q2_sweet") && has("q3_point")) {
    bonus += 5;
  }

  return bonus;
}

function recommendLocalMenu(answers) {
  const userTasteScore = {};

  answers.forEach((answer) => {
    const tags = answerTags[answer] || {};
    addScores(userTasteScore, tags, 1);
  });

  const result = localMenus.map((menu) => {
    let score = 0;

    for (const tag in menu.tags) {
      const userScore = userTasteScore[tag] || 0;
      const menuScore = menu.tags[tag] || 0;

      score += userScore * menuScore;
    }

    const bonus = calculateBonus(menu, answers);
    score += bonus;

    return {
      ...menu,
      score,
      bonus,
    };
  });

  result.sort((a, b) => b.score - a.score);

  return {
    bestMenu: result[0],
    secondMenu: result[1],
    allResults: result,
    userTasteScore,
  };
}

function renderQuestion() {
  const currentQuestion = tasteQuestions[currentQuestionIndex];

  progressText.textContent = `${currentQuestionIndex + 1} / ${tasteQuestions.length}`;

  progressFill.style.width = `${
    ((currentQuestionIndex + 1) / tasteQuestions.length) * 100
  }%`;

  questionTitle.textContent = currentQuestion.title;
  optionContainer.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.textContent = option.text;

    button.addEventListener("click", () => {
      button.classList.add("selected");

      setTimeout(() => {
        selectedAnswers.push(option.value);

        if (currentQuestionIndex < tasteQuestions.length - 1) {
          currentQuestionIndex++;
          renderQuestion();
        } else {
          showResult();
        }
      }, 250);
    });

    optionContainer.appendChild(button);
  });
}

function showResult() {
  const result = recommendLocalMenu(selectedAnswers);
  latestRecommendation = result.bestMenu;

  trackEvent("recommend_result_view", {
    menu_id: result.bestMenu.id,
    menu_name: result.bestMenu.name,
    menu_region: result.bestMenu.region,
    type_name: result.bestMenu.typeName,
  });

  typeName.textContent = result.bestMenu.typeName;
  menuRegion.textContent = result.bestMenu.region;
  menuName.textContent = result.bestMenu.name;
  menuReason.textContent = result.bestMenu.reason;
  secondMenuName.textContent = result.secondMenu.name;

  menuImage.src = result.bestMenu.image;
  menuImage.alt = result.bestMenu.name;

  keywordList.innerHTML = "";

  result.bestMenu.keywords.forEach((keyword) => {
    const keywordElement = document.createElement("span");
    keywordElement.className = "keyword";
    keywordElement.textContent = `#${keyword}`;
    keywordList.appendChild(keywordElement);
  });

  showScreen(resultScreen);
}

function startQuiz() {
  currentQuestionIndex = 0;
  selectedAnswers = [];
  latestRecommendation = null;

  trackEvent("recommend_start", {
    button_type: "algorithm_start",
  });

  showScreen(quizScreen);
  renderQuestion();
}

retryButton.addEventListener("click", startQuiz);

orderButton.addEventListener("click", () => {
  trackEvent("order_button_click", {
    source_path: "recommend_algorithm",
    button_type: "algorithm_order_button",
    menu_id: latestRecommendation ? latestRecommendation.id : "",
    menu_name: latestRecommendation ? latestRecommendation.name : "",
  });

  orderModal.classList.add("active");
});

modalCloseButton.addEventListener("click", () => {
  orderModal.classList.remove("active");
});

orderModal.addEventListener("click", (event) => {
  if (event.target === orderModal) {
    orderModal.classList.remove("active");
  }
});

startQuiz();
