const PUZZLE_SETS = [
  {
    id: "set1",
    tabLabel: "Set 1: Basic (MEDAL)",
    title: "SET 1: BASIC VOCABULARY",
    secretKeyword: "MEDAL",
    secretIcon: "🎖️",
    rows: [
      {
        word: "ARMY",
        keywordIndex: 2, // M
        emoji: "🪖",
        clueEn: "A large organized military force that fights on land.",
        clueVi: "Quân đội"
      },
      {
        word: "PEACE",
        keywordIndex: 1, // E
        emoji: "🕊️",
        clueEn: "A state of freedom from war and violence.",
        clueVi: "Hòa bình"
      },
      {
        word: "SOLDIER",
        keywordIndex: 3, // D
        emoji: "💂",
        clueEn: "A person who serves in the army to protect the country.",
        clueVi: "Người lính / Bộ đội"
      },
      {
        word: "FLAG",
        keywordIndex: 2, // A
        emoji: "🇻🇳",
        clueEn: "A piece of cloth with a red background and a yellow star.",
        clueVi: "Lá cờ"
      },
      {
        word: "SALUTE",
        keywordIndex: 2, // L
        emoji: "🫡",
        clueEn: "A formal hand gesture soldiers make to show respect.",
        clueVi: "Chào điều lệnh"
      }
    ]
  },
  {
    id: "set2",
    tabLabel: "Set 2: Spirit (BRAVE)",
    title: "SET 2: SPIRIT & VALUES",
    secretKeyword: "BRAVE",
    secretIcon: "🦁",
    rows: [
      {
        word: "COMBAT",
        keywordIndex: 3, // B
        emoji: "⚔️",
        clueEn: "Active fighting between armed forces.",
        clueVi: "Chiến đấu"
      },
      {
        word: "MARCH",
        keywordIndex: 2, // R
        emoji: "🥾",
        clueEn: "To walk together in regular, steady steps like soldiers.",
        clueVi: "Hành quân / Diễu hành"
      },
      {
        word: "COURAGE",
        keywordIndex: 4, // A
        emoji: "🔥",
        clueEn: "The ability to face danger without showing fear.",
        clueVi: "Lòng dũng cảm"
      },
      {
        word: "SERVICE",
        keywordIndex: 3, // V
        emoji: "🤝",
        clueEn: "The act of working for and helping one's country.",
        clueVi: "Phục vụ / Nghĩa vụ"
      },
      {
        word: "DEFEND",
        keywordIndex: 1, // E
        emoji: "🛡️",
        clueEn: "To protect a country or people from attack.",
        clueVi: "Bảo vệ"
      }
    ]
  },
  {
    id: "set3",
    tabLabel: "Set 3: Symbols (GLORY)",
    title: "SET 3: SYMBOLS & PRIDE",
    secretKeyword: "GLORY",
    secretIcon: "🏆",
    rows: [
      {
        word: "BADGE",
        keywordIndex: 3, // G
        emoji: "📛",
        clueEn: "A small metal or cloth emblem worn on a uniform to show rank.",
        clueVi: "Huy hiệu / Quân hiệu"
      },
      {
        word: "HELMET",
        keywordIndex: 2, // L
        emoji: "🪖",
        clueEn: "A hard protective hat worn by soldiers (e.g., pith helmet).",
        clueVi: "Mũ cối / Mũ bảo hộ"
      },
      {
        word: "UNIFORM",
        keywordIndex: 4, // O
        emoji: "🧥",
        clueEn: "Special green clothing worn by all members of the army.",
        clueVi: "Quân phục"
      },
      {
        word: "VICTORY",
        keywordIndex: 5, // R
        emoji: "✌️",
        clueEn: "Success in winning a battle or war.",
        clueVi: "Chiến thắng"
      },
      {
        word: "DUTY",
        keywordIndex: 3, // Y
        emoji: "📜",
        clueEn: "Something that you must do because it is your responsibility.",
        clueVi: "Nhiệm vụ / Bổn phận"
      }
    ]
  },
  {
    id: "set4",
    tabLabel: "Set 4: History (NATION)",
    title: "SET 4: HISTORY & NATION",
    secretKeyword: "NATION",
    secretIcon: "🌏",
    rows: [
      {
        word: "DEFENSE",
        keywordIndex: 4, // N
        emoji: "🏰",
        clueEn: "Protection of a country's borders and sovereignty.",
        clueVi: "Quốc phòng"
      },
      {
        word: "PATRIOT",
        keywordIndex: 1, // A
        emoji: "❤️",
        clueEn: "A person who deeply loves and supports their country.",
        clueVi: "Người yêu nước"
      },
      {
        word: "HISTORY",
        keywordIndex: 3, // T
        emoji: "📖",
        clueEn: "Past events, such as the founding of the army on Dec 22, 1944.",
        clueVi: "Lịch sử"
      },
      {
        word: "MILITARY",
        keywordIndex: 3, // I
        emoji: "⭐",
        clueEn: "Relating to soldiers, armed forces, or war.",
        clueVi: "Quân sự"
      },
      {
        word: "HERO",
        keywordIndex: 3, // O
        emoji: "🦸",
        clueEn: "A person admired for great bravery and noble deeds.",
        clueVi: "Anh hùng"
      },
      {
        word: "BANNER",
        keywordIndex: 2, // N
        emoji: "🚩",
        clueEn: "A long flag or cloth carrying a unit's symbol or slogan.",
        clueVi: "Ngọn cờ / Biểu ngữ"
      }
    ]
  },
  {
    id: "set5",
    tabLabel: "Set 5: Daily Life (HONOR)",
    title: "SET 5: SOLDIER'S DAILY LIFE",
    secretKeyword: "HONOR",
    secretIcon: "🌟",
    rows: [
      {
        word: "SHIELD",
        keywordIndex: 1, // H
        emoji: "🛡️",
        clueEn: "Something used as protection against danger.",
        clueVi: "Lá chắn"
      },
      {
        word: "BOOTS",
        keywordIndex: 1, // O
        emoji: "🥾",
        clueEn: "Strong leather or canvas shoes worn by soldiers.",
        clueVi: "Ủng / Giày bốt"
      },
      {
        word: "CANTEEN",
        keywordIndex: 2, // N
        emoji: "🧴",
        clueEn: "A small container used by soldiers to carry drinking water.",
        clueVi: "Bi đông đựng nước"
      },
      {
        word: "COMPASS",
        keywordIndex: 1, // O
        emoji: "🧭",
        clueEn: "An instrument with a needle used to find directions.",
        clueVi: "La bàn"
      },
      {
        word: "BARRACKS",
        keywordIndex: 2, // R
        emoji: "🏢",
        clueEn: "Buildings where soldiers live and sleep together.",
        clueVi: "Doanh trại"
      }
    ]
  },
  {
    id: "set6",
    tabLabel: "Set 6: Celebration (THANKS)",
    title: "SET 6: CELEBRATION & GRATITUDE",
    secretKeyword: "THANKS",
    secretIcon: "💐",
    rows: [
      {
        word: "WREATH",
        keywordIndex: 4, // T
        emoji: "💐",
        clueEn: "A ring of flowers laid at a monument to remember fallen heroes.",
        clueVi: "Vòng hoa tưởng niệm"
      },
      {
        word: "ANTHEM",
        keywordIndex: 3, // H
        emoji: "🎵",
        clueEn: "The official national song sung on important holidays.",
        clueVi: "Quốc ca"
      },
      {
        word: "PARADE",
        keywordIndex: 1, // A
        emoji: "🎺",
        clueEn: "A public celebration where troops march in front of crowds.",
        clueVi: "Diễu binh / Diễu hành"
      },
      {
        word: "CEREMONY",
        keywordIndex: 6, // N
        emoji: "🎗️",
        clueEn: "A formal event held on December 22nd to honor the army.",
        clueVi: "Buổi lễ kỷ niệm"
      },
      {
        word: "BACKPACK",
        keywordIndex: 3, // K
        emoji: "🎒",
        clueEn: "A canvas bag carried on a soldier's shoulders during marches.",
        clueVi: "Ba lô con cóc"
      },
      {
        word: "RESPECT",
        keywordIndex: 2, // S
        emoji: "🙏",
        clueEn: "Deep admiration for someone's sacrifice and service.",
        clueVi: "Sự kính trọng"
      }
    ]
  }
];

