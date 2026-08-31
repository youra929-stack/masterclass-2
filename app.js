/* =========================================================================
 * app.js — 한 잔 더 (게임 로직)
 * data.js 가 먼저 로드되어 PENALTY_CARDS / MINIGAME_CARDS / BALANCE_CARDS
 * 전역 배열이 준비되어 있다고 가정합니다.
 * ========================================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
   * 설정값
   * ------------------------------------------------------------------- */
  var MAX_PLAYERS = 12;
  var MIN_PLAYERS = 2;
  var RECENT_LIMIT = 5;              /* 직전 N개 카드는 다시 뽑지 않음 */

  var STORAGE_KEYS = {
    players: "hanjanduo.players",
    level: "hanjanduo.level",
    noAlcohol: "hanjanduo.noAlcohol"
  };

  var TYPE_LABEL = { penalty: "벌칙", minigame: "미니게임", balance: "밸런스" };

  var BALANCE_GUIDE = "동시에 손가락으로 고르세요! 소수 쪽이 마십니다";
  var BALANCE_GUIDE_ALT = "동시에 손가락으로 고르세요! 소수 쪽이 벌칙 미션!";

  /* ---------------------------------------------------------------------
   * 저장소 (localStorage 사용 불가 환경에서도 죽지 않도록 감싼다)
   * ------------------------------------------------------------------- */
  var memoryStore = {};

  function storeGet(key) {
    try {
      var v = window.localStorage.getItem(key);
      return v === null ? undefined : v;
    } catch (e) {
      return memoryStore[key];
    }
  }

  function storeSet(key, value) {
    memoryStore[key] = value;
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* 사파리 시크릿 모드 등에서는 메모리에만 보관 */
    }
  }

  /* ---------------------------------------------------------------------
   * 상태
   * ------------------------------------------------------------------- */
  var state = {
    players: [],
    level: "mild",
    noAlcohol: false,
    round: 0,
    recentIds: [],
    lastPlayer: null
  };

  function loadState() {
    var rawPlayers = storeGet(STORAGE_KEYS.players);
    if (rawPlayers) {
      try {
        var parsed = JSON.parse(rawPlayers);
        if (Object.prototype.toString.call(parsed) === "[object Array]") {
          state.players = parsed
            .filter(function (n) { return typeof n === "string" && n.trim() !== ""; })
            .slice(0, MAX_PLAYERS);
        }
      } catch (e) { /* 저장값이 깨졌으면 무시하고 빈 명단으로 시작 */ }
    }

    var level = storeGet(STORAGE_KEYS.level);
    state.level = level === "spicy" ? "spicy" : "mild";

    state.noAlcohol = storeGet(STORAGE_KEYS.noAlcohol) === "true";

    /* 기본값도 저장해 두어 새로고침 시 설정이 항상 명확하게 남도록 한다 */
    saveLevel();
    saveNoAlcohol();
  }

  function savePlayers()   { storeSet(STORAGE_KEYS.players, JSON.stringify(state.players)); }
  function saveLevel()     { storeSet(STORAGE_KEYS.level, state.level); }
  function saveNoAlcohol() { storeSet(STORAGE_KEYS.noAlcohol, state.noAlcohol ? "true" : "false"); }

  /* ---------------------------------------------------------------------
   * 카드 풀
   * ------------------------------------------------------------------- */
  var ALL_CARDS = [];

  function buildDeck() {
    var groups = [
      { key: "p", list: PENALTY_CARDS },
      { key: "m", list: MINIGAME_CARDS },
      { key: "b", list: BALANCE_CARDS }
    ];
    for (var g = 0; g < groups.length; g++) {
      var list = groups[g].list || [];
      for (var i = 0; i < list.length; i++) {
        var card = list[i];
        card.id = groups[g].key + i;      /* 최근 카드 추적용 고유 id */
        ALL_CARDS.push(card);
      }
    }
  }

  /* 순한맛 → mild 만 / 매운맛 → mild + spicy 모두 */
  function poolForLevel() {
    return ALL_CARDS.filter(function (c) {
      return state.level === "spicy" ? true : c.level === "mild";
    });
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function drawCard() {
    var pool = poolForLevel();
    if (pool.length === 0) return null;

    var fresh = pool.filter(function (c) {
      return state.recentIds.indexOf(c.id) === -1;
    });
    /* 카드가 부족해서 전부 걸러지면 전체 풀에서 뽑는다 */
    var card = pickRandom(fresh.length > 0 ? fresh : pool);

    state.recentIds.push(card.id);
    if (state.recentIds.length > RECENT_LIMIT) state.recentIds.shift();

    return card;
  }

  /* 참가자 중 1명 지목. 3명 이상이면 직전에 뽑힌 사람은 연속으로 안 나오게 */
  function pickPlayer() {
    if (state.players.length === 0) return "";
    var candidates = state.players;
    if (state.players.length >= 3 && state.lastPlayer) {
      var filtered = state.players.filter(function (n) { return n !== state.lastPlayer; });
      if (filtered.length > 0) candidates = filtered;
    }
    var name = pickRandom(candidates);
    state.lastPlayer = name;
    return name;
  }

  /* ---------------------------------------------------------------------
   * DOM 참조
   * ------------------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }

  var el = {
    screenHome: $("screen-home"),
    screenGame: $("screen-game"),

    form: $("player-form"),
    input: $("player-input"),
    list: $("player-list"),
    empty: $("player-empty"),
    count: $("player-count"),
    playerMsg: $("player-msg"),

    levelBtns: document.querySelectorAll(".level-btn"),
    noAlcoholInputs: document.querySelectorAll(".noalcohol-input"),

    startBtn: $("start-btn"),
    startHint: $("start-hint"),

    quitBtn: $("quit-btn"),
    nextBtn: $("next-btn"),
    passBtn: $("pass-btn"),
    roundLabel: $("round-label"),

    card: $("card"),
    badge: $("card-badge"),
    cardName: $("card-name"),
    cardTitle: $("card-title"),
    cardText: $("card-text"),
    balanceWrap: $("card-balance"),
    balanceTopic: $("balance-topic"),
    optionA: $("option-a"),
    optionB: $("option-b"),
    balanceGuide: $("balance-guide")
  };

  /* ---------------------------------------------------------------------
   * 홈 화면 렌더링
   * ------------------------------------------------------------------- */
  var msgTimer = null;

  function showMessage(text, isError) {
    el.playerMsg.textContent = text;
    el.playerMsg.className = isError ? "hint is-error" : "hint";
    if (msgTimer) clearTimeout(msgTimer);
    if (text) {
      msgTimer = setTimeout(function () {
        el.playerMsg.textContent = "";
        el.playerMsg.className = "hint";
      }, 2500);
    }
  }

  function renderPlayers() {
    el.list.innerHTML = "";

    state.players.forEach(function (name, index) {
      var li = document.createElement("li");
      li.className = "player-chip";

      var label = document.createElement("span");
      label.textContent = name;

      var x = document.createElement("button");
      x.type = "button";
      x.className = "chip-x";
      x.textContent = "✕";
      x.setAttribute("aria-label", name + " 삭제");
      x.addEventListener("click", function () { removePlayer(index); });

      li.appendChild(label);
      li.appendChild(x);
      el.list.appendChild(li);
    });

    el.empty.style.display = state.players.length === 0 ? "block" : "none";
    el.count.textContent = state.players.length + " / " + MAX_PLAYERS;

    var canStart = state.players.length >= MIN_PLAYERS;
    el.startBtn.disabled = !canStart;
    el.startHint.textContent = canStart
      ? "탭하거나 ‘다음 카드’를 눌러 진행하세요"
      : MIN_PLAYERS + "명 이상 등록해주세요";
  }

  function addPlayer(rawName) {
    var name = rawName.trim().replace(/\s+/g, " ");

    if (name === "") {
      showMessage("이름을 입력해주세요.", true);
      return;
    }
    if (state.players.length >= MAX_PLAYERS) {
      showMessage("참가자는 최대 " + MAX_PLAYERS + "명까지 등록할 수 있어요.", true);
      return;
    }
    if (state.players.indexOf(name) !== -1) {
      showMessage("이미 등록된 이름이에요. 다르게 적어주세요.", true);
      return;
    }

    state.players.push(name);
    savePlayers();
    renderPlayers();
    showMessage(name + "님 추가 완료!", false);

    el.input.value = "";
    el.input.focus();
  }

  function removePlayer(index) {
    var removed = state.players.splice(index, 1)[0];
    if (state.lastPlayer === removed) state.lastPlayer = null;
    savePlayers();
    renderPlayers();
    showMessage(removed + "님 삭제됨", false);
  }

  function renderLevel() {
    for (var i = 0; i < el.levelBtns.length; i++) {
      var btn = el.levelBtns[i];
      var on = btn.getAttribute("data-level") === state.level;
      btn.className = on ? "btn level-btn is-on" : "btn level-btn";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function renderNoAlcohol() {
    for (var i = 0; i < el.noAlcoholInputs.length; i++) {
      el.noAlcoholInputs[i].checked = state.noAlcohol;
    }
  }

  /* ---------------------------------------------------------------------
   * 게임 화면 렌더링
   * ------------------------------------------------------------------- */
  function fillName(template, name) {
    return String(template).split("{name}").join(name);
  }

  function bodyTextOf(card) {
    if (state.noAlcohol && card.altText) return card.altText;
    return card.text;
  }

  /* "{name}님! 미션" → { head: "지민님!", rest: "미션" }
     형식이 다른 카드(느낌표가 없거나 이름이 뒤에 나오는 경우)는
     이름만 크게 띄우고 문구 전체를 아래에 보여준다. */
  function splitHeadline(template, name) {
    var bang = template.indexOf("!");
    if (template.indexOf("{name}") === 0 && bang !== -1 && bang <= 12) {
      var filled = fillName(template, name);
      var at = filled.indexOf("!");
      return { head: filled.slice(0, at + 1), rest: filled.slice(at + 1).trim() };
    }
    return { head: name + "님", rest: fillName(template, name) };
  }

  /* 규칙 문구에서 "시작: OO님" 같은 마지막 안내 줄을 떼어낸다 */
  function stripLeadLine(text) {
    var lines = text.split("\n");
    var last = lines[lines.length - 1];
    if (lines.length > 1 && /^(시작|출제|시작 신호)\s*[:：]/.test(last.trim())) {
      lines.pop();
    }
    return lines.join("\n").trim();
  }

  function renderCard(card) {
    if (!card) return;

    el.badge.textContent = TYPE_LABEL[card.type] || "카드";
    el.badge.setAttribute("data-type", card.type);

    if (card.type === "balance") {
      el.balanceWrap.className = "balance-wrap is-on";
      el.cardName.textContent = "";
      el.cardTitle.textContent = "";
      el.cardText.textContent = "";
      el.balanceGuide.textContent = state.noAlcohol ? BALANCE_GUIDE_ALT : BALANCE_GUIDE;
      el.balanceTopic.textContent = card.text || "";
      el.optionA.textContent = card.optionA || "";
      el.optionB.textContent = card.optionB || "";
    } else {
      el.balanceWrap.className = "balance-wrap";
      var name = pickPlayer();
      var text = fillName(bodyTextOf(card), name);

      if (card.type === "minigame") {
        /* 미니게임: 시작할 사람 이름을 가장 크게, 그 아래 게임 이름 + 규칙.
           규칙 마지막의 "시작: OO님" 줄은 이름과 겹치므로 떼어낸다. */
        el.cardName.textContent = name + "님부터!";
        el.cardTitle.textContent = card.title || "";
        el.cardText.textContent = stripLeadLine(text);
      } else {
        /* 벌칙: "{name}님! 미션" 형태면 앞의 호명 부분만 크게 띄운다 */
        var split = splitHeadline(bodyTextOf(card), name);
        el.cardName.textContent = split.head;
        el.cardTitle.textContent = "";
        el.cardText.textContent = split.rest;
      }
    }

    /* 등장 애니메이션 재시작 */
    el.card.className = "card";
    void el.card.offsetWidth;
    el.card.className = "card is-new";
  }

  function nextCard(countRound) {
    if (countRound) {
      state.round += 1;
      el.roundLabel.textContent = state.round + "번째";
    }
    renderCard(drawCard());
  }

  /* ---------------------------------------------------------------------
   * 화면 전환
   * ------------------------------------------------------------------- */
  function showScreen(which) {
    el.screenHome.className = which === "home" ? "screen is-active" : "screen";
    el.screenGame.className = which === "game" ? "screen is-active" : "screen";
    window.scrollTo(0, 0);
  }

  function startGame() {
    if (state.players.length < MIN_PLAYERS) return;
    state.round = 0;
    state.recentIds = [];
    state.lastPlayer = null;
    showScreen("game");
    nextCard(true);
  }

  function quitGame() {
    showScreen("home");
    renderPlayers();
  }

  /* ---------------------------------------------------------------------
   * 이벤트 연결
   * ------------------------------------------------------------------- */
  function bindEvents() {
    el.form.addEventListener("submit", function (e) {
      e.preventDefault();
      addPlayer(el.input.value);
    });

    for (var i = 0; i < el.levelBtns.length; i++) {
      el.levelBtns[i].addEventListener("click", function () {
        state.level = this.getAttribute("data-level");
        saveLevel();
        renderLevel();
      });
    }

    for (var j = 0; j < el.noAlcoholInputs.length; j++) {
      el.noAlcoholInputs[j].addEventListener("change", function () {
        state.noAlcohol = this.checked;
        saveNoAlcohol();
        renderNoAlcohol();
      });
    }

    el.startBtn.addEventListener("click", startGame);
    el.quitBtn.addEventListener("click", quitGame);

    el.nextBtn.addEventListener("click", function () { nextCard(true); });
    el.passBtn.addEventListener("click", function () { nextCard(false); });

    el.card.addEventListener("click", function () { nextCard(true); });
    el.card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        nextCard(true);
      }
    });
  }

  /* ---------------------------------------------------------------------
   * 시작
   * ------------------------------------------------------------------- */
  function init() {
    buildDeck();
    loadState();
    renderPlayers();
    renderLevel();
    renderNoAlcohol();
    bindEvents();
    showScreen("home");
  }

  init();
})();
