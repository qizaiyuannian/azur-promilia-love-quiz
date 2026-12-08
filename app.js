(function () {
  "use strict";

  const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";
  const dataSource = isBrowser
    ? { DIMENSIONS, CHARACTERS, QUESTIONS }
    : require("./data.js");

  const DIMS = dataSource.DIMENSIONS;
  const CHARS = dataSource.CHARACTERS;
  const QLIST = dataSource.QUESTIONS;

  const OPTION_KEYS = ["A", "B", "C", "D"];
  const IMAGE_EXTS = ["webp", "png", "jpg", "jpeg"];
  const ASSET_VERSION = "20261208";

  // 计算每维理论最大绝对值（便于未来改题量也能自动归一化到 [-100, +100]）
  function getDimensionBounds() {
    const mins = new Array(DIMS.length).fill(0);
    const maxs = new Array(DIMS.length).fill(0);
    for (const q of QLIST) {
      const deltas = q.options.map((o) => o.delta);
      mins[q.dim] += Math.min(...deltas);
      maxs[q.dim] += Math.max(...deltas);
    }
    return { mins, maxs };
  }

  const DIM_BOUNDS = getDimensionBounds();

  // 将 24 题的答题记录转为 [-100, +100] 的 6 维向量
  function computeUserVector(answers) {
    const raw = new Array(DIMS.length).fill(0);
    for (let i = 0; i < QLIST.length; i++) {
      const choiceIdx = answers[i];
      if (choiceIdx == null) continue;
      const q = QLIST[i];
      const opt = q.options[choiceIdx];
      if (opt) raw[q.dim] += opt.delta;
    }
    return raw.map((val, d) => {
      const min = DIM_BOUNDS.mins[d];
      const max = DIM_BOUNDS.maxs[d];
      if (max === min) return 0;
      const normalized = ((val - min) / (max - min)) * 200 - 100;
      return Math.round(normalized);
    });
  }

  // 计算用户向量与单个角色的契合度（欧氏距离 + 余弦方向融合）
  function computeAffinity(userVec, charVec) {
    let sqSum = 0;
    let dot = 0;
    let magU = 0;
    let magC = 0;

    for (let i = 0; i < DIMS.length; i++) {
      const u = userVec[i];
      const c = charVec[i];
      const diff = u - c;
      sqSum += diff * diff;
      dot += u * c;
      magU += u * u;
      magC += c * c;
    }

    const rms = Math.sqrt(sqSum / DIMS.length); // [0, 200]
    const euclidSim = Math.max(0, 1 - rms / 185);
    const cos = magU > 0 && magC > 0 ? dot / (Math.sqrt(magU) * Math.sqrt(magC)) : 0;
    const cosSim = (cos + 1) / 2; // [0, 1]

    // 72% 绝对位置贴近度 + 28% 方向一致性，兼顾区分度与直觉体验
    const blended = 0.72 * euclidSim + 0.28 * cosSim;
    const percent = Math.max(22, Math.min(99, Math.round(24 + blended * 75)));
    return {
      score: blended,
      percent,
      rms
    };
  }

  function rankCharacters(userVec) {
    const ranked = CHARS.map((char) => {
      const res = computeAffinity(userVec, char.vector);
      return {
        char,
        score: res.score,
        percent: res.percent,
        rms: res.rms
      };
    });
    ranked.sort((a, b) => b.score - a.score || a.rms - b.rms);
    return ranked;
  }

  function getChemistryLabel(percent, rankIndex) {
    if (rankIndex === 0) {
      if (percent >= 92) return "天作之合 · 灵魂满频共振";
      if (percent >= 84) return "命定羁绊 · 超高默契拍档";
      return "星原奇缘 · 独特互补 CP";
    }
    if (rankIndex <= 3) return "高甜备选 · 随时可能擦出火花";
    if (rankIndex >= CHARS.length - 1) return "极致反差 · 欢喜冤家剧本";
    return `全员排行第 ${rankIndex + 1} 位`;
  }

  // Node 环境导出用于均衡度模拟测试
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      computeUserVector,
      computeAffinity,
      rankCharacters
    };
  }

  if (!isBrowser) return;

  // ==================== 浏览器交互层 ====================
  const state = {
    currentIndex: 0,
    answers: new Array(QLIST.length).fill(null),
    isAdvancing: false,
    userVector: null,
    ranked: [],
    viewingIndex: 0
  };

  // 图片探测结果缓存：{ [charId]: "images/..." }，仅缓存成功路径；进行中请求去重
  const portraitCache = new Map();
  const inFlightPortraits = new Map();
  let lastHeroPromise = Promise.resolve(null);

  const $ = (id) => document.getElementById(id);
  const el = {
    screenIntro: $("screen-intro"),
    screenQuiz: $("screen-quiz"),
    screenResult: $("screen-result"),
    btnStart: $("btn-start"),
    btnPrev: $("btn-prev"),
    btnCopy: $("btn-copy"),
    btnRestart: $("btn-restart"),
    quizTag: $("quiz-tag"),
    quizCounter: $("quiz-counter"),
    progressTrack: document.querySelector(".progress-track"),
    progressFill: $("progress-fill"),
    questionStage: $("question-stage"),
    questionText: $("question-text"),
    optionsList: $("options-list"),
    heroMedia: $("hero-media"),
    matchPill: document.querySelector(".match-pill"),
    topCharRarity: $("top-char-rarity"),
    topCharName: $("top-char-name"),
    topCharScore: $("top-char-score"),
    topCharTitle: $("top-char-title"),
    topCharMeta: $("top-char-meta"),
    topCharQuote: $("top-char-quote"),
    topCharTags: $("top-char-tags"),
    loveChemistryBadge: $("love-chemistry-badge"),
    loveAnalysis: $("love-analysis"),
    loveDateScene: $("love-date-scene"),
    loveTip: $("love-tip"),
    dimensionCompare: $("dimension-compare"),
    runnerUps: $("runner-ups"),
    oppositeCard: $("opposite-card"),
    fullRanking: $("full-ranking"),
    copyToast: $("copy-toast")
  };

  function showScreen(target) {
    [el.screenIntro, el.screenQuiz, el.screenResult].forEach((sec) => {
      sec.classList.toggle("active", sec === target);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 生成候选本地立绘路径：优先 webp 与英文编号名，附带版本参数避免移动端旧缓存
  function getCandidateImagePaths(char) {
    const bases = [char.imageBase, char.num, char.name];
    const paths = [];
    for (const base of bases) {
      for (const ext of IMAGE_EXTS) {
        paths.push(`images/${base}.${ext}?v=${ASSET_VERSION}`);
      }
    }
    return paths;
  }

  function loadSingleImage(src, timeoutMs = 12000) {
    return new Promise((resolve) => {
      const img = new Image();
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        img.onload = null;
        img.onerror = null;
        resolve(false);
      }, timeoutMs);

      img.onload = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(true);
      };
      img.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(false);
      };
      img.src = src;
    });
  }

  function resolvePortrait(char, forceRetry = false) {
    if (!forceRetry && portraitCache.has(char.id)) {
      return Promise.resolve(portraitCache.get(char.id));
    }
    if (!forceRetry && inFlightPortraits.has(char.id)) {
      return inFlightPortraits.get(char.id);
    }

    const candidates = getCandidateImagePaths(char);
    const task = (async () => {
      // 首选路径若因弱网首次超时/抖动，先补试一次再回退其他后缀，避免直接连发 404
      const primary = candidates[0];
      if (await loadSingleImage(primary, 12000)) {
        portraitCache.set(char.id, primary);
        return primary;
      }
      if (await loadSingleImage(primary, 12000)) {
        portraitCache.set(char.id, primary);
        return primary;
      }

      for (let i = 1; i < candidates.length; i++) {
        const src = candidates[i];
        if (await loadSingleImage(src, 8000)) {
          portraitCache.set(char.id, src);
          return src;
        }
      }
      return null;
    })().finally(() => {
      inFlightPortraits.delete(char.id);
    });

    inFlightPortraits.set(char.id, task);
    return task;
  }

  function preloadTopCandidates() {
    if (state.currentIndex < 17) return;
    const partialVec = computeUserVector(state.answers);
    const topChars = rankCharacters(partialVec).slice(0, 6);
    // 错峰后台预加载领先候选角色，不阻塞当前答题交互
    topChars.forEach((item, idx) => {
      if (portraitCache.has(item.char.id) || inFlightPortraits.has(item.char.id)) return;
      setTimeout(() => {
        resolvePortrait(item.char);
      }, idx * 180);
    });
  }

  function renderHeroFallback(container, char, failed) {
    const hintHtml = failed
      ? `<button type="button" class="fallback-retry-btn">加载较慢，点击重试立绘</button>`
      : `<div class="fallback-hint">星原立绘加载中…</div>`;

    container.innerHTML = `
      <div class="portrait-fallback" style="background: ${char.gradient}">
        <div class="fallback-top">
          <span>${char.rarity} · ${char.element}</span>
          <span>#${char.num}</span>
        </div>
        <div class="fallback-center">
          <div class="fallback-initial">${char.name.slice(0, 1)}</div>
          <div class="fallback-name">${char.name}</div>
        </div>
        ${hintHtml}
      </div>
    `;

    if (failed) {
      const retryBtn = container.querySelector(".fallback-retry-btn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          renderPortraitInto(container, char, "hero", true);
        });
      }
    }
  }

  function renderPortraitInto(container, char, mode, forceRetry = false) {
    if (mode === "hero") {
      renderHeroFallback(container, char, false);
    } else {
      container.innerHTML = `
        <div class="runner-avatar-fallback" style="background: ${char.gradient}">
          ${char.name.slice(0, 1)}
        </div>
      `;
    }

    const token = `${char.id}-${Date.now()}-${Math.random()}`;
    container.dataset.portraitToken = token;

    const promise = resolvePortrait(char, forceRetry);
    if (mode === "hero") {
      lastHeroPromise = promise;
    }

    promise.then((src) => {
      if (container.dataset.portraitToken !== token) return;
      if (!src) {
        if (mode === "hero") {
          renderHeroFallback(container, char, true);
        }
        return;
      }
      container.style.background = `linear-gradient(160deg, rgba(255, 255, 255, 0.72), rgba(255, 255, 255, 0.28)), ${char.gradient}`;
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${char.name} 立绘`;
      img.loading = "eager";
      container.innerHTML = "";
      container.appendChild(img);
    });

    return promise;
  }

  function renderQuestion() {
    const q = QLIST[state.currentIndex];
    const numStr = String(state.currentIndex + 1).padStart(2, "0");
    const totalStr = String(QLIST.length).padStart(2, "0");

    el.quizTag.textContent = q.tag;
    el.quizCounter.textContent = `${numStr} / ${totalStr}`;

    const pct = ((state.currentIndex + 1) / QLIST.length) * 100;
    el.progressFill.style.width = `${pct}%`;
    if (el.progressTrack) {
      el.progressTrack.setAttribute("aria-valuenow", String(state.currentIndex + 1));
    }

    el.questionStage.classList.remove("switching");
    void el.questionStage.offsetWidth;
    el.questionStage.classList.add("switching");

    el.questionText.textContent = `${state.currentIndex + 1}. ${q.text}`;
    el.optionsList.innerHTML = "";

    const selectedIdx = state.answers[state.currentIndex];

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (selectedIdx === idx ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", selectedIdx === idx ? "true" : "false");
      btn.innerHTML = `
        <span class="option-key">${OPTION_KEYS[idx]}</span>
        <span>${opt.label}</span>
      `;
      btn.addEventListener("click", () => selectOption(idx));
      el.optionsList.appendChild(btn);
    });

    el.btnPrev.disabled = state.currentIndex === 0;
  }

  function selectOption(optIdx) {
    if (state.isAdvancing) return;
    state.isAdvancing = true;
    state.answers[state.currentIndex] = optIdx;

    const buttons = el.optionsList.querySelectorAll(".option-btn");
    buttons.forEach((b, idx) => {
      const active = idx === optIdx;
      b.classList.toggle("selected", active);
      b.setAttribute("aria-checked", active ? "true" : "false");
    });

    setTimeout(() => {
      state.isAdvancing = false;
      if (state.currentIndex < QLIST.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
        preloadTopCandidates();
      } else {
        finishQuiz();
      }
    }, 180);
  }

  function finishQuiz() {
    state.userVector = computeUserVector(state.answers);
    state.ranked = rankCharacters(state.userVector);
    state.viewingIndex = 0;

    renderHeroAndDetails(0);
    renderRunnerUpsAndOpposite();
    renderFullRanking();
    el.copyToast.textContent = "";
    showScreen(el.screenResult);
  }

  function toTrackPercent(val) {
    // 将 [-100, +100] 映射到轨道内 [6%, 94%] 防止圆点贴边被截断
    const ratio = (val + 100) / 200;
    return (6 + ratio * 88).toFixed(1) + "%";
  }

  function renderHeroAndDetails(rankIdx) {
    state.viewingIndex = rankIdx;
    const item = state.ranked[rankIdx];
    const char = item.char;

    renderPortraitInto(el.heroMedia, char, "hero");

    if (rankIdx === 0) {
      el.matchPill.textContent = "命定恋爱搭档 · TOP 1";
    } else if (rankIdx === state.ranked.length - 1) {
      el.matchPill.textContent = `最反差搭档预览 · 第 ${rankIdx + 1} 名`;
    } else {
      el.matchPill.textContent = `心动搭档预览 · TOP ${rankIdx + 1}`;
    }

    el.topCharRarity.textContent = char.rarity;
    el.topCharName.textContent = char.name;
    el.topCharScore.textContent = `${item.percent}%`;
    el.topCharTitle.textContent = char.title;
    el.topCharQuote.textContent = char.quote;

    el.topCharMeta.innerHTML = [
      char.element,
      char.role,
      char.race,
      char.faction
    ]
      .map((m) => `<span class="meta-chip">${m}</span>`)
      .join("");

    el.topCharTags.innerHTML = char.tags
      .map((t) => `<span class="tag-pill"># ${t}</span>`)
      .join("");

    el.loveChemistryBadge.textContent = getChemistryLabel(item.percent, rankIdx);
    el.loveAnalysis.textContent = char.analysis;
    el.loveDateScene.textContent = char.dateScene;
    el.loveTip.textContent = char.tip;

    // 渲染 6 维对比条（蓝点=用户，金线=角色）
    el.dimensionCompare.innerHTML = DIMS.map((dim, i) => {
      const userPos = toTrackPercent(state.userVector[i]);
      const charPos = toTrackPercent(char.vector[i]);
      return `
        <div class="dim-axis-row">
          <div class="dim-axis-labels">
            <span class="dim-pole">${dim.leftLabel}</span>
            <span class="dim-center-name">${dim.name}</span>
            <span class="dim-pole">${dim.rightLabel}</span>
          </div>
          <div class="dim-axis-track">
            <span class="dim-mid-tick" aria-hidden="true"></span>
            <span class="dim-char-marker" style="left: ${charPos}" title="${char.name}的特质"></span>
            <span class="dim-user-dot" style="left: ${userPos}" title="你的恋爱偏好"></span>
          </div>
        </div>
      `;
    }).join("");

    // 同步高亮 TOP 2~4 卡片的选中态
    document.querySelectorAll(".runner-card").forEach((card) => {
      const idx = Number(card.dataset.rankIndex);
      card.classList.toggle("is-viewing", idx === rankIdx);
    });
  }

  function renderRunnerUpsAndOpposite() {
    el.runnerUps.innerHTML = "";

    const secondaryContainers = [];

    // TOP 2 ~ 4 备选卡片（点击切换预览，再次点击可切回 TOP 1）
    state.ranked.slice(1, 4).forEach((item, i) => {
      const rankIdx = i + 1;
      const char = item.char;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "runner-card";
      btn.dataset.rankIndex = String(rankIdx);

      btn.innerHTML = `
        <div class="runner-avatar">
          <div class="runner-avatar-fallback" style="background: ${char.gradient}">
            ${char.name.slice(0, 1)}
          </div>
        </div>
        <div>
          <div class="runner-rank">TOP ${rankIdx + 1}</div>
          <div class="runner-name">${char.name}</div>
          <div class="runner-pct">${item.percent}%</div>
          <div class="runner-sub">${char.tags[0]}</div>
        </div>
      `;

      const avatarBox = btn.querySelector(".runner-avatar");
      secondaryContainers.push({ box: avatarBox, char });

      btn.addEventListener("click", () => {
        const nextIdx = state.viewingIndex === rankIdx ? 0 : rankIdx;
        renderHeroAndDetails(nextIdx);
        el.screenResult.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      el.runnerUps.appendChild(btn);
    });

    // 最反差搭档（第 23 名）
    const lastIdx = state.ranked.length - 1;
    const opp = state.ranked[lastIdx];
    el.oppositeCard.innerHTML = `
      <div class="opposite-avatar">
        <div class="runner-avatar-fallback" style="background: ${opp.char.gradient}">
          ${opp.char.name.slice(0, 1)}
        </div>
      </div>
      <div class="opposite-text">
        <strong>最反差搭档：${opp.char.name}（契合度 ${opp.percent}%）</strong><br />
        她属于「${opp.char.tags[0]} · ${opp.char.tags[1]}」路线，与你的心动频率截然相反——如果强行组队，反而可能会上演最好磕的欢喜冤家剧本！
      </div>
    `;
    const oppAvatar = el.oppositeCard.querySelector(".opposite-avatar");
    secondaryContainers.push({ box: oppAvatar, char: opp.char });

    // 主图优先加载完成后（或最多等待 1.5s），再加载下方 4 张头像，避免弱网抢占带宽
    Promise.race([
      lastHeroPromise,
      new Promise((resolve) => setTimeout(resolve, 1500))
    ]).then(() => {
      secondaryContainers.forEach(({ box, char }) => {
        renderPortraitInto(box, char, "avatar");
      });
    });
    el.oppositeCard.style.cursor = "pointer";
    el.oppositeCard.title = "点击查看她的相性解读";
    el.oppositeCard.onclick = () => {
      const nextIdx = state.viewingIndex === lastIdx ? 0 : lastIdx;
      renderHeroAndDetails(nextIdx);
      el.screenResult.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  }

  function renderFullRanking() {
    el.fullRanking.innerHTML = "";
    state.ranked.forEach((item, idx) => {
      const char = item.char;
      const row = document.createElement("button");
      row.type = "button";
      row.className = "rank-row" + (idx < 3 ? " is-top3" : "");
      row.innerHTML = `
        <span class="rank-num">${idx + 1}</span>
        <div class="rank-main">
          <div class="rank-title-line">
            <span>${char.name}</span>
            <span class="rank-mini-meta">${char.rarity} · ${char.race} · ${char.tags[0]}</span>
          </div>
          <div class="rank-bar-wrap">
            <div class="rank-bar-fill" style="width: ${item.percent}%"></div>
          </div>
        </div>
        <span class="rank-pct">${item.percent}%</span>
      `;
      row.addEventListener("click", () => {
        renderHeroAndDetails(idx);
        el.screenResult.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      el.fullRanking.appendChild(row);
    });
  }

  function buildShareReport() {
    const top1 = state.ranked[0];
    const top2 = state.ranked[1];
    const top3 = state.ranked[2];
    const opp = state.ranked[state.ranked.length - 1];

    const dimSummary = DIMS.map((d, i) => {
      const v = state.userVector[i];
      const lean = v < -15 ? d.leftLabel : v > 15 ? d.rightLabel : "均衡派";
      return `${d.name}:${lean}`;
    }).join(" | ");

    return [
      "✦《蓝色星原：旅谣》恋爱搭档契合度战报 ✦",
      `💘 我的命定恋爱搭档：${top1.char.name}（${top1.char.rarity} · 契合度 ${top1.percent}%）`,
      `✨ 称号：${top1.char.title}`,
      `🌟 心动备选：TOP2 ${top2.char.name}(${top2.percent}%) / TOP3 ${top3.char.name}(${top3.percent}%)`,
      `⚡ 最反差搭档：${opp.char.name}(${opp.percent}%)`,
      `🧭 六维偏好：${dimSummary}`,
      "你也来测测普罗米利亚旅途中谁最适合和你谈恋爱吧！（制作者：柒载元年）"
    ].join("\n");
  }

  function copyReport() {
    const text = buildShareReport();
    const showSuccess = () => {
      el.copyToast.textContent = "战报已复制到剪贴板，快发给朋友一起测测吧！";
      setTimeout(() => {
        el.copyToast.textContent = "";
      }, 3200);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(showSuccess)
        .catch(() => fallbackCopy(text, showSuccess));
    } else {
      fallbackCopy(text, showSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {
      el.copyToast.textContent = "复制失败，请手动截屏分享结果～";
    }
    document.body.removeChild(area);
  }

  function startQuiz() {
    state.currentIndex = 0;
    state.answers = new Array(QLIST.length).fill(null);
    state.isAdvancing = false;
    renderQuestion();
    showScreen(el.screenQuiz);
  }

  // 事件绑定
  el.btnStart.addEventListener("click", startQuiz);
  el.btnRestart.addEventListener("click", startQuiz);
  el.btnCopy.addEventListener("click", copyReport);

  el.btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0 && !state.isAdvancing) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!el.screenQuiz.classList.contains("active")) return;
    if (e.key >= "1" && e.key <= "4") {
      selectOption(Number(e.key) - 1);
    } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
      if (state.currentIndex > 0 && !state.isAdvancing) {
        state.currentIndex -= 1;
        renderQuestion();
      }
    }
  });
})();