let currentSetIndex = 0;
let showAnswerKey = false;
let showVietnamese = false;
// Store user input per set so switching tabs preserves progress
const userInputsBySet = {};

const setSelectorEl = document.getElementById("setSelector");
const subTitleEl = document.getElementById("subTitle");
const cluesPanelEl = document.getElementById("cluesPanel");
const gridEl = document.getElementById("crosswordGrid");
const secretSlotsEl = document.getElementById("secretSlots");
const secretIconEl = document.querySelector(".secret-icon");
const statusMsgEl = document.getElementById("statusMsg");

const modeToggleBtn = document.getElementById("modeToggleBtn");
const toggleViBtn = document.getElementById("toggleViBtn");
const printBtn = document.getElementById("printBtn");
const checkBtn = document.getElementById("checkBtn");
const hintBtn = document.getElementById("hintBtn");
const clearBtn = document.getElementById("clearBtn");

function getCurrentSet() {
  return PUZZLE_SETS[currentSetIndex];
}

function ensureSetState(setObj) {
  if (!userInputsBySet[setObj.id]) {
    userInputsBySet[setObj.id] = setObj.rows.map((r) => Array(r.word.length).fill(""));
  }
  return userInputsBySet[setObj.id];
}

function renderTabs() {
  setSelectorEl.innerHTML = "";
  PUZZLE_SETS.forEach((setObj, idx) => {
    const btn = document.createElement("button");
    btn.className = "set-tab" + (idx === currentSetIndex ? " active" : "");
    btn.textContent = setObj.tabLabel;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", idx === currentSetIndex ? "true" : "false");
    btn.addEventListener("click", () => {
      currentSetIndex = idx;
      statusMsgEl.textContent = "";
      renderAll();
    });
    setSelectorEl.appendChild(btn);
  });
}

