// script.js: reads input, runs commands, prints output.
// The writing itself lives in content.js (CONTENT, SECTIONS, BOOT).

(() => {
  "use strict";

  const PROMPT = "breno@semester:~$";
  const BUILTINS = ["help", "ls", "clear", "print"];

  // Things people coming from real terminals might type.
  const ALIASES = {
    "?": "help", man: "help", cd: "help", "~": "help", "..": "help",
    cls: "clear", dir: "ls", "ls -a": "ls", "ls -l": "ls", "ls -la": "ls",
  };

  const $ = (id) => document.getElementById(id);
  const terminal = $("terminal");
  const output = $("output");
  const inputLine = $("input-line");
  const input = $("input");
  const beforeEl = $("before");
  const cursorEl = $("cursor");
  const afterEl = $("after");
  const titleEl = $("title");
  const quick = $("quick");

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = matchMedia("(pointer: coarse)").matches;
  const scrollBehavior = reduceMotion ? "auto" : "smooth";
  let busy = true; // true while the boot screen is printing

  // The hidden readme.md stays locked (not in ls, "command not found" if typed)
  // until the reader has opened every section in SECTIONS.
  const seen = new Set();
  const readmeUnlocked = () => seen.size === SECTIONS.length;
  const knownCommands = () => [...BUILTINS, ...SECTIONS, ...(readmeUnlocked() ? ["readme"] : [])];

  // ---------- helpers ----------

  const escapeHTML = (s) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const cmdLink = (name, label = name, extraClass = "") =>
    `<button type="button" class="cmd${extraClass}" data-cmd="${name}">${label}</button>`;

  // Turns [[name]] in content.js into a clickable command.
  const render = (html) => html.replace(/\[\[([a-z_.]+)\]\]/g, (_, name) => cmdLink(name));

  const hasContent = (cmd) => Object.prototype.hasOwnProperty.call(CONTENT, cmd);

  // "  HELP " -> "help", "cat readme.md" -> "readme", "./growth" -> "growth"
  function normalize(raw) {
    let c = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (ALIASES[c]) return ALIASES[c];
    c = c.replace(/^(cat|cd|open|less|more|head|vim|nano)\s+/, "");
    c = c.replace(/^(\.\/|~\/)/, "").replace(/\/+$/, "").replace(/\.(md|txt)$/, "");
    return ALIASES[c] || c;
  }

  // Edit distance that counts a swapped pair of letters ("hlep") as one mistake.
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[a.length][b.length];
  }

  // Closest real command for a typo, or null if nothing is close.
  function suggest(cmd) {
    const known = knownCommands();
    const flat = cmd.replace(/[\s-]+/g, "_"); // "dear data" -> "dear_data"
    if (known.includes(flat)) return flat;
    if (flat.length >= 3) {
      const prefix = known.find((name) => name.startsWith(flat)); // "artist" -> "artist_book"
      if (prefix) return prefix;
    }
    let best = null;
    let bestDist = Infinity;
    for (const name of known) {
      const d = distance(flat, name);
      if (d < bestDist) { best = name; bestDist = d; }
    }
    return bestDist <= (best.length <= 4 ? 1 : 2) ? best : null;
  }

  function setPath(path) {
    titleEl.textContent = `breno@semester: ${path}`;
  }

  // ---------- built-in output ----------

  function lsHTML() {
    const files = SECTIONS.map((s) => cmdLink(s)).join(" ");
    const readme = readmeUnlocked() ? ` ${cmdLink("readme", "readme.md", " file")}` : "";
    return `<p class="ls">${files}${readme}</p>`;
  }

  function notFoundHTML(typed, cmd) {
    const guess = suggest(cmd);
    return (
      `<p><span class="err">command not found: ${escapeHTML(typed)}</span><br>` +
      `<span class="dim">${guess ? `Did you mean ${cmdLink(guess)}? ` : ""}` +
      `Type ${cmdLink("help")} to see all commands.</span></p>`
    );
  }

  // ---------- running a command ----------

  function run(raw) {
    const typed = raw.trim();
    const cmd = normalize(raw);

    if (cmd === "clear") {
      output.innerHTML = "";
      setPath("~");
      window.scrollTo({ top: 0 });
      return;
    }

    const block = document.createElement("div");
    block.className = "block";
    block.innerHTML =
      `<div class="echo"><span class="prompt">${PROMPT}</span> ` +
      `<span class="typed-cmd">${escapeHTML(typed)}</span></div>`;
    output.appendChild(block);

    if (!cmd) { // Enter on an empty line: just a fresh prompt
      block.classList.add("empty");
      scrollToBottom();
      return;
    }

    let html;
    let path = "~";
    if (cmd === "ls") {
      html = lsHTML();
    } else if (cmd === "print") {
      window.open("print.html", "_blank", "noopener");
      html = `<p class="dim">Opened the printable version in a new tab. Blocked? Go to <a href="print.html">print.html</a>.</p>`;
    } else if (hasContent(cmd) && (cmd !== "readme" || readmeUnlocked())) {
      html = render(CONTENT[cmd]);
      if (cmd !== "help") path = cmd === "readme" ? "~/readme.md" : `~/${cmd}`;
    } else {
      html = notFoundHTML(typed, cmd);
    }

    // The section that completes the set unlocks readme.md and prints the ls hint, once.
    const wasUnlocked = readmeUnlocked();
    if (SECTIONS.includes(cmd)) seen.add(cmd);
    if (!wasUnlocked && readmeUnlocked()) {
      html += `<p class="hint">${render(ALL_READ_HINT)}</p>`;
    }

    const out = document.createElement("div");
    out.className = "out";
    out.innerHTML = html;
    placeholdMissingPhotos(out);
    block.appendChild(out);
    setPath(path);
    reveal(block);
  }

  function scrollToBottom() {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: scrollBehavior });
  }

  // Short output: scroll down so the new prompt is visible.
  // Long output (or anything with images): scroll so the section starts at the top,
  // so the reader begins reading at the title instead of the last line.
  function reveal(block) {
    requestAnimationFrame(() => {
      const room = window.innerHeight - inputLine.offsetHeight - 48;
      const tall = block.querySelector("img") || block.offsetHeight > room;
      if (tall) block.scrollIntoView({ block: "start", behavior: scrollBehavior });
      else scrollToBottom();
    });
  }

  // ---------- the input line ----------

  // Draws the typed text with a block cursor at the caret position.
  function syncInput() {
    const v = input.value;
    const pos = input.selectionStart ?? v.length;
    beforeEl.textContent = v.slice(0, pos);
    cursorEl.textContent = v[pos] || " ";
    afterEl.textContent = v.slice(pos + 1);
  }

  // Keep the cursor solid while typing, like a real terminal.
  function restartBlink() {
    cursorEl.style.animation = "none";
    void cursorEl.offsetWidth;
    cursorEl.style.animation = "";
  }

  input.addEventListener("input", () => { syncInput(); restartBlink(); });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      if (busy) return;
      const value = input.value;
      input.value = "";
      syncInput();
      run(value);
    } else {
      requestAnimationFrame(syncInput); // arrow keys, Home/End move the caret
    }
  });

  document.addEventListener("selectionchange", () => {
    if (document.activeElement === input) syncInput();
  });

  input.addEventListener("focus", () => { inputLine.classList.add("focused"); syncInput(); });
  input.addEventListener("blur", () => inputLine.classList.remove("focused"));

  // ---------- clicks ----------

  // Keep focus in the input when a command is clicked with a mouse.
  document.addEventListener("mousedown", (e) => {
    if (e.target.closest("[data-cmd]")) e.preventDefault();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd]");
    if (btn) {
      if (!busy) {
        run(btn.dataset.cmd);
        if (!isTouch) input.focus({ preventScroll: true });
      }
      return;
    }
    if (e.target.closest("a, input")) return;
    // Clicking anywhere in the terminal returns the cursor to the input line,
    // unless the reader is selecting text to copy. (On phones, only tapping the
    // input line itself opens the keyboard, so reading taps don't.)
    if (!isTouch && terminal.contains(e.target) && !String(window.getSelection())) {
      input.focus({ preventScroll: true });
    }
  });

  // ---------- mobile command buttons ----------

  quick.innerHTML = ["help", ...SECTIONS, "clear"]
    .map((name) => `<button type="button" class="qbtn" data-cmd="${name}">${name}</button>`)
    .join("");

  // ---------- boot ----------

  let skipBoot = reduceMotion;
  let wake = null;
  const pause = (ms) =>
    skipBoot ? Promise.resolve() : new Promise((resolve) => { wake = resolve; setTimeout(resolve, ms); });
  const skip = () => {
    if (!busy) return;
    skipBoot = true;
    if (wake) wake();
  };
  window.addEventListener("keydown", skip);
  window.addEventListener("pointerdown", skip);

  async function boot() {
    const block = document.createElement("div");
    block.className = "block boot";
    // Lay out every line invisibly first so the window starts at its final size.
    const lines = BOOT.map((line) => {
      const div = document.createElement("div");
      div.className = "pending";
      div.innerHTML = line ? render(line) : "&nbsp;";
      block.appendChild(div);
      return div;
    });
    output.appendChild(block);
    for (const [i, div] of lines.entries()) {
      div.classList.remove("pending");
      if (BOOT[i]) await pause(400);
    }
    busy = false;
    inputLine.classList.remove("hidden");
    syncInput();
    if (!isTouch) input.focus({ preventScroll: true });
  }

  boot();
})();
