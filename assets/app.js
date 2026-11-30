/* ============================================================
   TechFix Pro — Application Controller
   Natural-language diagnostic matcher, OS step switcher,
   3D keycap rendering, numbered micro-actions, & Symptom Wizard.
   ============================================================ */
(function () {
  "use strict";

  const KB = Array.isArray(window.TECHFIX_KB) ? window.TECHFIX_KB : [];
  const WIZARD = window.WIZARD_TREE || {};
  const PROGRESS_KEY = "techfix_pro_progress_v2";
  const MIN_MATCH_SCORE = 20;
  const GENERIC_SEARCH_WORDS = new Set([
    "computer", "laptop", "pc", "problem", "issue", "help", "fix",
    "not", "working", "work", "works", "won", "will"
  ]);

  let savedProgress = {};
  try {
    savedProgress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
  } catch (e) { savedProgress = {}; }

  const state = {
    os: "windows",
    category: "ALL",
    search: "",
    activeIssueId: KB[0] ? KB[0].id : "ISS-001",
    theme: "light"
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function scrollToGuide() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("#activeGuideCard").scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(savedProgress)); } catch (e) { /* ignore */ }
  }

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  // Converts **bold**, *italic*, `code`, and keyboard combinations into visual <kbd> keycaps
  function formatRichText(text) {
    let html = esc(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`(.+?)`/g, "<code>$1</code>");

    // Highlight common key combos as 3D <kbd> keycaps
    const keyCombos = [
      "Win \\+ Ctrl \\+ Shift \\+ B",
      "Ctrl \\+ Shift \\+ Esc",
      "Cmd \\+ Option \\+ Esc",
      "Cmd \\+ Shift \\+ G",
      "Cmd \\+ Space",
      "Win \\+ R",
      "Win \\+ I",
      "Win \\+ X",
      "Win \\+ E",
      "Win \\+ P",
      "Win \\+ Ctrl \\+ V",
      "Ctrl \\+ A",
      "Shift \\+ Delete",
      "Alt \\+ F2",
      "Windows Key",
      "Start Key",
      "Shift Key",
      "Spacebar",
      "Enter"
    ];
    const regex = new RegExp("\\b(" + keyCombos.join("|") + ")\\b", "g");
    html = html.replace(regex, (m) => `<kbd>${m}</kbd>`);
    return html;
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 2600);
  }

  /* -------------------- NATURAL LANGUAGE QUESTION MATCHER -------------------- */
  function scoreIssueMatch(issue, rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return 1;
    const tokens = q.split(/[^a-z0-9%_]+/)
      .filter((token) => token.length > 2 && !GENERIC_SEARCH_WORDS.has(token));
    if (!tokens.length) return 0;

    let score = 0;

    if (issue.title.toLowerCase().includes(q)) score += 30;
    if (issue.category.toLowerCase().includes(q)) score += 15;
    if (issue.summary.toLowerCase().includes(q)) score += 10;

    issue.keywords.forEach((kw) => {
      if (q.includes(kw.toLowerCase())) score += 25;
      else {
        const kwWords = kw.toLowerCase().split(/\s+/);
        kwWords.forEach((w) => {
          if (w.length > 2 && !GENERIC_SEARCH_WORDS.has(w) && q.includes(w)) score += 5;
        });
      }
    });

    const hay = `${issue.title} ${issue.summary} ${issue.keywords.join(" ")} ${issue.causes.join(" ")}`.toLowerCase();
    tokens.forEach((tok) => {
      if (hay.includes(tok)) score += 6;
    });

    return score;
  }

  function findBestMatch(query, candidates) {
    const issues = candidates || KB;
    let best = issues[0];
    let bestScore = -1;
    issues.forEach((item) => {
      const s = scoreIssueMatch(item, query);
      if (s > bestScore) {
        bestScore = s;
        best = item;
      }
    });
    return { issue: best, score: bestScore };
  }

  function getCategoryIssues() {
    return state.category === "ALL"
      ? KB
      : KB.filter((item) => item.category === state.category);
  }

  /* -------------------- SIDEBAR CATEGORIES -------------------- */
  function renderCategories() {
    const counts = { ALL: KB.length };
    KB.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    const categories = ["ALL", ...Object.keys(counts).filter((k) => k !== "ALL")];
    const host = $("#categoryList");
    host.innerHTML = categories.map((cat) => `
      <button type="button" class="cat-btn ${state.category === cat ? "active" : ""}" data-cat="${esc(cat)}">
        <span>${cat === "ALL" ? "🌐 All Computer Problems" : esc(cat)}</span>
        <span class="cat-count">${counts[cat]}</span>
      </button>
    `).join("");

    host.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        state.search = "";
        $("#heroSearchInput").value = "";
        const firstIssue = KB.find((item) => state.category === "ALL" || item.category === state.category);
        if (firstIssue) state.activeIssueId = firstIssue.id;
        renderCategories();
        renderActiveGuide();
        renderGuidesGrid();
      });
    });
  }

  /* -------------------- ACTIVE STEP-BY-STEP GUIDE VIEWER -------------------- */
  function renderActiveGuide() {
    const issue = KB.find((i) => i.id === state.activeIssueId) || KB[0];
    if (!issue) return;

    $$("#quickChips .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.issue === issue.id);
    });

    const osSteps = (issue.steps && issue.steps[state.os]) || issue.steps.windows || [];
    const doneMap = savedProgress[issue.id + "_" + state.os] || {};
    const completedCount = osSteps.filter((_, idx) => Boolean(doneMap[idx])).length;
    const pct = osSteps.length ? Math.round((completedCount / osSteps.length) * 100) : 0;

    const osLabel = state.os === "windows" ? "Windows 10 / 11"
      : state.os === "mac" ? "Apple macOS" : "Linux";

    const host = $("#activeGuideCard");
    host.innerHTML = `
      <div class="guide-header">
        <div>
          <div class="guide-badges">
            <span class="badge badge-cat">${issue.icon} ${esc(issue.category)}</span>
            <span class="badge badge-${esc(issue.severity)}">Severity: ${esc(issue.severity)}</span>
            <span class="badge badge-time">⏱️ Est. Fix Time: ${esc(issue.estTime)}</span>
            <span class="badge badge-cat">OS: ${osLabel}</span>
          </div>
          <h2 class="guide-title">${esc(issue.title)}</h2>
          <p class="guide-summary">${esc(issue.summary)}</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-ghost btn-sm" id="resetStepsBtn">↺ Reset Solution Progress</button>
          <button type="button" class="btn btn-outline btn-sm" id="printGuideBtn">🖨️ Print / Save PDF</button>
        </div>
      </div>

      ${issue.firstAid && state.os === "windows" ? `
        <div class="first-aid-box">
          <div class="first-aid-icon">🚨</div>
          <div class="first-aid-content">
            <strong>60-Second Emergency First Aid (Try This First)</strong>
            <p>${formatRichText(issue.firstAid)}</p>
          </div>
        </div>
      ` : ""}

      ${state.os === "windows" ? `
        <div class="shortcut-banner">
          <span>⚡ <strong>Direct Keyboard / Tool Shortcut:</strong></span>
          <code>${esc(issue.quickShortcut)}</code>
        </div>
      ` : ""}

      <div class="progress-wrap">
        <span style="font-size:0.88rem;font-weight:800;">📋 Alternative Solutions (${osLabel}) — Choose a solution that fits; try another if needed. Follow its actions in order:</span>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <span class="progress-label">✓ ${completedCount} of ${osSteps.length} Solutions Tried (${pct}%)</span>
      </div>

      <div class="steps-list">
        ${osSteps.map((step, idx) => {
          const isDone = Boolean(doneMap[idx]);
          const subList = Array.isArray(step.substeps) ? step.substeps : (step.detail ? [step.detail] : []);
          return `
            <div class="step-card ${isDone ? "done" : ""}" data-step-idx="${idx}">
              <div class="step-top">
                <div class="step-title-group">
                  <button type="button" class="step-num-btn" title="Click to mark Solution ${idx + 1} as tried">
                    ${isDone ? "✓ Solution " + (idx + 1) + " Tried" : "Solution " + (idx + 1)}
                  </button>
                  <h3 class="step-heading">${esc(step.title)}</h3>
                </div>
                <div class="step-meta-pills">
                  ${step.level ? `<span class="meta-pill">🎯 ${esc(step.level)}</span>` : ""}
                  ${step.time ? `<span class="meta-pill">⏱️ ${esc(step.time)}</span>` : ""}
                </div>
              </div>

              ${step.actionPath ? `
                <div class="action-path-bar">
                  <span class="action-path-label">📍 Where to Click / Press:</span>
                  <span class="action-path-val">${esc(step.actionPath)}</span>
                </div>
              ` : ""}

              <ol class="substeps-ol">
                ${subList.map((sub, sIdx) => `
                  <li>
                    <span class="substep-idx">${sIdx + 1}</span>
                    <div>${formatRichText(sub)}</div>
                  </li>
                `).join("")}
              </ol>

              ${step.command ? `
                <div class="step-cmd-box">
                  <div>
                    <span style="font-size:0.72rem;color:#94a3b8;display:block;font-weight:700;text-transform:uppercase;">Run / Command Prompt Command:</span>
                    <code>${esc(step.command)}</code>
                  </div>
                  <button type="button" class="btn btn-primary btn-sm" data-copy-cmd="${esc(step.command)}">📋 Copy Command</button>
                </div>
              ` : ""}

              ${step.expectedResult ? `
                <div class="expected-box">
                  <strong>✅ Expected Result:</strong>
                  <span>${formatRichText(step.expectedResult)}</span>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>

      <div class="guide-subgrid">
        ${state.os === "windows" && issue.commands && issue.commands.length ? `
          <div class="sub-box">
            <h4>💻 All Quick-Copy Diagnostic &amp; Repair Commands</h4>
            ${issue.commands.map((c) => `
              <div class="cmd-row">
                <div>
                  <span class="cmd-label">${esc(c.label)}</span>
                  <code>${esc(c.cmd)}</code>
                </div>
                <button type="button" class="btn btn-outline btn-sm" data-copy-cmd="${esc(c.cmd)}">Copy</button>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${state.os === "windows" ? `
          <div class="sub-box">
            <h4>🔍 Why This Happens &amp; How to Prevent It</h4>
            <ul class="causes-list">
              ${(issue.causes || []).map((cause) => `<li>${esc(cause)}</li>`).join("")}
            </ul>
            ${issue.whenToSeekHelp ? `
              <div style="margin-top:12px;padding:10px 12px;background:rgba(244,63,94,0.1);border:1px solid rgba(244,63,94,0.3);border-radius:9px;font-size:0.83rem;">
                <strong style="color:#fb7185;">⚠️ When Hardware Service Is Needed:</strong> ${esc(issue.whenToSeekHelp)}
              </div>
            ` : ""}
            <div style="margin-top:10px;padding:10px 12px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:9px;font-size:0.83rem;">
              <strong style="color:var(--emerald-bright);">🛡️ Long-Term Prevention:</strong> ${esc(issue.prevention)}
            </div>
          </div>
        ` : ""}
      </div>
    `;

    // Toggle checklist items
    host.querySelectorAll(".step-card").forEach((card) => {
      const btn = card.querySelector(".step-num-btn");
      btn.addEventListener("click", () => {
        const idx = Number(card.dataset.stepIdx);
        const key = issue.id + "_" + state.os;
        if (!savedProgress[key]) savedProgress[key] = {};
        savedProgress[key][idx] = !savedProgress[key][idx];
        saveProgress();
        renderActiveGuide();
      });
    });

    // Copy commands
    host.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const cmd = btn.dataset.copyCmd;
        try {
          if (!navigator.clipboard || !navigator.clipboard.writeText) {
            throw new Error("Clipboard access is unavailable");
          }
          await navigator.clipboard.writeText(cmd);
          toast(`Copied to clipboard: ${cmd}`);
        } catch (error) {
          console.error("Could not copy command to clipboard", error);
          toast("Copy failed. Select the command and copy it manually.");
        }
      });
    });

    $("#resetStepsBtn").addEventListener("click", () => {
      delete savedProgress[issue.id + "_" + state.os];
      saveProgress();
      renderActiveGuide();
      toast("Solution progress reset");
    });

    $("#printGuideBtn").addEventListener("click", () => window.print());
  }

  /* -------------------- ALL GUIDES CATALOG GRID -------------------- */
  function renderGuidesGrid() {
    const q = state.search.trim();
    let list = KB.filter((item) => {
      if (state.category !== "ALL" && item.category !== state.category) return false;
      if (q) {
        return scoreIssueMatch(item, q) >= MIN_MATCH_SCORE;
      }
      return true;
    });

    if (q) {
      list.sort((a, b) => scoreIssueMatch(b, q) - scoreIssueMatch(a, q));
    }

    $("#catalogTitle").textContent = q
      ? `Search Results for "${q}" (${list.length})`
      : state.category === "ALL"
        ? `All Computer Troubleshooting Guides (${list.length})`
        : `${state.category} Guides (${list.length})`;
    $("#catalogSub").textContent = q
      ? list.length
      ? "Best matching guides appear first. Select a guide to view possible solutions."
        : "Try another symptom or browse by category to find the right guide."
      : "Select any issue card to compare possible solutions for that problem";
    $("#activeGuideCard").hidden = Boolean(q && !list.length);

    const grid = $("#guidesGrid");
    if (!list.length) {
      grid.innerHTML = `<p class="empty-state">${q
        ? `No closely matching guides found for “${esc(q)}”.`
        : "No troubleshooting guides are available."}</p>`;
      return;
    }

    grid.innerHTML = list.map((item) => `
      <article class="guide-tile ${item.id === state.activeIssueId ? "selected" : ""}" data-select-issue="${esc(item.id)}">
        <div class="guide-tile-main">
          <div class="guide-tile-heading">
            <span class="guide-tile-icon" aria-hidden="true">${esc(item.icon)}</span>
            <div class="guide-tile-copy">
              <div class="guide-tile-badges">
                <span class="badge badge-cat">${esc(item.category)}</span>
                <span class="badge badge-${esc(item.severity)}">${esc(item.severity)}</span>
              </div>
              <h3>${esc(item.title)}</h3>
            </div>
          </div>
          <p class="guide-tile-summary">${esc(item.summary)}</p>
        </div>
        <div class="guide-tile-footer">
          <span class="guide-tile-steps">📋 ${(item.steps[state.os] || item.steps.windows).length} possible solutions</span>
          <span class="guide-tile-link">View guide <span aria-hidden="true">→</span></span>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-select-issue]").forEach((tile) => {
      tile.addEventListener("click", () => {
        selectIssue(tile.dataset.selectIssue, true);
      });
    });
  }

  function selectIssue(issueId, scrollToTop, resetFilters) {
    if (resetFilters) {
      state.category = "ALL";
      state.search = "";
      $("#heroSearchInput").value = "";
      renderCategories();
    }
    state.activeIssueId = issueId;
    renderActiveGuide();
    renderGuidesGrid();
    if (scrollToTop) {
      scrollToGuide();
    }
  }

  /* -------------------- AI TECHNICAL ASSISTANT CHAT -------------------- */
  function appendChatMessage(sender, html) {
    const feed = $("#chatFeed");
    const div = document.createElement("div");
    div.className = "chat-msg " + sender;
    div.innerHTML = html;
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
  }

  function handleAssistantQuestion(questionText) {
    appendChatMessage("user", `<strong>You:</strong> ${esc(questionText)}`);

    const match = findBestMatch(questionText);
    if (match.score < MIN_MATCH_SCORE) {
      appendChatMessage(
        "bot",
        "<strong>TechFix AI:</strong> I couldn't match that to a troubleshooting guide. Try describing the symptom, such as “Wi-Fi not working,” “computer is slow,” or “no sound.”"
      );
      return;
    }

    const issue = match.issue;
    state.category = "ALL";
    state.search = "";
    $("#heroSearchInput").value = "";
    state.activeIssueId = issue.id;
    renderCategories();
    renderActiveGuide();
    renderGuidesGrid();

    const steps = (issue.steps && issue.steps[state.os]) || issue.steps.windows || [];
    const topStepsHtml = steps.slice(0, 3).map((s, i) =>
      `<div style="margin-top:6px;"><strong>Solution ${i + 1}: ${esc(s.title)}</strong><br/><span style="color:var(--accent);font-family:Consolas,monospace;font-size:0.78rem;">📍 ${esc(s.actionPath || "")}</span></div>`
    ).join("");

    appendChatMessage(
      "bot",
      `<strong>TechFix AI:</strong> I loaded possible solutions for <strong>${issue.icon} ${esc(issue.title)}</strong> on the right. Choose the one that best matches your situation; if it doesn't work, try another. Follow the actions within a solution in order.<br/>` +
      (issue.firstAid && state.os === "windows" ? `<div style="margin-top:6px;padding:6px 8px;background:rgba(245,158,11,0.15);border-radius:6px;color:var(--amber-bright);">🚨 <strong>First Aid:</strong> ${formatRichText(issue.firstAid)}</div>` : "") +
      topStepsHtml
    );
  }

  /* -------------------- SYMPTOM WIZARD -------------------- */
  function renderWizardNode(nodeKey) {
    const node = WIZARD[nodeKey] || WIZARD.start;
    if (!node) return;
    $("#wizardQuestion").textContent = node.question;
    const optsHost = $("#wizardOptions");
    optsHost.innerHTML = node.options.map((opt, i) => `
      <button type="button" class="wiz-opt" data-idx="${i}">${esc(opt.label)}</button>
    `).join("");

    optsHost.querySelectorAll(".wiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const opt = node.options[Number(btn.dataset.idx)];
        if (opt.targetIssue) {
          $("#wizardModal").hidden = true;
          selectIssue(opt.targetIssue, true, true);
          toast("Loaded possible solutions from Symptom Wizard");
        } else if (opt.nextNode) {
          renderWizardNode(opt.nextNode);
        }
      });
    });
  }

  /* -------------------- EVENT WIRING -------------------- */
  function initEvents() {
    $$(".os-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.os = btn.dataset.os;
        $$(".os-btn").forEach((b) => b.classList.toggle("active", b === btn));
        $(".shortcut-card").hidden = state.os !== "windows";
        renderActiveGuide();
        renderGuidesGrid();
        toast(`Switched instructions to ${btn.textContent.trim()}`);
      });
    });

    $("#heroSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("#heroSearchInput").value.trim();
      state.search = q;
      let foundMatch = !q;
      if (q) {
        const best = findBestMatch(q, getCategoryIssues());
        if (best.score >= MIN_MATCH_SCORE) {
          state.activeIssueId = best.issue.id;
          renderActiveGuide();
          foundMatch = true;
        } else {
          toast("No matching guide found. Try describing a different symptom.");
        }
      }
      renderGuidesGrid();
      if (foundMatch) {
        scrollToGuide();
      }
    });

    $("#heroSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      if (state.search.trim().length >= 3) {
        const best = findBestMatch(state.search, getCategoryIssues());
        if (best.score >= MIN_MATCH_SCORE) {
          state.activeIssueId = best.issue.id;
          renderActiveGuide();
        }
      }
      renderGuidesGrid();
    });

    $$("#quickChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        selectIssue(chip.dataset.issue, true, true);
      });
    });

    $("#chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("#chatInput").value.trim();
      if (!q) return;
      $("#chatInput").value = "";
      handleAssistantQuestion(q);
    });

    $("#clearChatBtn").addEventListener("click", () => {
      $("#chatFeed").innerHTML = `
        <div class="chat-msg bot">
          <strong>TechFix AI:</strong> Chat cleared. Ask me any computer troubleshooting question!
        </div>
      `;
    });

    $("#openWizardBtn").addEventListener("click", () => {
      renderWizardNode("start");
      $("#wizardModal").hidden = false;
    });
    $("#closeWizardBtn").addEventListener("click", () => { $("#wizardModal").hidden = true; });
    $("#closeWizardFootBtn").addEventListener("click", () => { $("#wizardModal").hidden = true; });
    $("#restartWizardBtn").addEventListener("click", () => renderWizardNode("start"));

    $("#themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = state.theme;
    });
  }

  function boot() {
    renderCategories();
    renderActiveGuide();
    renderGuidesGrid();
    initEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