function renderClues(setObj) {
  cluesPanelEl.innerHTML = "";
  setObj.rows.forEach((row, idx) => {
    const card = document.createElement("div");
    card.className = "clue-card";

    const iconWrap = document.createElement("div");
    iconWrap.className = "clue-icon-wrap";
    iconWrap.innerHTML = `<span class="clue-emoji">${row.emoji}</span><span class="clue-num">${idx + 1}.</span>`;

    const textWrap = document.createElement("div");
    textWrap.className = "clue-text";
    textWrap.innerHTML = `<div>${row.clueEn}</div>` +
      (showVietnamese ? `<div class="clue-vi">Gợi ý: ${row.clueVi} (${row.word.length} chữ cái)</div>` : "");

    card.appendChild(iconWrap);
    card.appendChild(textWrap);
    cluesPanelEl.appendChild(card);
  });
}

function renderGrid(setObj) {
  gridEl.innerHTML = "";
  const state = ensureSetState(setObj);
  const maxKeywordCol = Math.max(...setObj.rows.map((r) => r.keywordIndex));

  // Header row with "↓ SECRET KEYWORD" above the keyword column
  const headerRow = document.createElement("div");
  headerRow.className = "keyword-header-row";
  const numSpacer = document.createElement("div");
  numSpacer.className = "row-number-badge";
  headerRow.appendChild(numSpacer);

  for (let c = 0; c <= maxKeywordCol; c++) {
    const sp = document.createElement("div");
    sp.className = "row-spacer";
    sp.style.height = "26px";
    if (c === maxKeywordCol) {
      sp.style.display = "flex";
      sp.style.justifyContent = "center";
      sp.style.alignItems = "flex-end";
      const banner = document.createElement("div");
      banner.className = "keyword-banner";
      banner.innerHTML = `<span>SECRET KEYWORD</span><span>↓</span>`;
      sp.appendChild(banner);
    }
    headerRow.appendChild(sp);
  }
  gridEl.appendChild(headerRow);

  setObj.rows.forEach((row, rIdx) => {
    const leftPad = maxKeywordCol - row.keywordIndex;

    const rowEl = document.createElement("div");
    rowEl.className = "grid-row";

    // Row number badge before the first cell
    for (let s = 0; s < leftPad; s++) {
      const spacer = document.createElement("div");
      spacer.className = "row-spacer";
      rowEl.appendChild(spacer);
    }

    const numBadge = document.createElement("div");
    numBadge.className = "row-number-badge";
    numBadge.textContent = `${rIdx + 1}`;
    rowEl.appendChild(numBadge);

    for (let cIdx = 0; cIdx < row.word.length; cIdx++) {
      const wrap = document.createElement("div");
      const isKeyword = cIdx === row.keywordIndex;
      wrap.className = "cell-wrap" + (isKeyword ? " is-keyword" : "");

      if (cIdx === 0) {
        const cornerNum = document.createElement("span");
        cornerNum.className = "cell-corner-num";
        cornerNum.textContent = String(rIdx + 1);
        wrap.appendChild(cornerNum);
      }

      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 1;
      input.className = "cell-input";
      input.dataset.row = rIdx;
      input.dataset.col = cIdx;
      input.setAttribute("aria-label", `Row ${rIdx + 1} letter ${cIdx + 1}`);

      if (showAnswerKey) {
        input.value = row.word[cIdx];
        input.readOnly = true;
      } else {
        input.value = state[rIdx][cIdx];
        input.readOnly = false;
      }

      input.addEventListener("input", (e) => {
        const val = e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase();
        e.target.value = val;
        state[rIdx][cIdx] = val;
        e.target.classList.remove("is-correct", "is-wrong");
        updateSecretSlots(setObj);
        if (val && cIdx + 1 < row.word.length) {
          focusCell(rIdx, cIdx + 1);
        }
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && cIdx > 0) {
          focusCell(rIdx, cIdx - 1);
        } else if (e.key === "ArrowRight" && cIdx + 1 < row.word.length) {
          e.preventDefault();
          focusCell(rIdx, cIdx + 1);
        } else if (e.key === "ArrowLeft" && cIdx > 0) {
          e.preventDefault();
          focusCell(rIdx, cIdx - 1);
        } else if (e.key === "ArrowDown" && rIdx + 1 < setObj.rows.length) {
          e.preventDefault();
          const nextRow = setObj.rows[rIdx + 1];
          const targetCol = Math.min(cIdx, nextRow.word.length - 1);
          focusCell(rIdx + 1, targetCol);
        } else if (e.key === "ArrowUp" && rIdx > 0) {
          e.preventDefault();
          const prevRow = setObj.rows[rIdx - 1];
          const targetCol = Math.min(cIdx, prevRow.word.length - 1);
          focusCell(rIdx - 1, targetCol);
        }
      });

      wrap.appendChild(input);
      rowEl.appendChild(wrap);
    }

    gridEl.appendChild(rowEl);

    // Down arrow between rows under the keyword column
    if (rIdx < setObj.rows.length - 1) {
      const arrowRow = document.createElement("div");
      arrowRow.className = "arrow-row";
      const badgePad = document.createElement("div");
      badgePad.className = "row-number-badge";
      arrowRow.appendChild(badgePad);

      for (let s = 0; s <= maxKeywordCol; s++) {
        const ac = document.createElement("div");
        ac.className = "arrow-cell";
        if (s === maxKeywordCol) {
          ac.textContent = "↓";
        }
        arrowRow.appendChild(ac);
      }
      gridEl.appendChild(arrowRow);
    }
  });
}

