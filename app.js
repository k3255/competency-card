// ----------------------------------------------------
// 1. Competency Card Data Definition
// ----------------------------------------------------
const competencyData = [
  {
    id: "comm",
    title: "의사소통",
    englishTitle: "Communication",
    category: "대인관계",
    icon: "message-square",
    desc: "다양한 이해관계자와의 원활한 소통을 통해 신뢰를 구축하고 의견을 명확히 조율합니다.",
    keywords: ["경청과 공감", "명확한 전달", "의견 조율"],
    theme: "theme-purple"
  },
  {
    id: "prob",
    title: "문제해결",
    englishTitle: "Problem Solving",
    category: "사고혁신",
    icon: "lightbulb",
    desc: "문제를 다각도로 분석하여 실질적인 해결 대안을 도출하고 의사결정을 지원합니다.",
    keywords: ["원인 분석", "창의적 대안", "의사결정"],
    theme: "theme-blue"
  },
  {
    id: "team",
    title: "협업과 팀워크",
    englishTitle: "Collaboration",
    category: "대인관계",
    icon: "users",
    desc: "공동의 목표 달성을 위해 다양성을 존중하고 협력적 네트워크를 구축하여 동반 성장을 도모합니다.",
    keywords: ["다양성 존중", "상호 협력", "신뢰 형성"],
    theme: "theme-emerald"
  },
  {
    id: "lead",
    title: "리더십",
    englishTitle: "Leadership",
    category: "조직관리",
    icon: "award",
    desc: "명확한 비전을 제시하고 조직원들의 역량을 이끌어내어 주도적으로 목표를 달성합니다.",
    keywords: ["비전 제시", "임파워먼트", "성과 창출"],
    theme: "theme-amber"
  },
  {
    id: "crea",
    title: "창의성",
    englishTitle: "Creativity",
    category: "사고혁신",
    icon: "zap",
    desc: "기존의 고정관념에서 벗어나 새로운 가치를 창출하고 혁신적인 아이디어를 제안합니다.",
    keywords: ["새로운 시각", "아이디어 창출", "혁신 지향"],
    theme: "theme-rose"
  },
  {
    id: "self",
    title: "자기주도성",
    englishTitle: "Self-Direction",
    category: "자기관리",
    icon: "user-check",
    desc: "스스로 명확한 목표를 설정하고, 지속적인 학습과 피드백을 통해 끊임없이 자신을 개발합니다.",
    keywords: ["목표 설정", "지속적 학습", "성찰과 개선"],
    theme: "theme-indigo"
  },
  {
    id: "cust",
    title: "고객지향성",
    englishTitle: "Customer Centricity",
    category: "비즈니스",
    icon: "heart",
    desc: "고객의 숨겨진 요구를 이해하고 차별화된 가치를 지속적으로 제공하여 만족을 극대화합니다.",
    keywords: ["고객 니즈 파악", "가치 창출", "장기적 관계"],
    theme: "theme-teal"
  },
  {
    id: "stra",
    title: "전략적 사고",
    englishTitle: "Strategic Thinking",
    category: "사고혁신",
    icon: "trending-up",
    desc: "거시적 트렌드와 장기적 시각을 바탕으로 조직이 나아갈 목표와 최적의 전략 경로를 설계합니다.",
    keywords: ["거시적 안목", "전략 경로 설계", "기회 발굴"],
    theme: "theme-violet"
  },
  {
    id: "exec",
    title: "실행력",
    englishTitle: "Execution",
    category: "업무수행",
    icon: "play",
    desc: "설정된 목표를 완수하기 위해 장애물을 적극 극복하고 철저한 계획하에 결과를 이끌어냅니다.",
    keywords: ["목표 달성 의지", "장애물 돌파", "계획적 실행"],
    theme: "theme-cyan"
  },
  {
    id: "anal",
    title: "분석적 사고",
    englishTitle: "Analytical Thinking",
    category: "업무수행",
    icon: "bar-chart-2",
    desc: "복잡한 데이터와 현상을 논리적으로 쪼개어 패턴을 발견하고 합리적인 인사이트를 도출합니다.",
    keywords: ["데이터 분석", "논리적 인과", "인사이트 도출"],
    theme: "theme-pink"
  }
];