function focusCell(r, c) {
  const el = gridEl.querySelector(`.cell-input[data-row="${r}"][data-col="${c}"]`);
  if (el) {
    el.focus();
    el.select();
  }
}

function updateSecretSlots(setObj) {
  const state = ensureSetState(setObj);
  secretIconEl.textContent = setObj.secretIcon;
  secretSlotsEl.innerHTML = "";
  setObj.rows.forEach((row, rIdx) => {
    const slot = document.createElement("div");
    slot.className = "secret-slot";
    slot.textContent = showAnswerKey ? row.word[row.keywordIndex] : (state[rIdx][row.keywordIndex] || "");
    secretSlotsEl.appendChild(slot);
  });
}

function renderAll() {
  const setObj = getCurrentSet();
  subTitleEl.textContent = `CROSSWORD PUZZLE — ${setObj.title}` + (showAnswerKey ? " (ANSWER KEY)" : "");
  renderTabs();
  renderClues(setObj);
  renderGrid(setObj);
  updateSecretSlots(setObj);
}

checkBtn.addEventListener("click", () => {
  if (showAnswerKey) return;
  const setObj = getCurrentSet();
  const state = ensureSetState(setObj);
  let total = 0;
  let correct = 0;

  setObj.rows.forEach((row, rIdx) => {
    for (let cIdx = 0; cIdx < row.word.length; cIdx++) {
      total++;
      const input = gridEl.querySelector(`.cell-input[data-row="${rIdx}"][data-col="${cIdx}"]`);
      const val = (state[rIdx][cIdx] || "").toUpperCase();
      input.classList.remove("is-correct", "is-wrong");
      if (val === row.word[cIdx]) {
        correct++;
        input.classList.add("is-correct");
      } else if (val !== "") {
        input.classList.add("is-wrong");
      }
    }
  });

  if (correct === total) {
    statusMsgEl.textContent = `🎉 Excellent! All ${total} letters & secret keyword "${setObj.secretKeyword}" are correct!`;
  } else {
    statusMsgEl.textContent = `Score: ${correct} / ${total} letters correct. Keep going!`;
  }
});

hintBtn.addEventListener("click", () => {
  if (showAnswerKey) return;
  const setObj = getCurrentSet();
  const state = ensureSetState(setObj);
  const emptyCells = [];

  setObj.rows.forEach((row, rIdx) => {
    for (let cIdx = 0; cIdx < row.word.length; cIdx++) {
      if ((state[rIdx][cIdx] || "").toUpperCase() !== row.word[cIdx]) {
        emptyCells.push({ rIdx, cIdx, letter: row.word[cIdx] });
      }
    }
  });

  if (emptyCells.length === 0) {
    statusMsgEl.textContent = "All letters are already filled correctly!";
    return;
  }

  const pick = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  state[pick.rIdx][pick.cIdx] = pick.letter;
  const input = gridEl.querySelector(`.cell-input[data-row="${pick.rIdx}"][data-col="${pick.cIdx}"]`);
  if (input) {
    input.value = pick.letter;
    input.classList.remove("is-wrong");
    input.classList.add("is-correct");
  }
  updateSecretSlots(setObj);
  statusMsgEl.textContent = `💡 Revealed 1 letter in row ${pick.rIdx + 1}.`;
});

clearBtn.addEventListener("click", () => {
  const setObj = getCurrentSet();
  userInputsBySet[setObj.id] = setObj.rows.map((r) => Array(r.word.length).fill(""));
  statusMsgEl.textContent = "";
  renderAll();
});

modeToggleBtn.addEventListener("click", () => {
  showAnswerKey = !showAnswerKey;
  modeToggleBtn.textContent = showAnswerKey ? "📄 Answer Key: ON" : "📄 Answer Key: OFF";
  statusMsgEl.textContent = "";
  renderAll();
});

toggleViBtn.addEventListener("click", () => {
  showVietnamese = !showVietnamese;
  toggleViBtn.textContent = showVietnamese ? "🇻🇳 Hints: ON" : "🇻🇳 Hints: OFF";
  renderClues(getCurrentSet());
});

printBtn.addEventListener("click", () => {
  window.print();
});

renderAll();