// ----------------------------------------------------
// 2. State Variables
// ----------------------------------------------------
// Array to store selected card IDs. Indices 0, 1, 2 correspond to Slot 1, 2, 3
let selectedCards = [null, null, null];

// ----------------------------------------------------
// 3. DOM Elements Setup
// ----------------------------------------------------
const cardsPool = document.getElementById("cards-pool");
const slots = [
  document.getElementById("slot-1"),
  document.getElementById("slot-2"),
  document.getElementById("slot-3")
];
const selectionCounter = document.getElementById("selection-counter");
const poolCount = document.getElementById("pool-count");
const btnReset = document.getElementById("btn-reset");
const btnDownload = document.getElementById("btn-download");
const pdfExportContainer = document.getElementById("pdf-export-container");

// Form Inputs
const inputName = document.getElementById("user-name");
const inputDept = document.getElementById("user-dept");
const inputVision = document.getElementById("user-vision");

// ----------------------------------------------------
// 4. Initialize Competency Pool Cards
// ----------------------------------------------------
function initPool() {
  cardsPool.innerHTML = "";
  competencyData.forEach(card => {
    const cardEl = document.createElement("div");
    cardEl.className = `comp-card ${card.theme}`;
    cardEl.id = `card-${card.id}`;
    cardEl.draggable = true;
    cardEl.dataset.cardId = card.id;

    cardEl.innerHTML = `
      <div class="card-header-theme"></div>
      <div class="card-top">
        <span class="card-tag">${card.category}</span>
        <div class="card-icon-box">
          <i data-lucide="${card.icon}"></i>
        </div>
      </div>
      <div class="card-title-area">
        <h3>${card.title}</h3>
        <span class="eng-title">${card.englishTitle}</span>
      </div>
      <p class="card-desc">${card.desc}</p>
      <div class="card-keywords">
        ${card.keywords.map(kw => `<span class="keyword-badge">#${kw}</span>`).join("")}
      </div>
    `;

    // Drag events for cards in pool
    cardEl.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", card.id);
      e.dataTransfer.setData("sourceSlotIndex", "-1");
      cardEl.classList.add("dragging");
    });

    cardEl.addEventListener("dragend", () => {
      cardEl.classList.remove("dragging");
    });

    // Click event for cards in pool (Click to select)
    cardEl.addEventListener("click", () => {
      if (selectedCards.includes(card.id)) return;
      selectCardToFirstEmptySlot(card.id);
    });

    cardsPool.appendChild(cardEl);
  });

  lucide.createIcons();
}

// ----------------------------------------------------
// 5. Drag & Drop Event Listeners for Slots
// ----------------------------------------------------
function setupSlotsDragAndDrop() {
  slots.forEach((slot, targetIndex) => {
    // Highlight slot when dragging over
    slot.addEventListener("dragover", (e) => {
      e.preventDefault();
      // Only allow dropping if not already the same card
      slot.classList.add("drag-over");
    });

    slot.addEventListener("dragleave", () => {
      slot.classList.remove("drag-over");
    });

    slot.addEventListener("drop", (e) => {
      e.preventDefault();
      slot.classList.remove("drag-over");

      const cardId = e.dataTransfer.getData("text/plain");
      const sourceSlotIndex = parseInt(e.dataTransfer.getData("sourceSlotIndex"), 10);

      if (!cardId) return;

      // Handle drop cases
      if (sourceSlotIndex === -1) {
        // Dragging from pool to slot
        const alreadySelectedIndex = selectedCards.indexOf(cardId);
        if (alreadySelectedIndex !== -1) {
          // If the card is already in another slot, remove it from that slot first
          selectedCards[alreadySelectedIndex] = null;
        }

        // If slot is occupied, swap/return the existing card to pool
        const existingCardId = selectedCards[targetIndex];
        selectedCards[targetIndex] = cardId;
        
        // If there was an existing card in that slot and it wasn't the dropped card,
        // it automatically goes back to the pool because we only store the new one
      } else {
        // Dragging from one slot to another
        const existingCardId = selectedCards[targetIndex]; // Card at target slot
        selectedCards[targetIndex] = cardId;
        selectedCards[sourceSlotIndex] = existingCardId; // Swap them
      }

      updateSelectionUI();
    });
  });
}

// ----------------------------------------------------
// 6. Selection & State Management Logic
// ----------------------------------------------------
function selectCardToFirstEmptySlot(cardId) {
  const emptyIndex = selectedCards.indexOf(null);
  if (emptyIndex !== -1) {
    selectedCards[emptyIndex] = cardId;
    updateSelectionUI();
  } else {
    // Visual feedback when full
    showToast("최대 3장까지만 선택할 수 있습니다. 기존 선택을 취소하거나 초기화해 주세요.");
  }
}

function removeCardFromSlot(slotIndex) {
  selectedCards[slotIndex] = null;
  updateSelectionUI();
}

function updateSelectionUI() {
  let selectedCount = 0;

  slots.forEach((slot, index) => {
    const cardId = selectedCards[index];
    
    if (cardId) {
      selectedCount++;
      const card = competencyData.find(c => c.id === cardId);

      // Create card template for slot (smaller, with delete button)
      slot.innerHTML = `
        <div class="comp-card ${card.theme}" draggable="true" id="selected-card-${cardId}">
          <span class="btn-remove-card" title="제거"><i data-lucide="x"></i></span>
          <div class="card-header-theme"></div>
          <div class="card-top">
            <span class="card-tag">${card.category}</span>
            <div class="card-icon-box">
              <i data-lucide="${card.icon}"></i>
            </div>
          </div>
          <div class="card-title-area">
            <h3>${card.title}</h3>
            <span class="eng-title">${card.englishTitle}</span>
          </div>
          <p class="card-desc">${card.desc}</p>
          <div class="card-keywords">
            ${card.keywords.map(kw => `<span class="keyword-badge">#${kw}</span>`).join("")}
          </div>
        </div>
      `;

      // Set up remove button listener
      const removeBtn = slot.querySelector(".btn-remove-card");
      removeBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent trigger drag
        removeCardFromSlot(index);
      });

      // Set up click on card itself inside slot to remove it
      const cardEl = slot.querySelector(".comp-card");
      cardEl.addEventListener("click", () => {
        removeCardFromSlot(index);
      });

      // Allow dragging card OUT of slots to move them to other slots
      cardEl.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", cardId);
        e.dataTransfer.setData("sourceSlotIndex", index.toString());
        cardEl.classList.add("dragging");
      });

      cardEl.addEventListener("dragend", () => {
        cardEl.classList.remove("dragging");
      });

    } else {
      // Empty slot placeholder
      slot.innerHTML = `
        <div class="slot-placeholder">
          <i data-lucide="plus-circle" class="placeholder-icon"></i>
          <p>카드를 드래그하거나 클릭하여 추가</p>
        </div>
      `;
    }
  });

  // Update classes on cards in pool
  competencyData.forEach(card => {
    const poolCardEl = document.getElementById(`card-${card.id}`);
    if (poolCardEl) {
      if (selectedCards.includes(card.id)) {
        poolCardEl.classList.add("selected-in-pool");
        poolCardEl.setAttribute("draggable", "false");
      } else {
        poolCardEl.classList.remove("selected-in-pool");
        poolCardEl.setAttribute("draggable", "true");
      }
    }
  });

  // Update counters
  selectionCounter.innerText = `${selectedCount} / 3`;
  poolCount.innerText = 10 - selectedCount;

  // Toggle download button
  if (selectedCount === 3) {
    btnDownload.removeAttribute("disabled");
  } else {
    btnDownload.setAttribute("disabled", "true");
  }

  // Reinitialize icons in dynamic content
  lucide.createIcons();
}

// ----------------------------------------------------
// 7. PDF Export Layout Generation
// ----------------------------------------------------
function buildPdfReport() {
  const nameVal = inputName.value.trim() || "홍길동";
  const deptVal = inputDept.value.trim() || "소속 없음";
  const visionVal = inputVision.value.trim() || "나의 한 줄 코멘트가 등록되지 않았습니다.";
  const dateString = new Date().toLocaleDateString("ko-KR", {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Get selected card data objects
  const cards = selectedCards.map((id, index) => {
    const cardData = competencyData.find(c => c.id === id);
    return { ...cardData, priority: index + 1 };
  });

  // Build the clean PDF output layout
  pdfExportContainer.innerHTML = `
    <div class="pdf-header">
      <div class="pdf-logo">
        <i data-lucide="award"></i> Core Competency Report
      </div>
      <h1>핵심 역량 진단 보고서</h1>
      <p>나의 성향과 전문성에 부합하는 상위 3대 핵심 역량을 분석한 결과 리포트입니다.</p>
    </div>

    <div class="pdf-metadata">
      <div class="pdf-meta-item">
        <span class="pdf-meta-label">작성자</span>
        <span class="pdf-meta-value">${nameVal}</span>
      </div>
      <div class="pdf-meta-item">
        <span class="pdf-meta-label">소속 / 직무</span>
        <span class="pdf-meta-value">${deptVal}</span>
      </div>
      <div class="pdf-meta-item">
        <span class="pdf-meta-label">발행일자</span>
        <span class="pdf-meta-value">${dateString}</span>
      </div>
    </div>

    <div class="pdf-vision-box">
      <div class="pdf-vision-title">나의 성장 다짐 & 코멘트</div>
      <div class="pdf-vision-content">“ ${visionVal} ”</div>
    </div>

    <div class="pdf-selected-list">
      ${cards.map(card => `
        <div class="pdf-card pdf-${card.theme}">
          <span class="pdf-card-priority">${card.priority}순위</span>
          <div class="pdf-card-top">
            <div class="pdf-card-title">
              <h2>${card.title}</h2>
              <span>${card.englishTitle}</span>
            </div>
            <span class="pdf-card-tag">${card.category}</span>
          </div>
          <p class="pdf-card-desc">${card.desc}</p>
          <div class="pdf-card-keywords">
            ${card.keywords.map(kw => `<span class="pdf-keyword-badge">#${kw}</span>`).join("")}
          </div>
        </div>
      `).join("")}
    </div>

    <div class="pdf-footer">
      © Core Competency Designer. 본 보고서는 자체 역량 진단을 통해 출력된 정식 파일입니다.
    </div>
  `;

  // Render icons for PDF
  lucide.createIcons();
}

function downloadPdf() {
  buildPdfReport();
  
  const nameVal = inputName.value.trim() || "홍길동";
  
  const opt = {
    margin:       10, // margins in mm
    filename:     `${nameVal}_핵심역량_진단보고서.pdf`,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { 
      scale: 2, 
      useCORS: true, 
      letterRendering: true,
      logging: false
    },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // Generate and save
  html2pdf().set(opt).from(pdfExportContainer).save();
}

// ----------------------------------------------------
// 8. Event Bindings
// ----------------------------------------------------
btnReset.addEventListener("click", () => {
  if (confirm("선택한 모든 카드를 초기화하고 다시 시작하시겠습니까?")) {
    selectedCards = [null, null, null];
    updateSelectionUI();
  }
});

btnDownload.addEventListener("click", downloadPdf);

// ----------------------------------------------------
// 9. Toast Warning Helper
// ----------------------------------------------------
function showToast(message) {
  // Check if a toast element already exists
  let toast = document.getElementById("custom-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "custom-toast";
    // Quick style for toast
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "24px",
      left: "50%",
      transform: "translateX(-50%) translateY(100px)",
      background: "rgba(239, 68, 68, 0.95)",
      color: "#fff",
      padding: "12px 24px",
      borderRadius: "10px",
      fontSize: "0.9rem",
      fontWeight: "700",
      zIndex: "9999",
      boxShadow: "0 4px 15px rgba(239, 68, 68, 0.3)",
      transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease",
      opacity: "0",
      pointerEvents: "none"
    });
    document.body.appendChild(toast);
  }

  toast.innerText = message;
  toast.style.transform = "translateX(-50%) translateY(0)";
  toast.style.opacity = "1";

  setTimeout(() => {
    toast.style.transform = "translateX(-50%) translateY(100px)";
    toast.style.opacity = "0";
  }, 3500);
}

// ----------------------------------------------------
// 10. Startup
// ----------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  initPool();
  setupSlotsDragAndDrop();
  updateSelectionUI();
});
