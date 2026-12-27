/* JavaForge — Online Java Compiler Playground & Coding Arena Controller */
(function () {
  "use strict";

  const STARTER_TEMPLATE = `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Write your Java solution here
    }
}
`;

  const PLAYGROUND_TEMPLATES = {
    hello: {
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from JavaForge!");
        System.out.println("Java Version: " + System.getProperty("java.version"));
    }
}
`,
      stdin: ""
    },
    scanner: {
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.hasNextLine() ? sc.nextLine() : "Developer";
        int n = sc.hasNextInt() ? sc.nextInt() : 5;
        System.out.println("Welcome, " + name + "!");
        for (int i = 1; i <= n; i++) {
            System.out.println(i + "^2 = " + (i * i));
        }
    }
}
`,
      stdin: "Venkat\n5"
    },
    matrix: {
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        int sum = 0;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                mat[i][j] = sc.nextInt();
                sum += mat[i][j];
            }
        }
        System.out.println("Sum of " + r + "x" + c + " matrix = " + sum);
    }
}
`,
      stdin: "2 3\n1 2 3\n4 5 6"
    },
    collections: {
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> langs = new ArrayList<>(List.of("Java", "Python", "C++", "Rust"));
        Collections.sort(langs);
        System.out.println("Sorted: " + langs);

        Map<Character, Integer> freq = new LinkedHashMap<>();
        for (char ch : "javaforge".toCharArray()) {
            freq.put(ch, freq.getOrDefault(ch, 0) + 1);
        }
        System.out.println("Frequencies: " + freq);
    }
}
`,
      stdin: ""
    },
    oop: {
      code: `class Student {
    String name;
    int score;
    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }
    String grade() {
        return score >= 90 ? "A+" : score >= 75 ? "A" : "B";
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Aarav", 94);
        System.out.println(s.name + " -> Grade " + s.grade());
    }
}
`,
      stdin: ""
    },
    recursion: {
      code: `import java.util.*;

public class Main {
    static long fact(int n) {
        return n <= 1 ? 1 : n * fact(n - 1);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 6;
        System.out.println(n + "! = " + fact(n));
    }
}
`,
      stdin: "6"
    }
  };

  const BUILTIN_PROBLEMS = Array.isArray(window.PROBLEMS) ? window.PROBLEMS : [];

  const STORAGE_KEYS = {
    solved: "jj_solved_v2",
    attempted: "jj_attempted_v2",
    submissions: "jj_submissions_v2",
    customProblems: "jj_custom_problems_v2",
    extraTests: "jj_extra_tc_v2",
    notes: "jj_notes_v2",
    settings: "jj_settings_v2",
    theme: "jj_theme_v2",
    fontSize: "jj_font_size_v2",
    layout: "jj_layout_v2",
    pgFiles: "jf_pg_files_v1",
    pgActive: "jf_pg_active_v1",
    pgLayout: "jf_pg_layout_v1",
    appMode: "jf_app_mode_v1",
    autoClose: "jf_autoclose_v1",
    codePrefix: "jj_code_v2_",
    legacySolved: "he40_solved",
    legacyExtra: "he40_extra_tc",
    legacyCodePrefix: "he40_code_"
  };

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  const isLocalHost =
    location.hostname === "localhost" || location.hostname === "127.0.0.1";

  let solved = safeParse(STORAGE_KEYS.solved, null);
  if (!solved) solved = safeParse(STORAGE_KEYS.legacySolved, {});
  let attempted = safeParse(STORAGE_KEYS.attempted, {});
  let submissions = safeParse(STORAGE_KEYS.submissions, {});
  let customProblems = safeParse(STORAGE_KEYS.customProblems, []);
  let extraTests = safeParse(STORAGE_KEYS.extraTests, null);
  if (!extraTests) extraTests = safeParse(STORAGE_KEYS.legacyExtra, {});
  let notesMap = safeParse(STORAGE_KEYS.notes, {});

  let settings = safeParse(STORAGE_KEYS.settings, {
    engine: isLocalHost ? "local" : "codapi",
    ocKey: "",
    localUrl: isLocalHost ? location.origin : "http://localhost:8765",
    autoFallback: true
  });

  let currentTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  let autoCloseEnabled = localStorage.getItem(STORAGE_KEYS.autoClose) !== "false";
  let editorFontSize = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize) || "13.5", 10);
  if (!Number.isFinite(editorFontSize)) editorFontSize = 13.5;

  let current = null;
  let cmEditor = null;
  let pgEditor = null;
  let isRunning = false;
  let pgIsRunning = false;
  let errLineHandles = [];
  let pgErrLineHandles = [];
  let wandboxCompiler = "openjdk-jdk-22+36";
  let lastRunData = null;
  let lastPgOutputText = "";
  let selectedCaseIdx = 0;
  let revealHiddenResults = false;
  let revealHiddenInDesc = false;

  let appMode = location.hash === "#compiler"
    ? "compiler"
    : location.hash === "#arena"
    ? "arena"
    : localStorage.getItem(STORAGE_KEYS.appMode) || "arena";

  let pgFiles = safeParse(STORAGE_KEYS.pgFiles, null);
  if (!Array.isArray(pgFiles) || !pgFiles.length) {
    pgFiles = [
      {
        id: "pg_1",
        name: "Main.java",
        code: PLAYGROUND_TEMPLATES.hello.code,
        stdin: ""
      }
    ];
  }
  let pgActiveId = localStorage.getItem(STORAGE_KEYS.pgActive) || pgFiles[0].id;
  if (!pgFiles.some((f) => f.id === pgActiveId)) pgActiveId = pgFiles[0].id;

  // Problem Studio state
  let studioEditOriginalId = null;
  let studioSamples = [];
  let studioHidden = [];

  function allProblems() {
    const map = new Map();
    for (const p of BUILTIN_PROBLEMS) {
      map.set(p.id, { ...p, isCustom: false });
    }
    for (const p of customProblems) {
      map.set(p.id, { ...p, isCustom: true });
    }
    return Array.from(map.values());
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.solved, JSON.stringify(solved));
    localStorage.setItem(STORAGE_KEYS.attempted, JSON.stringify(attempted));
    localStorage.setItem(STORAGE_KEYS.submissions, JSON.stringify(submissions));
    localStorage.setItem(STORAGE_KEYS.customProblems, JSON.stringify(customProblems));
    localStorage.setItem(STORAGE_KEYS.extraTests, JSON.stringify(extraTests));
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notesMap));
  }

  // ---------- Encoding & Utilities ----------
  function toB64(str) {
    const bytes = new TextEncoder().encode(str || "");
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function fromB64(b64) {
    if (!b64) return "";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\n/g, "<br>");
  }

  function normalizeOut(s) {
    const lines = String(s ?? "")
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((l) => l.replace(/\s+$/, ""));
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines.join("\n");
  }

  function detectEntryClass(code) {
    const cleaned = String(code || "")
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(/\/\/[^\r\n]*/g, " ")
      .replace(/"(?:\\.|[^"\\])*"/g, '""');
    const pub = cleaned.match(/\bpublic\s+(?:final\s+)?class\s+([A-Za-z_][A-Za-z0-9_]*)/);
    if (pub) return pub[1];
    const anyCls = cleaned.match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)/);
    return anyCls ? anyCls[1] : "Main";
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ---------- Theme & Editor ----------
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    document.getElementById("btnTheme").textContent = theme === "dark" ? "☀" : "🌙";
    if (cmEditor) {
      cmEditor.setOption("theme", theme === "dark" ? "dracula" : "eclipse");
    }
    if (pgEditor) {
      pgEditor.setOption("theme", theme === "dark" ? "dracula" : "eclipse");
    }
  }

  window.toggleTheme = function () {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  };

  function applyFontSize() {
    localStorage.setItem(STORAGE_KEYS.fontSize, String(editorFontSize));
    if (cmEditor) {
      cmEditor.getWrapperElement().style.fontSize = editorFontSize + "px";
      cmEditor.refresh();
    } else {
      document.getElementById("fallbackCode").style.fontSize = editorFontSize + "px";
    }
    if (pgEditor) {
      pgEditor.getWrapperElement().style.fontSize = editorFontSize + "px";
      pgEditor.refresh();
    } else {
      document.getElementById("pgFallbackCode").style.fontSize = editorFontSize + "px";
    }
  }

  window.changeFontSize = function (delta) {
    editorFontSize = Math.max(11, Math.min(22, editorFontSize + delta));
    applyFontSize();
  };

  const BRACKET_PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };

  function updateAutoCloseButtons() {
    ["btnAutoCloseArena", "btnAutoClosePg"].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.classList.toggle("active-toggle", autoCloseEnabled);
      btn.title = autoCloseEnabled
        ? "Auto-Close Brackets & Quotes: ON (click to turn off)"
        : "Auto-Close Brackets & Quotes: OFF (click to turn on)";
    });
  }

  window.toggleAutoClose = function () {
    autoCloseEnabled = !autoCloseEnabled;
    localStorage.setItem(STORAGE_KEYS.autoClose, String(autoCloseEnabled));
    updateAutoCloseButtons();
    showToast(`Auto-close brackets: ${autoCloseEnabled ? "ON" : "OFF"}`);
  };

  function attachSmartBrackets(cm) {
    cm.on("beforeChange", (inst, change) => {
      if (!autoCloseEnabled || change.origin !== "+input" || change.text.length !== 1) return;
      const ch = change.text[0];
      const closeCh = BRACKET_PAIRS[ch];
      if (!closeCh) return;

      // Surround selected text cleanly
      if (change.from.line !== change.to.line || change.from.ch !== change.to.ch) {
        const selected = inst.getRange(change.from, change.to);
        if (selected.length > 0 && !selected.includes("\n")) {
          change.update(change.from, change.to, [ch + selected + closeCh], "+autoclose-wrap");
        }
        return;
      }

      const nextChar = inst.getRange(change.to, { line: change.to.line, ch: change.to.ch + 1 });
      const prevChar = change.from.ch > 0
        ? inst.getRange({ line: change.from.line, ch: change.from.ch - 1 }, change.from)
        : "";

      if ((ch === '"' || ch === "'") && (/[A-Za-z0-9_\\]/.test(prevChar) || nextChar === ch)) {
        return;
      }
      if (nextChar === "" || /^[\s)\]},;]$/.test(nextChar)) {
        change.update(change.from, change.to, [ch + closeCh], "+autoclose");
      }
    });

    cm.on("change", (inst, change) => {
      if (change.origin === "+autoclose" && change.text.length === 1 && change.text[0].length === 2) {
        inst.setCursor({ line: change.from.line, ch: change.from.ch + 1 });
      }
    });

    cm.on("keydown", (inst, e) => {
      if (!autoCloseEnabled || e.ctrlKey || e.metaKey || e.altKey) return;
      const ch = e.key;
      if (ch !== ")" && ch !== "]" && ch !== "}" && ch !== '"' && ch !== "'") return;
      if (inst.somethingSelected()) return;
      const cur = inst.getCursor();
      const nextChar = inst.getRange(cur, { line: cur.line, ch: cur.ch + 1 });
      if (nextChar === ch) {
        e.preventDefault();
        inst.setCursor({ line: cur.line, ch: cur.ch + 1 });
      }
    });
  }

  function smartEnterHandler(cm) {
    if (cm.somethingSelected()) return CodeMirror.Pass;
    const cur = cm.getCursor();
    const line = cm.getLine(cur.line);
    if (cur.ch > 0 && cur.ch < line.length && line[cur.ch - 1] === "{" && line[cur.ch] === "}") {
      const baseIndent = (line.match(/^\s*/) || [""])[0];
      const innerIndent = baseIndent + "    ";
      cm.operation(() => {
        cm.replaceRange("\n" + innerIndent + "\n" + baseIndent, cur, cur, "+smartenter");
        cm.setCursor({ line: cur.line + 1, ch: innerIndent.length });
      });
      return;
    }
    return CodeMirror.Pass;
  }

  function smartBackspaceHandler(cm) {
    if (!autoCloseEnabled || cm.somethingSelected()) return CodeMirror.Pass;
    const cur = cm.getCursor();
    const line = cm.getLine(cur.line);
    if (cur.ch > 0 && cur.ch < line.length && BRACKET_PAIRS[line[cur.ch - 1]] === line[cur.ch]) {
      cm.replaceRange("", { line: cur.line, ch: cur.ch - 1 }, { line: cur.line, ch: cur.ch + 1 }, "+delete");
      return;
    }
    return CodeMirror.Pass;
  }

  function initEditor() {
    const ta = document.getElementById("fallbackCode");
    if (typeof CodeMirror !== "undefined") {
      cmEditor = CodeMirror.fromTextArea(ta, {
        mode: "text/x-java",
        theme: currentTheme === "dark" ? "dracula" : "eclipse",
        lineNumbers: true,
        matchBrackets: true,
        electricChars: false,
        spellcheck: false,
        autocorrect: false,
        autocapitalize: false,
        styleActiveLine: true,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        extraKeys: {
          "Enter": smartEnterHandler,
          "Backspace": smartBackspaceHandler,
          "Ctrl-Enter": () => runAction("custom"),
          "Cmd-Enter": () => runAction("custom"),
          "Ctrl-Shift-Enter": () => runAction("sample"),
          "Cmd-Shift-Enter": () => runAction("sample"),
          "Ctrl-Alt-Enter": () => runAction("submit"),
          "Cmd-Alt-Enter": () => runAction("submit")
        }
      });
      attachSmartBrackets(cmEditor);
      cmEditor.on("change", () => {
        clearErrorMarkers();
        const code = cmEditor.getValue();
        updateFileBadge(code);
        if (current) localStorage.setItem(STORAGE_KEYS.codePrefix + current.id, code);
      });
      applyFontSize();
    } else {
      ta.addEventListener("input", () => {
        updateFileBadge(ta.value);
        if (current) localStorage.setItem(STORAGE_KEYS.codePrefix + current.id, ta.value);
      });
      ta.addEventListener("keydown", function (e) {
        if (e.key === "Tab") {
          e.preventDefault();
          const s = this.selectionStart;
          const end = this.selectionEnd;
          this.value = this.value.substring(0, s) + "    " + this.value.substring(end);
          this.selectionStart = this.selectionEnd = s + 4;
        }
      });
    }
  }

  function updateFileBadge(code) {
    const cls = detectEntryClass(code);
    document.getElementById("fileBadge").textContent = cls + ".java";
  }

  function getCode() {
    return cmEditor ? cmEditor.getValue() : document.getElementById("fallbackCode").value;
  }

  function setCode(val) {
    clearErrorMarkers();
    if (cmEditor) cmEditor.setValue(val);
    else document.getElementById("fallbackCode").value = val;
    updateFileBadge(val);
  }

  function clearErrorMarkers() {
    if (!cmEditor || !errLineHandles.length) return;
    for (const h of errLineHandles) {
      cmEditor.removeLineClass(h, "background", "cm-err-line");
    }
    errLineHandles = [];
  }

  function highlightErrorLines(errors) {
    clearErrorMarkers();
    if (!cmEditor || !Array.isArray(errors)) return;
    const lineCount = cmEditor.lineCount();
    for (const err of errors) {
      const ln = parseInt(err.line, 10);
      if (ln >= 1 && ln <= lineCount) {
        const handle = cmEditor.addLineClass(ln - 1, "background", "cm-err-line");
        errLineHandles.push(handle);
      }
    }
  }

  window.jumpToLine = function (line, col) {
    if (!cmEditor) return;
    const ln = Math.max(0, (parseInt(line, 10) || 1) - 1);
    const ch = Math.max(0, (parseInt(col, 10) || 1) - 1);
    cmEditor.focus();
    cmEditor.setCursor({ line: ln, ch });
    cmEditor.scrollIntoView({ line: ln, ch }, 100);
  };

  // ---------- Resizable Splitters & Layout ----------
  function clampArenaWidths() {
    if (window.innerWidth <= 960) return;
    const sidebar = document.getElementById("sidebar");
    const probWrap = document.getElementById("problemWrap");
    const savedLayout = safeParse(STORAGE_KEYS.layout, {});
    const vw = window.innerWidth;
    const minEditorW = Math.min(460, Math.round(vw * 0.4));

    if (savedLayout.sidebarW) {
      const maxSide = Math.max(180, Math.min(340, Math.round(vw * 0.23)));
      sidebar.style.width = Math.max(180, Math.min(maxSide, savedLayout.sidebarW)) + "px";
    }
    if (savedLayout.problemW) {
      const sideW = sidebar.classList.contains("collapsed") ? 0 : sidebar.getBoundingClientRect().width;
      const maxProb = Math.max(240, vw - sideW - minEditorW - 12);
      probWrap.style.width = Math.max(240, Math.min(maxProb, savedLayout.problemW)) + "px";
    }
  }

  function initSplitters() {
    const sidebar = document.getElementById("sidebar");
    const probWrap = document.getElementById("problemWrap");
    const consolePane = document.getElementById("consolePane");
    const savedLayout = safeParse(STORAGE_KEYS.layout, {});

    clampArenaWidths();
    if (savedLayout.consoleH) {
      consolePane.style.height = Math.max(140, Math.min(window.innerHeight * 0.7, savedLayout.consoleH)) + "px";
    }

    function bindDrag(splitterId, onMove) {
      const el = document.getElementById(splitterId);
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        el.classList.add("dragging");
        const startX = e.clientX;
        const startY = e.clientY;
        const initSide = sidebar.getBoundingClientRect().width;
        const initProb = probWrap.getBoundingClientRect().width;
        const initCons = consolePane.getBoundingClientRect().height;

        function move(ev) {
          onMove(ev.clientX - startX, ev.clientY - startY, initSide, initProb, initCons);
          if (cmEditor) cmEditor.refresh();
        }
        function up() {
          el.classList.remove("dragging");
          window.removeEventListener("mousemove", move);
          window.removeEventListener("mouseup", up);
          localStorage.setItem(
            STORAGE_KEYS.layout,
            JSON.stringify({
              sidebarW: Math.round(sidebar.getBoundingClientRect().width),
              problemW: Math.round(probWrap.getBoundingClientRect().width),
              consoleH: Math.round(consolePane.getBoundingClientRect().height)
            })
          );
        }
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", up);
      });
    }

    bindDrag("splitLeft", (dx, _dy, initSide) => {
      const maxSide = Math.max(180, Math.min(360, window.innerWidth - probWrap.getBoundingClientRect().width - 360));
      sidebar.style.width = Math.max(180, Math.min(maxSide, initSide + dx)) + "px";
    });
    bindDrag("splitMid", (dx, _dy, _initSide, initProb) => {
      const sideW = sidebar.classList.contains("collapsed") ? 0 : sidebar.getBoundingClientRect().width;
      const maxW = Math.max(240, window.innerWidth - sideW - 360);
      probWrap.style.width = Math.max(240, Math.min(maxW, initProb + dx)) + "px";
    });
    bindDrag("splitConsole", (_dx, dy, _s, _p, initCons) => {
      const maxH = window.innerHeight * 0.72;
      consolePane.style.height = Math.max(140, Math.min(maxH, initCons - dy)) + "px";
    });
  }

  window.toggleSidebar = function () {
    document.getElementById("sidebar").classList.toggle("collapsed");
    if (cmEditor) setTimeout(() => cmEditor.refresh(), 50);
  };

  window.toggleMaximizeEditor = function () {
    const ws = document.getElementById("workspace");
    const max = ws.classList.toggle("editor-maximized");
    document.getElementById("btnMaxEditor").textContent = max ? "🗗" : "⛶";
    if (cmEditor) setTimeout(() => cmEditor.refresh(), 50);
  };

  // ---------- Compiler Engine Connections ----------
  async function connectEngine(verifyCloud = false) {
    const dot = document.getElementById("engineDot");
    const txt = document.getElementById("engineText");
    dot.className = "dot";

    if (settings.engine === "local") {
      txt.textContent = "Probing Local JDK...";
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2000);
        const res = await fetch(settings.localUrl.replace(/\/$/, "") + "/api/health", { signal: ctrl.signal });
        clearTimeout(timer);
        const h = await res.json();
        if (h && h.ok) {
          dot.classList.add("ok");
          txt.textContent = "Local " + (h.jdkVersion || "JDK");
          await syncLocalData();
          return true;
        }
        throw new Error("Invalid health response");
      } catch {
        dot.classList.add("err");
        txt.textContent = "Local JDK Offline";
        return false;
      }
    }

    if (settings.engine === "onlinecompiler") {
      if (settings.ocKey) {
        dot.classList.add("ok");
        txt.textContent = "OnlineCompiler Java 25";
        return true;
      }
      dot.classList.add("err");
      txt.textContent = "Set OnlineCompiler Key";
      return false;
    }

    if (settings.engine === "wandbox") {
      txt.textContent = "Connecting Wandbox...";
      try {
        const res = await fetch("https://wandbox.org/api/list.json");
        if (!res.ok) throw new Error("HTTP " + res.status);
        const list = await res.json();
        const javas = list.filter((c) => c.language === "Java" && c.name.startsWith("openjdk-jdk"));
        if (javas.length) wandboxCompiler = javas[0].name;
        dot.classList.add("ok");
        txt.textContent = "Wandbox: " + wandboxCompiler;
        return true;
      } catch {
        dot.classList.add("err");
        txt.textContent = "Wandbox Unavailable";
        return false;
      }
    }

    // Default: Codapi Cloud OpenJDK 25
    if (verifyCloud) {
      txt.textContent = "Testing Cloud OpenJDK 25...";
      try {
        const probe = await executeCodapi(
          'public class Main { public static void main(String[] a){ System.out.print("OK"); } }',
          [{ input: "", expected: "OK" }],
          2500
        );
        if (probe.compiled && probe.results[0]?.output === "OK") {
          dot.classList.add("ok");
          txt.textContent = "Cloud OpenJDK 25 (Verified)";
          return true;
        }
        throw new Error("Probe failed");
      } catch {
        dot.classList.add("err");
        txt.textContent = "Cloud Engine Unreachable";
        return false;
      }
    }

    dot.classList.add("ok");
    txt.textContent = "Cloud OpenJDK 25";
    return true;
  }

  async function syncLocalData() {
    if (settings.engine !== "local") return;
    const base = settings.localUrl.replace(/\/$/, "");
    try {
      const cp = await fetch(base + "/api/custom-problems").then((r) => r.json());
      if (Array.isArray(cp) && cp.length) {
        const byId = new Map(customProblems.map((p) => [p.id, p]));
        for (const p of cp) byId.set(p.id, p);
        customProblems = Array.from(byId.values());
        saveState();
        refreshTopicsDropdown();
        updateProgress();
        renderList();
      }
    } catch {}
  }

  async function persistCustomProblemsRemote() {
    if (settings.engine !== "local") return;
    try {
      await fetch(settings.localUrl.replace(/\/$/, "") + "/api/custom-problems", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customProblems)
      });
    } catch {}
  }

  // ---------- Java Execution Backends ----------
  function buildJudgeRunnerSource(entryHint, timeLimitMs) {
    return `import javax.tools.*;
import java.io.*;
import java.lang.reflect.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class __JudgeRunner {
    static volatile boolean expectedExit = false;
    static volatile int activeCase = -1;
    static volatile long activeStartNs = 0L;
    static volatile CappedStream activeOut = null;
    static volatile CappedStream activeErr = null;
    static PrintStream origOut = System.out;

    static class MemClass extends SimpleJavaFileObject {
        final ByteArrayOutputStream baos = new ByteArrayOutputStream();
        MemClass(String name, Kind kind) {
            super(URI.create("mem:///" + name.replace('.', '/') + kind.extension), kind);
        }
        @Override public OutputStream openOutputStream() { return baos; }
    }

    static class CappedStream extends OutputStream {
        final ByteArrayOutputStream buf = new ByteArrayOutputStream();
        final int limit;
        boolean truncated = false;
        CappedStream(int limit) { this.limit = limit; }
        @Override public void write(int b) {
            if (buf.size() < limit) buf.write(b);
            else truncated = true;
        }
        @Override public void write(byte[] b, int off, int len) {
            int rem = limit - buf.size();
            if (rem > 0) buf.write(b, off, Math.min(len, rem));
            if (len > rem) truncated = true;
        }
        String text() {
            String s = buf.toString(StandardCharsets.UTF_8);
            return truncated ? s + "\\n...[output truncated at " + (limit / 1024) + " KB]" : s;
        }
    }

    static String b64(String s) {
        return Base64.getEncoder().encodeToString((s == null ? "" : s).getBytes(StandardCharsets.UTF_8));
    }

    public static void main(String[] args) throws Exception {
        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            if (!expectedExit && activeCase >= 0 && activeOut != null) {
                long ms = (System.nanoTime() - activeStartNs) / 1_000_000L;
                String o = activeOut.text();
                String e = (activeErr != null ? activeErr.text() : "") + "\\n[Program terminated via System.exit()]";
                origOut.println("===CASE:" + activeCase + ":OK:" + ms + ":" + b64(o) + ":" + b64(e.trim()) + ":END===");
                origOut.println("===SYSEXIT===");
                origOut.flush();
            }
        }));

        String src = Files.readString(Paths.get("UserCode.java"), StandardCharsets.UTF_8);
        String entryHint = "${entryHint}";
        long timeLimitMs = ${Math.max(250, Math.min(5000, timeLimitMs || 2000))};

        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        DiagnosticCollector<JavaFileObject> diags = new DiagnosticCollector<>();
        Map<String, MemClass> compiled = new LinkedHashMap<>();

        try (StandardJavaFileManager std = compiler.getStandardFileManager(diags, null, StandardCharsets.UTF_8)) {
            JavaFileManager fm = new ForwardingJavaFileManager<JavaFileManager>(std) {
                @Override
                public JavaFileObject getJavaFileForOutput(Location loc, String className, JavaFileObject.Kind kind, FileObject sibling) {
                    MemClass mc = new MemClass(className, kind);
                    compiled.put(className, mc);
                    return mc;
                }
            };
            JavaFileObject srcObj = new SimpleJavaFileObject(URI.create("string:///" + entryHint + ".java"), JavaFileObject.Kind.SOURCE) {
                @Override public CharSequence getCharContent(boolean ignore) { return src; }
            };
            StringWriter sw = new StringWriter();
            boolean ok = compiler.getTask(sw, fm, diags, List.of("-Xlint:none"), null, List.of(srcObj)).call();
            if (!ok) {
                origOut.println("===CE_BEGIN===");
                for (Diagnostic<? extends JavaFileObject> d : diags.getDiagnostics()) {
                    if (d.getKind() == Diagnostic.Kind.ERROR) {
                        origOut.println(d.getLineNumber() + ":" + d.getColumnNumber() + ":" + d.getMessage(null).replace("\\r", "").replace("\\n", " | "));
                    }
                }
                origOut.println("===CE_END===");
                expectedExit = true;
                return;
            }
        }

        Map<String, byte[]> bytecode = new LinkedHashMap<>();
        for (var e : compiled.entrySet()) bytecode.put(e.getKey(), e.getValue().baos.toByteArray());

        List<String> lines = Files.readAllLines(Paths.get("Inputs.txt"), StandardCharsets.UTF_8);
        PrintStream origErr = System.err;
        InputStream origIn = System.in;

        for (int i = 0; i < lines.size(); i++) {
            String rawLine = lines.get(i).trim();
            if (rawLine.isEmpty()) continue;
            if (rawLine.startsWith("B64:")) rawLine = rawLine.substring(4);
            byte[] inBytes = Base64.getDecoder().decode(rawLine);

            ClassLoader cl = new ClassLoader(ClassLoader.getPlatformClassLoader()) {
                @Override
                protected Class<?> findClass(String name) throws ClassNotFoundException {
                    byte[] b = bytecode.get(name);
                    if (b == null) throw new ClassNotFoundException(name);
                    return defineClass(name, b, 0, b.length);
                }
            };

            String target = null;
            Method entryMethod = null;
            boolean needsInstance = false;
            List<String> candidates = new ArrayList<>();
            if (bytecode.containsKey(entryHint)) candidates.add(entryHint);
            for (String cn : bytecode.keySet()) if (!cn.equals(entryHint)) candidates.add(cn);

            for (String cn : candidates) {
                try {
                    Class<?> c = Class.forName(cn, false, cl);
                    try {
                        Method m = c.getDeclaredMethod("main", String[].class);
                        target = cn; entryMethod = m; break;
                    } catch (NoSuchMethodException e1) {
                        try {
                            Method m = c.getDeclaredMethod("main");
                            target = cn; entryMethod = m;
                            needsInstance = !Modifier.isStatic(m.getModifiers());
                            break;
                        } catch (NoSuchMethodException ignored) {}
                    }
                } catch (Throwable ignored) {}
            }

            if (target == null) {
                origOut.println("===CE_BEGIN===");
                origOut.println("1:1:No main(String[] args) or main() method found in your Java code.");
                origOut.println("===CE_END===");
                expectedExit = true;
                return;
            }

            final String runCls = target;
            final Method runMethod = entryMethod;
            final boolean runInst = needsInstance;
            CappedStream outBuf = new CappedStream(131072);
            CappedStream errBuf = new CappedStream(32768);
            activeCase = i;
            activeOut = outBuf;
            activeErr = errBuf;
            System.setIn(new ByteArrayInputStream(inBytes));
            System.setOut(new PrintStream(outBuf, true, StandardCharsets.UTF_8));
            System.setErr(new PrintStream(errBuf, true, StandardCharsets.UTF_8));

            final Throwable[] thrown = new Throwable[1];
            activeStartNs = System.nanoTime();
            Thread th = new Thread(() -> {
                try {
                    Class<?> cls = Class.forName(runCls, true, cl);
                    runMethod.setAccessible(true);
                    Object inst = null;
                    if (runInst) {
                        var ctor = cls.getDeclaredConstructor();
                        ctor.setAccessible(true);
                        inst = ctor.newInstance();
                    }
                    if (runMethod.getParameterCount() == 1) runMethod.invoke(inst, (Object) new String[0]);
                    else runMethod.invoke(inst);
                } catch (InvocationTargetException ite) {
                    thrown[0] = ite.getTargetException();
                } catch (Throwable t) {
                    thrown[0] = t;
                }
            });
            th.setDaemon(true);
            th.start();
            th.join(timeLimitMs);
            long ms = (System.nanoTime() - activeStartNs) / 1_000_000L;

            System.out.flush();
            System.err.flush();
            System.setOut(origOut);
            System.setErr(origErr);
            System.setIn(origIn);

            boolean tle = th.isAlive();
            if (tle) th.interrupt();
            String status = tle ? "TLE" : (thrown[0] != null ? "RE" : "OK");
            String errText = "";
            if (thrown[0] != null) {
                StringWriter sw2 = new StringWriter();
                thrown[0].printStackTrace(new PrintWriter(sw2));
                errText = sw2.toString();
            } else {
                errText = errBuf.text();
            }
            activeCase = -1;
            origOut.println("===CASE:" + i + ":" + status + ":" + ms + ":" + b64(outBuf.text()) + ":" + b64(errText) + ":END===");
            origOut.flush();
            if (tle) {
                expectedExit = true;
                System.exit(0);
            }
        }
        expectedExit = true;
    }
}`;
  }

  function cleanStackTrace(errStr) {
    if (!errStr) return "";
    return errStr
      .split("\n")
      .filter(
        (line) =>
          !line.includes("at __JudgeRunner") &&
          !line.includes("at java.base/jdk.internal.reflect") &&
          !line.includes("at java.base/java.lang.reflect.Method.invoke") &&
          !line.includes("at java.base/java.lang.Thread.run")
      )
      .join("\n")
      .trim();
  }

  function parseRunnerOutput(stdout, stderr, cases) {
    const out = stdout || "";
    const ceMatch = out.match(/===CE_BEGIN===\r?\n([\s\S]*?)===CE_END===/);
    if (ceMatch) {
      const lines = ceMatch[1]
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const errors = lines.map((l) => {
        const m = l.match(/^(-?\d+):(-?\d+):(.*)$/);
        if (m) return { line: parseInt(m[1], 10), col: parseInt(m[2], 10), message: m[3] };
        return { line: 1, col: 1, message: l };
      });
      const raw = errors.map((e) => `Line ${e.line}:${e.col} — ${e.message}`).join("\n");
      return { compiled: false, errors, compileError: raw, results: [] };
    }

    const caseRegex = /^===CASE:(\d+):(OK|RE|TLE):(\d+):([A-Za-z0-9+/=]*):([A-Za-z0-9+/=]*):END===\r?$/gm;
    const parsed = new Map();
    let m;
    while ((m = caseRegex.exec(out)) !== null) {
      const idx = parseInt(m[1], 10);
      const st = m[2];
      const ms = parseInt(m[3], 10);
      const caseOut = fromB64(m[4]);
      const caseErr = cleanStackTrace(fromB64(m[5]));
      parsed.set(idx, { st, ms, caseOut, caseErr });
    }

    if (parsed.size === 0 && stderr) {
      return {
        compiled: false,
        errors: [{ line: 1, col: 1, message: stderr }],
        compileError: stderr,
        results: []
      };
    }

    const sysExitHit = out.includes("===SYSEXIT===");
    const results = [];
    for (let i = 0; i < cases.length; i++) {
      const c = cases[i];
      const p = parsed.get(i);
      if (!p) {
        results.push({
          index: i + 1,
          isHidden: !!c.isHidden,
          status: sysExitHit ? "SKIPPED" : "TLE",
          time_ms: 0,
          input: c.input,
          output: "",
          stderr: sysExitHit
            ? "Skipped because a previous case invoked System.exit()."
            : "Execution aborted after previous case timed out.",
          expected: c.expected
        });
        continue;
      }
      const outNorm = normalizeOut(p.caseOut);
      let status = "RAN";
      if (p.st === "TLE") status = "TLE";
      else if (p.st === "RE") status = "RUNTIME_ERROR";
      else if (c.expected !== null && c.expected !== undefined) {
        status = outNorm === normalizeOut(c.expected) ? "PASSED" : "FAILED";
      }
      results.push({
        index: i + 1,
        isHidden: !!c.isHidden,
        status,
        time_ms: p.ms,
        input: c.input,
        output: outNorm,
        rawOutput: p.caseOut,
        stderr: p.caseErr,
        expected: c.expected
      });
    }

    return { compiled: true, errors: [], compileError: "", results, sysExitHit };
  }

  async function executeCodapi(code, cases, timeLimitMs) {
    const entryHint = detectEntryClass(code);
    const runnerSrc = buildJudgeRunnerSource(entryHint, timeLimitMs);
    const inputsTxt = cases.map((c) => "B64:" + toB64(c.input || "")).join("\n");

    const t0 = performance.now();
    const res = await fetch("https://api.codapi.org/v1/exec", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sandbox: "java",
        command: "run",
        files: {
          "": runnerSrc,
          "UserCode.java": code,
          "Inputs.txt": inputsTxt
        }
      })
    });
    if (!res.ok) throw new Error("Codapi HTTP " + res.status);
    const data = await res.json();
    const wallMs = Math.round(performance.now() - t0);

    const parsed = parseRunnerOutput(data.stdout, data.stderr, cases);
    // If user code triggered System.exit() mid-batch and some cases were skipped, run remaining cases in a fresh batch!
    if (parsed.compiled && parsed.sysExitHit) {
      const remainingIndices = [];
      for (let i = 0; i < parsed.results.length; i++) {
        if (parsed.results[i].status === "SKIPPED") remainingIndices.push(i);
      }
      if (remainingIndices.length > 0 && remainingIndices.length < cases.length) {
        const subCases = remainingIndices.map((idx) => cases[idx]);
        const subRes = await executeCodapi(code, subCases, timeLimitMs);
        if (subRes.compiled) {
          remainingIndices.forEach((origIdx, k) => {
            parsed.results[origIdx] = { ...subRes.results[k], index: origIdx + 1 };
          });
        }
      }
    }

    return { ...parsed, engineUsed: "Cloud OpenJDK 25 (Codapi)", wallMs };
  }

  function parseJavacErrors(errText) {
    const lines = String(errText || "").split(/\r?\n/);
    const errors = [];
    for (const l of lines) {
      const m = l.match(/(?:\w+\.java):(\d+):\s*(?:error:\s*)?(.*)$/);
      if (m) errors.push({ line: parseInt(m[1], 10), col: 1, message: m[2] });
    }
    return errors;
  }

  async function executeWandbox(code, cases) {
    const cls = detectEntryClass(code);
    const results = [];
    const t0 = performance.now();

    for (let i = 0; i < cases.length; i++) {
      if (i > 0) await new Promise((r) => setTimeout(r, 250));
      const c = cases[i];
      let payload;
      if (cls === "prog") {
        payload = { compiler: wandboxCompiler, code, stdin: c.input || "" };
      } else {
        const launcher = `class prog {\n    public static void main(String[] args) throws Exception {\n        ${cls}.main(args);\n    }\n}\n`;
        payload = {
          compiler: wandboxCompiler,
          code: launcher,
          codes: [{ file: `${cls}.java`, code }],
          stdin: c.input || ""
        };
      }
      const c0 = performance.now();
      const res = await fetch("https://wandbox.org/api/compile.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Wandbox HTTP " + res.status);
      const data = await res.json();
      const ms = Math.round(performance.now() - c0);

      if (data.compiler_error && data.compiler_error.trim()) {
        const rawErr = data.compiler_error.trim();
        return {
          compiled: false,
          errors: parseJavacErrors(rawErr),
          compileError: rawErr,
          results: [],
          engineUsed: "Wandbox " + wandboxCompiler,
          wallMs: Math.round(performance.now() - t0)
        };
      }

      const exitCode = parseInt(data.status ?? "0", 10);
      const stderr = (data.program_error || data.signal || "").trim();
      const outNorm = normalizeOut(data.program_output || "");
      let status = "RAN";
      if (data.signal || (exitCode !== 0 && !outNorm)) status = "RUNTIME_ERROR";
      else if (c.expected !== null && c.expected !== undefined) {
        status = outNorm === normalizeOut(c.expected) ? "PASSED" : "FAILED";
      }

      results.push({
        index: i + 1,
        isHidden: !!c.isHidden,
        status,
        time_ms: ms,
        input: c.input,
        output: outNorm,
        rawOutput: data.program_output || "",
        stderr,
        expected: c.expected
      });
    }

    return {
      compiled: true,
      errors: [],
      compileError: "",
      results,
      engineUsed: "Wandbox " + wandboxCompiler,
      wallMs: Math.round(performance.now() - t0)
    };
  }

  async function executeOnlineCompiler(code, cases) {
    if (!settings.ocKey) throw new Error("OnlineCompiler.io API key is not configured in Engine Settings.");
    const cls = detectEntryClass(code);
    const results = [];
    const t0 = performance.now();

    for (let i = 0; i < cases.length; i++) {
      if (i > 0) await new Promise((r) => setTimeout(r, 200));
      const c = cases[i];
      const c0 = performance.now();
      const res = await fetch("https://api.onlinecompiler.io/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: settings.ocKey },
        body: JSON.stringify({
          language: "java",
          version: "*",
          files: [{ name: `${cls}.java`, content: code }],
          stdin: c.input || ""
        })
      });
      if (!res.ok) throw new Error("OnlineCompiler HTTP " + res.status);
      const data = await res.json();
      const ms = Math.round(performance.now() - c0);

      if (data.compile && data.compile.code !== 0) {
        const rawErr = (data.compile.stderr || data.compile.output || "Compilation failed").trim();
        return {
          compiled: false,
          errors: parseJavacErrors(rawErr),
          compileError: rawErr,
          results: [],
          engineUsed: "OnlineCompiler Java 25",
          wallMs: Math.round(performance.now() - t0)
        };
      }
      const run = data.run || {};
      const outNorm = normalizeOut(run.stdout || "");
      const stderr = (run.stderr || "").trim();
      let status = "RAN";
      if (run.code !== 0) status = "RUNTIME_ERROR";
      else if (c.expected !== null && c.expected !== undefined) {
        status = outNorm === normalizeOut(c.expected) ? "PASSED" : "FAILED";
      }

      results.push({
        index: i + 1,
        isHidden: !!c.isHidden,
        status,
        time_ms: ms,
        input: c.input,
        output: outNorm,
        rawOutput: run.stdout || "",
        stderr,
        expected: c.expected
      });
    }

    return {
      compiled: true,
      errors: [],
      compileError: "",
      results,
      engineUsed: "OnlineCompiler Java 25",
      wallMs: Math.round(performance.now() - t0)
    };
  }

  async function executeLocal(code, cases, timeLimitMs) {
    const t0 = performance.now();
    const res = await fetch(settings.localUrl.replace(/\/$/, "") + "/api/compile-run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, cases, timeLimitMs: timeLimitMs || 2000 })
    });
    if (!res.ok) throw new Error("Local Server HTTP " + res.status);
    const data = await res.json();
    const wallMs = Math.round(performance.now() - t0);

    if (!data.compiled) {
      return {
        compiled: false,
        errors: data.errors || parseJavacErrors(data.compile_error),
        compileError: data.compile_error || "Compilation failed",
        results: [],
        engineUsed: "Local " + (data.jdkVersion || "JDK"),
        wallMs
      };
    }

    const results = (data.results || []).map((r, i) => {
      const c = cases[i] || {};
      const outNorm = normalizeOut(r.stdout || "");
      let status = "RAN";
      if (r.tle) status = "TLE";
      else if (r.exitCode !== 0) status = "RUNTIME_ERROR";
      else if (c.expected !== null && c.expected !== undefined) {
        status = outNorm === normalizeOut(c.expected) ? "PASSED" : "FAILED";
      }
      return {
        index: i + 1,
        isHidden: !!c.isHidden,
        status,
        time_ms: r.time_ms ?? 0,
        input: c.input,
        output: outNorm,
        rawOutput: r.stdout || "",
        stderr: (r.stderr || "").trim(),
        expected: c.expected
      };
    });

    return {
      compiled: true,
      errors: [],
      compileError: "",
      results,
      engineUsed: "Local " + (data.jdkVersion || "JDK"),
      wallMs
    };
  }

  async function compileAndRun(code, cases, timeLimitMs) {
    const logLines = [];
    const primary = settings.engine;

    async function runWith(engine) {
      logLines.push(`[${new Date().toLocaleTimeString()}] Running on ${engine} (${cases.length} case(s), TL=${timeLimitMs}ms)...`);
      if (engine === "local") return await executeLocal(code, cases, timeLimitMs);
      if (engine === "onlinecompiler") return await executeOnlineCompiler(code, cases);
      if (engine === "wandbox") return await executeWandbox(code, cases);
      return await executeCodapi(code, cases, timeLimitMs);
    }

    try {
      const res = await runWith(primary);
      logLines.push(`Completed via ${res.engineUsed} in ${res.wallMs} ms.`);
      updateCompilerLog(logLines.join("\n"));
      return res;
    } catch (primaryErr) {
      logLines.push(`Primary (${primary}) failed: ${primaryErr.message}`);
      if (settings.autoFallback) {
        const fallbacks = ["codapi", "wandbox"].filter((e) => e !== primary);
        for (const fb of fallbacks) {
          try {
            const res = await runWith(fb);
            logLines.push(`Fallback (${res.engineUsed}) succeeded in ${res.wallMs} ms.`);
            updateCompilerLog(logLines.join("\n"));
            return res;
          } catch (fbErr) {
            logLines.push(`Fallback (${fb}) failed: ${fbErr.message}`);
          }
        }
      }
      updateCompilerLog(logLines.join("\n"));
      throw primaryErr;
    }
  }

  function updateCompilerLog(text) {
    document.getElementById("compilerLogBox").textContent = text;
  }

  // ---------- Run / Test / Submit Actions ----------
  function getSampleAndCustomCases(prob) {
    const samples = (prob.test_cases || []).map((tc) => ({ ...tc, isHidden: false, label: "Sample" }));
    const extras = (extraTests[prob.id] || []).map((tc) => ({ ...tc, isHidden: false, isExtra: true, label: "Custom" }));
    return [...samples, ...extras];
  }

  function getAllJudgeCases(prob) {
    const pub = getSampleAndCustomCases(prob);
    const hid = (prob.hidden_cases || []).map((tc) => ({ ...tc, isHidden: true, label: "Hidden" }));
    return [...pub, ...hid];
  }

  window.runAction = async function (mode, overrideInput) {
    if (!current || isRunning) return;
    isRunning = true;
    setButtonsDisabled(true);
    clearErrorMarkers();

    const code = getCode();
    const timeLimit = current.time_limit_ms || 2000;
    let cases;

    if (mode === "custom") {
      const inp = overrideInput !== undefined ? overrideInput : document.getElementById("customInput").value;
      if (overrideInput !== undefined) document.getElementById("customInput").value = overrideInput;
      cases = [{ input: inp, expected: null, isHidden: false }];
    } else if (mode === "sample") {
      cases = getSampleAndCustomCases(current);
      if (!cases.length) {
        showToast("No sample test cases defined for this problem.");
        isRunning = false;
        setButtonsDisabled(false);
        return;
      }
    } else {
      cases = getAllJudgeCases(current);
    }

    switchConsoleTab("verdict");
    const rb = document.getElementById("cbodyVerdict");
    const actionLabel = mode === "custom" ? "Running Custom Input" : mode === "sample" ? "Testing Sample Cases" : "Judging All Cases (Submission)";
    rb.innerHTML = `<div class="verdict-banner info"><span>⏳ ${actionLabel} (${cases.length} case${cases.length > 1 ? "s" : ""})...</span></div>`;

    try {
      const outcome = await compileAndRun(code, cases, timeLimit);
      lastRunData = { mode, outcome };
      selectedCaseIdx = 0;

      if (!outcome.compiled) {
        highlightErrorLines(outcome.errors);
        if (mode === "submit") recordSubmission("CE", 0, cases.length, 0, outcome.engineUsed, code);
        renderCompileError(outcome);
      } else {
        if (mode === "custom") {
          const r = outcome.results[0];
          document.getElementById("customOutputPreview").value = r?.output || (r?.stderr ? "[stderr]\n" + r.stderr : "(empty output)");
          document.getElementById("customRunMeta").textContent = `${r?.status || "RAN"} • ${r?.time_ms || 0} ms`;
        } else if (mode === "submit") {
          const passed = outcome.results.filter((r) => r.status === "PASSED").length;
          const total = outcome.results.length;
          const maxMs = Math.max(0, ...outcome.results.map((r) => r.time_ms || 0));
          let verdict = "WA";
          if (passed === total && total > 0) verdict = "AC";
          else if (outcome.results.some((r) => r.status === "TLE")) verdict = "TLE";
          else if (outcome.results.some((r) => r.status === "RUNTIME_ERROR")) verdict = "RE";

          recordSubmission(verdict, passed, total, maxMs, outcome.engineUsed, code);
          if (verdict === "AC") {
            solved[current.id] = true;
            delete attempted[current.id];
          } else if (!solved[current.id]) {
            attempted[current.id] = true;
          }
          saveState();
          updateProgress();
          renderList();
        }
        renderVerdictResults();
      }
    } catch (err) {
      rb.innerHTML = `
        <div class="verdict-banner wa"><span>Execution Error</span></div>
        <div class="tc-detail-card">
          <pre class="box" style="color:var(--red);margin:0;">${esc(err.message)}</pre>
          <p class="hint" style="margin-bottom:0;">Check your internet connection or click the compiler status pill in the top bar to switch engines / run <code>node server.mjs</code> locally.</p>
        </div>
      `;
    } finally {
      isRunning = false;
      setButtonsDisabled(false);
    }
  };

  function setButtonsDisabled(disabled) {
    document.getElementById("btnRun").disabled = disabled;
    document.getElementById("btnTest").disabled = disabled;
    document.getElementById("btnSubmit").disabled = disabled;
  }

  function renderCompileError(outcome) {
    const rb = document.getElementById("cbodyVerdict");
    const items = (outcome.errors && outcome.errors.length)
      ? outcome.errors
          .map(
            (e) => `
          <div class="err-item" onclick="jumpToLine(${e.line}, ${e.col})">
            <span class="err-loc">Line ${e.line}:${e.col}</span>
            <span>${esc(e.message)}</span>
          </div>`
          )
          .join("")
      : `<pre class="box" style="color:var(--red);margin:0;">${esc(outcome.compileError)}</pre>`;

    rb.innerHTML = `
      <div class="verdict-banner wa">
        <span>✘ Compilation Error</span>
        <span style="font-size:11.5px;font-weight:600;">Click an error below to jump to that line • ${esc(outcome.engineUsed)}</span>
      </div>
      <div class="err-list">${items}</div>
    `;
  }

  function buildLineDiffHtml(actual, expected) {
    const aLines = String(actual ?? "").split("\n");
    const eLines = String(expected ?? "").split("\n");
    const maxLen = Math.max(aLines.length, eLines.length);
    const outHtml = [];
    const expHtml = [];

    for (let i = 0; i < maxLen; i++) {
      const a = aLines[i];
      const e = eLines[i];
      if (a === e) {
        outHtml.push(`<div class="diff-line ok">${esc(a === "" ? " " : a)}</div>`);
        expHtml.push(`<div class="diff-line ok">${esc(e === "" ? " " : e)}</div>`);
      } else {
        outHtml.push(
          a !== undefined
            ? `<div class="diff-line bad">${esc(a === "" ? "(blank line)" : a)}</div>`
            : `<div class="diff-line miss">(missing line)</div>`
        );
        expHtml.push(
          e !== undefined
            ? `<div class="diff-line ok">${esc(e === "" ? "(blank line)" : e)}</div>`
            : `<div class="diff-line miss">(extra line in output)</div>`
        );
      }
    }

    return { outHtml: outHtml.join(""), expHtml: expHtml.join("") };
  }

  function renderVerdictResults() {
    if (!lastRunData) return;
    const { mode, outcome } = lastRunData;
    const results = outcome.results || [];
    const rb = document.getElementById("cbodyVerdict");
    const passed = results.filter((r) => r.status === "PASSED").length;
    const total = results.length;
    const maxMs = Math.max(0, ...results.map((r) => r.time_ms || 0));

    let bannerClass = "info";
    let bannerTitle = "Custom Run Completed";
    if (mode === "custom") {
      const st = results[0]?.status;
      if (st === "TLE") { bannerClass = "tle"; bannerTitle = "⏱ Time Limit Exceeded"; }
      else if (st === "RUNTIME_ERROR") { bannerClass = "wa"; bannerTitle = "⚠ Runtime Error"; }
      else { bannerClass = "info"; bannerTitle = `▶ Custom Run Completed (${results[0]?.time_ms || 0} ms)`; }
    } else if (passed === total && total > 0) {
      bannerClass = "ac";
      bannerTitle = mode === "submit"
        ? `✔ ACCEPTED — Passed All ${total}/${total} Sample & Hidden Cases!`
        : `✔ Sample Tests Passed (${passed}/${total}) — Ready to Submit!`;
    } else {
      const hasTle = results.some((r) => r.status === "TLE");
      const hasRe = results.some((r) => r.status === "RUNTIME_ERROR");
      bannerClass = hasTle ? "tle" : "wa";
      const label = hasTle ? "TIME LIMIT EXCEEDED" : hasRe ? "RUNTIME ERROR" : "WRONG ANSWER";
      bannerTitle = `✘ ${label} — ${passed}/${total} Test Cases Passed`;
    }

    const pillsHtml = results
      .map((r, idx) => {
        const icon = r.status === "PASSED" || r.status === "RAN" ? "✓" : r.status === "TLE" ? "⏱" : "✗";
        const tag = r.isHidden ? `Hidden #${r.index}` : `Case #${r.index}`;
        return `<div class="case-pill ${r.status} ${idx === selectedCaseIdx ? "active" : ""}" onclick="selectResultCase(${idx})">${icon} ${tag} (${r.time_ms} ms)</div>`;
      })
      .join("");

    const sel = results[selectedCaseIdx] || results[0];
    let detailHtml = "";
    if (sel) {
      const isMaskedHidden = sel.isHidden && !revealHiddenResults;
      const diff = sel.expected !== null && sel.expected !== undefined ? buildLineDiffHtml(sel.output, sel.expected) : null;

      detailHtml = `
        <div class="tc-detail-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
            <strong>${sel.isHidden ? "🔒 Hidden Case" : "Case"} #${sel.index} — <span class="sub-verdict ${sel.status === "PASSED" || sel.status === "RAN" ? "AC" : sel.status === "TLE" ? "TLE" : "WA"}">${sel.status}</span></strong>
            <div class="tb-group">
              ${sel.isHidden ? `<button class="mini-btn" onclick="toggleRevealHiddenResults()">${revealHiddenResults ? "Hide Hidden Details" : "Reveal Hidden Case Details"}</button>` : ""}
              <span style="font-size:11.5px;color:var(--muted);">Runtime: ${sel.time_ms} ms</span>
            </div>
          </div>
          ${sel.stderr ? `<div class="io-label" style="color:var(--red);">Runtime Error / Stderr</div><pre class="box" style="color:var(--red);margin-bottom:8px;">${esc(sel.stderr)}</pre>` : ""}
          ${isMaskedHidden ? `
            <div class="hint" style="padding:8px 0;">Hidden test case details are masked by default like CodeChef / HackerEarth. Click <b>Reveal Hidden Case Details</b> above if you'd like to inspect the diff while practicing.</div>
          ` : `
            ${sel.input !== undefined ? `<div class="io-label">Input (stdin)</div><pre class="box" style="max-height:110px;overflow:auto;">${esc(sel.input || "(empty)")}</pre>` : ""}
            ${diff ? `
              <div class="grid2">
                <div>
                  <div class="io-label">Your Output</div>
                  <div class="diff-box">${sel.output === "" && !sel.stderr ? '<span style="color:var(--muted)">(empty)</span>' : diff.outHtml}</div>
                </div>
                <div>
                  <div class="io-label">Expected Output</div>
                  <div class="diff-box">${diff.expHtml}</div>
                </div>
              </div>
            ` : `
              <div class="io-label">Output (stdout)</div>
              <pre class="box" style="max-height:160px;overflow:auto;">${esc(sel.output || "(empty)")}</pre>
            `}
          `}
        </div>
      `;
    }

    rb.innerHTML = `
      <div class="verdict-banner ${bannerClass}">
        <span>${bannerTitle}</span>
        <span style="font-size:11.5px;font-weight:600;">Max: ${maxMs} ms • ${esc(outcome.engineUsed)}</span>
      </div>
      ${results.length > 1 ? `<div class="case-pills">${pillsHtml}</div>` : ""}
      ${detailHtml}
    `;
  }

  window.selectResultCase = function (idx) {
    selectedCaseIdx = idx;
    renderVerdictResults();
  };

  window.toggleRevealHiddenResults = function () {
    revealHiddenResults = !revealHiddenResults;
    renderVerdictResults();
  };

  // ---------- Submissions ----------
  function recordSubmission(verdict, passed, total, maxMs, engine, code) {
    if (!current) return;
    const list = submissions[current.id] || [];
    const entry = {
      id: "sub_" + Date.now(),
      timestamp: new Date().toLocaleString(),
      verdict,
      passed,
      total,
      maxMs,
      engine,
      code
    };
    list.unshift(entry);
    submissions[current.id] = list.slice(0, 25);
    saveState();
    renderSubmissionsTab();
    updateSubBadge();
  }

  function updateSubBadge() {
    if (!current) return;
    const cnt = (submissions[current.id] || []).length;
    document.getElementById("subCountBadge").textContent = String(cnt);
  }

  function renderSubmissionsTab() {
    if (!current) return;
    const list = submissions[current.id] || [];
    const el = document.getElementById("subsPane");
    if (!list.length) {
      el.innerHTML = `<div class="verdict-banner info">No submissions yet for ${esc(current.id)}. Click <b>🚀 Submit</b> to record your first submission!</div>`;
      return;
    }
    el.innerHTML = list
      .map(
        (s, idx) => `
        <div class="sub-row" onclick="openSubmissionModal(${idx})">
          <div>
            <div class="sub-verdict ${s.verdict}">${s.verdict === "AC" ? "✔ Accepted (AC)" : s.verdict === "WA" ? "✘ Wrong Answer (WA)" : s.verdict === "TLE" ? "⏱ Time Limit Exceeded" : s.verdict === "CE" ? "✘ Compilation Error" : "⚠ Runtime Error"}</div>
            <div class="sub-meta">${esc(s.timestamp)} • ${esc(s.engine)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-weight:700;font-size:12.5px;">${s.passed}/${s.total} passed</div>
            <div class="sub-meta">${s.maxMs} ms • View Code</div>
          </div>
        </div>
      `
      )
      .join("");
  }

  window.openSubmissionModal = function (idx) {
    if (!current) return;
    const s = (submissions[current.id] || [])[idx];
    if (!s) return;
    document.getElementById("subModalTitle").textContent = `${current.id} — Submission (${s.verdict})`;
    document.getElementById("subModalMeta").innerHTML = `<span class="chip">${esc(s.timestamp)}</span> <span class="chip">${s.passed}/${s.total} Passed</span> <span class="chip">${s.maxMs} ms</span>`;
    document.getElementById("subModalCode").textContent = s.code;
    document.getElementById("btnRestoreSub").onclick = () => {
      setCode(s.code);
      localStorage.setItem(STORAGE_KEYS.codePrefix + current.id, s.code);
      closeModal("modalSubBg");
      showToast("Restored submitted code into editor");
    };
    document.getElementById("modalSubBg").style.display = "grid";
  };

  // ---------- Problem List & Selection ----------
  function refreshTopicsDropdown() {
    const probs = allProblems();
    const counts = {};
    for (const p of probs) counts[p.topic] = (counts[p.topic] || 0) + 1;
    const tf = document.getElementById("topicFilter");
    const prev = tf.value || "ALL";
    tf.innerHTML = `<option value="ALL">All Topics</option>` +
      Object.keys(counts)
        .sort()
        .map((t) => `<option value="${esc(t)}">${esc(t)} (${counts[t]})</option>`)
        .join("");
    if (prev === "ALL" || counts[prev]) tf.value = prev;
  }

  function updateProgress() {
    const probs = allProblems();
    const solvedCnt = probs.filter((p) => solved[p.id]).length;
    document.getElementById("totalBadge").textContent = `${probs.length} Problems`;
    document.getElementById("solvedText").textContent = `${solvedCnt} / ${probs.length} Solved`;
    document.getElementById("barFill").style.width = probs.length ? `${(solvedCnt / probs.length) * 100}%` : "0%";

    const byDiff = { Easy: [0, 0], Medium: [0, 0], Hard: [0, 0] };
    for (const p of probs) {
      const d = byDiff[p.difficulty] ? p.difficulty : "Medium";
      byDiff[d][1]++;
      if (solved[p.id]) byDiff[d][0]++;
    }
    document.getElementById("diffStats").innerHTML = `
      <span class="stat-chip easy">E ${byDiff.Easy[0]}/${byDiff.Easy[1]}</span>
      <span class="stat-chip med">M ${byDiff.Medium[0]}/${byDiff.Medium[1]}</span>
      <span class="stat-chip hard">H ${byDiff.Hard[0]}/${byDiff.Hard[1]}</span>
    `;
  }

  function getFilteredProblems() {
    const q = document.getElementById("search").value.toLowerCase().trim();
    const tf = document.getElementById("topicFilter").value;
    const df = document.getElementById("diffFilter").value;
    const sf = document.getElementById("statusFilter").value;

    return allProblems().filter((p) => {
      if (tf !== "ALL" && p.topic !== tf) return false;
      if (df !== "ALL" && (p.difficulty || "Medium") !== df) return false;
      if (sf === "SOLVED" && !solved[p.id]) return false;
      if (sf === "ATTEMPTED" && (!attempted[p.id] || solved[p.id])) return false;
      if (sf === "UNSOLVED" && solved[p.id]) return false;
      if (sf === "CUSTOM" && !p.isCustom) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        (p.topic || "").toLowerCase().includes(q)
      );
    });
  }

  function renderList() {
    const el = document.getElementById("plist");
    el.innerHTML = "";
    const filtered = getFilteredProblems();

    if (!filtered.length) {
      el.innerHTML = `<div class="hint" style="padding:14px;text-align:center;">No problems match current filters.</div>`;
      return;
    }

    for (const p of filtered) {
      const div = document.createElement("div");
      div.className = "pitem" + (current && current.id === p.id ? " active" : "");
      const statusHtml = solved[p.id]
        ? `<span class="status-mark solved" title="Solved">✓</span>`
        : attempted[p.id]
        ? `<span class="status-mark attempted" title="Attempted">◐</span>`
        : `<span class="status-mark"></span>`;
      const diff = p.difficulty || "Medium";

      div.innerHTML = `
        <span class="pitem-left">
          <span class="diff-dot diff-${esc(diff)}" title="${esc(diff)}"></span>
          <span class="pid">${esc(p.id)}</span>
          <span class="ptitle" title="${esc(p.title)}">${esc(p.title)}</span>
        </span>
        <span class="pitem-right">
          ${p.isCustom ? `<span class="custom-badge">Custom</span>` : ""}
          ${statusHtml}
        </span>
      `;
      div.onclick = () => selectProblem(p.id);
      el.appendChild(div);
    }
  }

  window.selectProblem = function (id) {
    const found = allProblems().find((p) => p.id === id);
    if (!found) return;
    current = found;
    revealHiddenResults = false;
    revealHiddenInDesc = false;
    lastRunData = null;

    renderList();

    const saved =
      localStorage.getItem(STORAGE_KEYS.codePrefix + id) ||
      localStorage.getItem(STORAGE_KEYS.legacyCodePrefix + id);
    setCode(saved || current.starter_code || STARTER_TEMPLATE);

    // Custom Input & Preset options
    const samples = current.test_cases || [];
    document.getElementById("customInput").value = samples[0]?.input || "";
    document.getElementById("customOutputPreview").value = "";
    document.getElementById("customRunMeta").textContent = "";
    const ps = document.getElementById("presetSelect");
    ps.innerHTML =
      `<option value="">Load Sample...</option>` +
      samples.map((_, idx) => `<option value="${idx}">Sample Case ${idx + 1}</option>`).join("");

    // Notes
    document.getElementById("problemNotes").value = notesMap[id] || "";

    renderProblemPane();
    renderSubmissionsTab();
    renderCasesManager();
    updateSubBadge();
  };

  window.navigateProblem = function (dir) {
    const list = allProblems();
    if (!list.length) return;
    const idx = current ? list.findIndex((p) => p.id === current.id) : 0;
    const next = (idx + dir + list.length) % list.length;
    selectProblem(list[next].id);
  };

  window.pickRandomProblem = function () {
    const list = allProblems();
    const unsolved = list.filter((p) => !solved[p.id]);
    const pool = unsolved.length ? unsolved : list;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    selectProblem(pick.id);
    showToast(`Loaded ${pick.id}: ${pick.title}`);
  };

  window.applyInputPreset = function () {
    if (!current) return;
    const idx = document.getElementById("presetSelect").value;
    if (idx === "") return;
    const tc = (current.test_cases || [])[parseInt(idx, 10)];
    if (tc) document.getElementById("customInput").value = tc.input || "";
  };

  // ---------- Center Problem Pane ----------
  function renderProblemHtml(prob, isPreview = false) {
    const diff = prob.difficulty || "Medium";
    const tl = prob.time_limit_ms || 2000;
    const samples = prob.test_cases || [];
    const extras = isPreview ? [] : extraTests[prob.id] || [];
    const hidden = prob.hidden_cases || [];

    const sampleHtml = samples
      .map(
        (tc, i) => `
      <div class="sample-card">
        <div class="sample-head">
          <span>Sample Test Case ${i + 1}</span>
          ${isPreview ? "" : `
          <div class="sample-btns">
            <button class="mini-btn" onclick="copySampleToCustom(${i})">Use Input</button>
            <button class="mini-btn btn-run" onclick="runSampleDirect(${i})">▶ Run Sample</button>
          </div>`}
        </div>
        <div class="grid2">
          <div><div class="io-label">Input</div><pre class="box">${esc(tc.input)}</pre></div>
          <div><div class="io-label">Expected Output</div><pre class="box">${esc(tc.expected)}</pre></div>
        </div>
        ${tc.explanation ? `<div class="hint" style="margin-top:6px;"><b>Explanation:</b> ${formatInlineCode(tc.explanation)}</div>` : ""}
      </div>
    `
      )
      .join("");

    const extraHtml = extras
      .map(
        (tc, i) => `
      <div class="sample-card">
        <div class="sample-head">
          <span>Your Custom Test Case ${i + 1}</span>
          <div class="sample-btns">
            <button class="mini-btn" onclick="runExtraDirect(${i})">▶ Run</button>
            <button class="mini-btn btn-danger" onclick="deleteExtraCase(${i})">Delete</button>
          </div>
        </div>
        <div class="grid2">
          <div><div class="io-label">Input</div><pre class="box">${esc(tc.input)}</pre></div>
          <div><div class="io-label">Expected Output</div><pre class="box">${esc(tc.expected)}</pre></div>
        </div>
      </div>
    `
      )
      .join("");

    const hiddenHtml = hidden.length
      ? `
      <div class="hidden-info-bar">
        <span>🔒 <b>${hidden.length} Hidden Test Case${hidden.length > 1 ? "s" : ""}</b> evaluated automatically when you click <b>🚀 Submit</b>.</span>
        ${isPreview ? "" : `<button class="mini-btn" onclick="toggleRevealHiddenDesc()">${revealHiddenInDesc ? "Hide" : "Peek (Practice)"}</button>`}
      </div>
      ${revealHiddenInDesc && !isPreview ? hidden.map((tc, i) => `
        <div class="sample-card" style="margin-top:8px;">
          <div class="sample-head"><span>Hidden Test Case ${i + 1}</span></div>
          <div class="grid2">
            <div><div class="io-label">Input</div><pre class="box">${esc(tc.input)}</pre></div>
            <div><div class="io-label">Expected Output</div><pre class="box">${esc(tc.expected)}</pre></div>
          </div>
        </div>
      `).join("") : ""}
    `
      : "";

    return `
      <div class="prob-header">
        <h2>${esc(prob.id)}. ${esc(prob.title)}</h2>
      </div>
      <div class="meta">
        <span class="chip ${esc(diff)}">${esc(diff)}</span>
        <span class="chip topic">${esc(prob.topic)}</span>
        <span class="chip">⏱ ${(tl / 1000).toFixed(1)}s</span>
        ${prob.isCustom ? `<span class="custom-badge">Custom Problem</span>` : ""}
        ${prob.source ? `<span>${esc(prob.source)}</span>` : ""}
      </div>
      <div class="sec-title">Problem Statement</div>
      <div class="stmt">${formatInlineCode(prob.statement)}</div>
      <div class="sec-title">Input Format</div>
      <pre class="box">${esc(prob.input_format || "Standard input")}</pre>
      <div class="sec-title">Output Format</div>
      <pre class="box">${esc(prob.output_format || "Standard output")}</pre>
      ${prob.constraints ? `<div class="sec-title">Constraints</div><pre class="box">${esc(prob.constraints)}</pre>` : ""}
      <div class="sec-title">Examples</div>
      ${sampleHtml || '<div class="hint">No sample cases added.</div>'}
      ${extraHtml}
      ${hiddenHtml}
      ${prob.solution && !isPreview ? `
      <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border);">
        <button onclick="toggleSol()">Show / Hide Reference Java Solution</button>
        <div id="solBox" class="sol-box"><pre class="box">${esc(prob.solution)}</pre></div>
      </div>` : ""}
    `;
  }

  function renderProblemPane() {
    if (!current) return;
    document.getElementById("problemPane").innerHTML = renderProblemHtml(current, false);

    const act = document.getElementById("paneHeaderActions");
    if (current.isCustom) {
      act.innerHTML = `
        <button class="mini-btn" onclick="openProblemStudio('${esc(current.id)}', false)">✏ Edit</button>
        <button class="mini-btn" onclick="openProblemStudio('${esc(current.id)}', true)">⧉ Clone</button>
        <button class="mini-btn btn-danger" onclick="deleteCustomProblem('${esc(current.id)}')">🗑</button>
      `;
    } else {
      act.innerHTML = `
        <button class="mini-btn" onclick="openProblemStudio('${esc(current.id)}', true)" title="Duplicate into a customizable new problem">⧉ Customize / Clone</button>
      `;
    }
  }

  window.toggleRevealHiddenDesc = function () {
    revealHiddenInDesc = !revealHiddenInDesc;
    renderProblemPane();
  };

  window.copySampleToCustom = function (idx) {
    if (!current) return;
    const tc = (current.test_cases || [])[idx];
    if (!tc) return;
    document.getElementById("customInput").value = tc.input || "";
    switchConsoleTab("input");
  };

  window.runSampleDirect = function (idx) {
    if (!current) return;
    const tc = (current.test_cases || [])[idx];
    if (!tc) return;
    runAction("custom", tc.input || "");
  };

  window.runExtraDirect = function (idx) {
    if (!current) return;
    const tc = (extraTests[current.id] || [])[idx];
    if (!tc) return;
    runAction("custom", tc.input || "");
  };

  window.toggleSol = function () {
    const b = document.getElementById("solBox");
    if (b) b.style.display = b.style.display === "block" ? "none" : "block";
  };

  // ---------- Console Test Case Manager ----------
  function renderCasesManager() {
    if (!current) return;
    const el = document.getElementById("casesManager");
    const samples = current.test_cases || [];
    const extras = extraTests[current.id] || [];

    el.innerHTML = `
      <div class="grid2">
        <div>
          <div class="io-col-head"><span>Active Test Cases (${samples.length} Sample + ${extras.length} Custom)</span></div>
          <div style="max-height:165px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${samples.map((tc, i) => `
              <div class="tc-author-card" style="margin:0;padding:8px;">
                <div class="tc-author-head" style="margin-bottom:4px;">
                  <span>Sample #${i + 1}</span>
                  <button class="mini-btn" onclick="runSampleDirect(${i})">▶ Run</button>
                </div>
                <div class="hint" style="margin:0;font-family:var(--font-mono);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">In: ${esc((tc.input || "").replace(/\n/g, " ↵ "))}</div>
              </div>
            `).join("")}
            ${extras.map((tc, i) => `
              <div class="tc-author-card" style="margin:0;padding:8px;">
                <div class="tc-author-head" style="margin-bottom:4px;">
                  <span>Custom #${i + 1}</span>
                  <div class="tb-group">
                    <button class="mini-btn" onclick="runExtraDirect(${i})">▶ Run</button>
                    <button class="mini-btn btn-danger" onclick="deleteExtraCase(${i})">✕</button>
                  </div>
                </div>
                <div class="hint" style="margin:0;font-family:var(--font-mono);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">In: ${esc((tc.input || "").replace(/\n/g, " ↵ "))}</div>
              </div>
            `).join("")}
          </div>
        </div>
        <div>
          <div class="io-col-head"><span>+ Add Custom Test Case to ${esc(current.id)}</span></div>
          <div class="grid2" style="margin-bottom:6px;">
            <textarea id="newTcIn" class="code-input" style="height:110px;" placeholder="Custom input (stdin)..."></textarea>
            <textarea id="newTcOut" class="code-input" style="height:110px;" placeholder="Expected output (stdout)..."></textarea>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button class="btn-test" onclick="addCustomTestCase()">Save Custom Test Case</button>
          </div>
        </div>
      </div>
    `;
  }

  window.addCustomTestCase = function () {
    if (!current) return;
    const inp = document.getElementById("newTcIn").value;
    const out = document.getElementById("newTcOut").value;
    if (!inp.trim() && !out.trim()) {
      showToast("Enter input or expected output first");
      return;
    }
    extraTests[current.id] = extraTests[current.id] || [];
    extraTests[current.id].push({ input: inp, expected: out });
    saveState();
    renderProblemPane();
    renderCasesManager();
    showToast(`Added custom test case to ${current.id}`);
  };

  window.deleteExtraCase = function (idx) {
    if (!current || !extraTests[current.id]) return;
    extraTests[current.id].splice(idx, 1);
    if (!extraTests[current.id].length) delete extraTests[current.id];
    saveState();
    renderProblemPane();
    renderCasesManager();
  };

  // ---------- Editor Actions & Tabs ----------
  window.resetCode = function () {
    if (!current) return;
    const tmpl = current.starter_code || STARTER_TEMPLATE;
    if (getCode().trim() !== tmpl.trim() && !confirm("Reset editor code back to the starter template?")) return;
    setCode(tmpl);
    localStorage.setItem(STORAGE_KEYS.codePrefix + current.id, tmpl);
  };

  window.loadSolution = function () {
    if (!current) return;
    if (!current.solution) {
      showToast("No reference solution provided for this problem.");
      return;
    }
    setCode(current.solution);
    localStorage.setItem(STORAGE_KEYS.codePrefix + current.id, current.solution);
    showToast(`Loaded reference solution for ${current.id}`);
  };

  window.copyEditorCode = async function () {
    try {
      await navigator.clipboard.writeText(getCode());
      showToast("Code copied to clipboard");
    } catch {
      showToast("Could not copy automatically — select text manually");
    }
  };

  window.switchPaneTab = function (tab) {
    const map = { desc: ["ptabDesc", "problemPane"], subs: ["ptabSubs", "subsPane"], notes: ["ptabNotes", "notesPane"] };
    for (const [k, [tid, bid]] of Object.entries(map)) {
      document.getElementById(tid).classList.toggle("active", k === tab);
      document.getElementById(bid).style.display = k === tab ? "block" : "none";
    }
  };

  window.switchConsoleTab = function (tab) {
    const map = {
      verdict: ["ctabVerdict", "cbodyVerdict"],
      input: ["ctabInput", "cbodyInput"],
      cases: ["ctabCases", "cbodyCases"],
      log: ["ctabLog", "cbodyLog"]
    };
    for (const [k, [tid, bid]] of Object.entries(map)) {
      document.getElementById(tid).classList.toggle("active", k === tab);
      document.getElementById(bid).style.display = k === tab ? "block" : "none";
    }
  };

  // ---------- Problem Studio (Add / Edit / Verify / Export / Import) ----------
  function suggestNextProblemId() {
    const existing = new Set(allProblems().map((p) => p.id));
    let n = allProblems().length + 1;
    while (existing.has("P" + n)) n++;
    return "P" + n;
  }

  function populateStudioTopics(selectedTopic) {
    const topics = Array.from(new Set(allProblems().map((p) => p.topic).concat(["Matrices", "Strings", "StringBuffer", "Arrays", "Algorithms"])));
    const sel = document.getElementById("stTopicSelect");
    sel.innerHTML = topics.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("") + `<option value="__CUSTOM__">+ Custom Topic...</option>`;
    if (selectedTopic && topics.includes(selectedTopic)) {
      sel.value = selectedTopic;
      document.getElementById("stTopicCustom").disabled = true;
      document.getElementById("stTopicCustom").value = "";
    } else if (selectedTopic) {
      sel.value = "__CUSTOM__";
      document.getElementById("stTopicCustom").disabled = false;
      document.getElementById("stTopicCustom").value = selectedTopic;
    } else {
      sel.value = topics[0];
      document.getElementById("stTopicCustom").disabled = true;
      document.getElementById("stTopicCustom").value = "";
    }
  }

  window.handleStudioTopicChange = function () {
    const isCust = document.getElementById("stTopicSelect").value === "__CUSTOM__";
    const inp = document.getElementById("stTopicCustom");
    inp.disabled = !isCust;
    if (isCust) inp.focus();
  };

  window.openProblemStudio = function (problemId = null, asClone = false) {
    document.getElementById("studioError").textContent = "";
    switchStudioTab("details");

    if (problemId) {
      const p = allProblems().find((x) => x.id === problemId);
      if (!p) return;
      studioEditOriginalId = asClone ? null : p.id;
      document.getElementById("studioTitle").textContent = asClone ? `Clone "${p.title}" as New Problem` : `Edit Problem: ${p.id}`;
      document.getElementById("stId").value = asClone ? suggestNextProblemId() : p.id;
      document.getElementById("stTitle").value = asClone ? p.title + " (Copy)" : p.title;
      document.getElementById("stDifficulty").value = p.difficulty || "Medium";
      populateStudioTopics(p.topic);
      document.getElementById("stTimeLimit").value = p.time_limit_ms || 2000;
      document.getElementById("stStatement").value = p.statement || "";
      document.getElementById("stInputFormat").value = p.input_format || "";
      document.getElementById("stOutputFormat").value = p.output_format || "";
      document.getElementById("stConstraints").value = p.constraints || "";
      document.getElementById("stSource").value = p.source || "Custom Problem";
      document.getElementById("stStarter").value = p.starter_code || "";
      document.getElementById("stSolution").value = p.solution || "";
      studioSamples = (p.test_cases || []).map((tc) => ({ ...tc }));
      studioHidden = (p.hidden_cases || []).map((tc) => ({ ...tc }));
    } else {
      studioEditOriginalId = null;
      document.getElementById("studioTitle").textContent = "Create New Java Problem";
      document.getElementById("stId").value = suggestNextProblemId();
      document.getElementById("stTitle").value = "";
      document.getElementById("stDifficulty").value = "Medium";
      populateStudioTopics("Matrices");
      document.getElementById("stTimeLimit").value = 2000;
      document.getElementById("stStatement").value = "";
      document.getElementById("stInputFormat").value = "";
      document.getElementById("stOutputFormat").value = "";
      document.getElementById("stConstraints").value = "1 <= N <= 10^5";
      document.getElementById("stSource").value = "Custom Problem";
      document.getElementById("stStarter").value = "";
      document.getElementById("stSolution").value = "";
      studioSamples = [{ input: "", expected: "", explanation: "" }];
      studioHidden = [{ input: "", expected: "" }];
    }

    renderStudioCaseLists();
    document.getElementById("modalStudioBg").style.display = "grid";
  };

  function syncStudioCaseInputsFromDom() {
    studioSamples = studioSamples.map((_, i) => ({
      input: document.getElementById(`ss_in_${i}`)?.value ?? "",
      expected: document.getElementById(`ss_out_${i}`)?.value ?? "",
      explanation: document.getElementById(`ss_exp_${i}`)?.value ?? ""
    }));
    studioHidden = studioHidden.map((_, i) => ({
      input: document.getElementById(`sh_in_${i}`)?.value ?? "",
      expected: document.getElementById(`sh_out_${i}`)?.value ?? ""
    }));
  }

  function renderStudioCaseLists() {
    document.getElementById("studioSampleList").innerHTML = studioSamples
      .map(
        (tc, i) => `
      <div class="tc-author-card">
        <div class="tc-author-head">
          <span>Sample #${i + 1}</span>
          ${studioSamples.length > 1 ? `<button class="mini-btn btn-danger" onclick="removeStudioCase('sample', ${i})">Remove</button>` : ""}
        </div>
        <div class="grid2">
          <div><div class="io-label">Input</div><textarea id="ss_in_${i}" class="code-input" style="height:75px;">${esc(tc.input)}</textarea></div>
          <div><div class="io-label">Expected Output</div><textarea id="ss_out_${i}" class="code-input" style="height:75px;">${esc(tc.expected)}</textarea></div>
        </div>
        <input id="ss_exp_${i}" type="text" placeholder="Optional explanation..." value="${esc(tc.explanation || "")}" style="margin-top:6px;width:100%;padding:5px 8px;font-size:12px;background:var(--panel);border:1px solid var(--border);border-radius:5px;color:var(--text);" />
      </div>
    `
      )
      .join("");

    document.getElementById("studioHiddenList").innerHTML = studioHidden.length
      ? studioHidden
          .map(
            (tc, i) => `
        <div class="tc-author-card">
          <div class="tc-author-head">
            <span>Hidden #${i + 1}</span>
            <button class="mini-btn btn-danger" onclick="removeStudioCase('hidden', ${i})">Remove</button>
          </div>
          <div class="grid2">
            <div><div class="io-label">Input</div><textarea id="sh_in_${i}" class="code-input" style="height:75px;">${esc(tc.input)}</textarea></div>
            <div><div class="io-label">Expected Output</div><textarea id="sh_out_${i}" class="code-input" style="height:75px;">${esc(tc.expected)}</textarea></div>
          </div>
        </div>
      `
          )
          .join("")
      : `<div class="hint">No hidden cases added yet (optional).</div>`;
  }

  window.addStudioCase = function (kind) {
    syncStudioCaseInputsFromDom();
    if (kind === "sample") studioSamples.push({ input: "", expected: "", explanation: "" });
    else studioHidden.push({ input: "", expected: "" });
    renderStudioCaseLists();
  };

  window.removeStudioCase = function (kind, idx) {
    syncStudioCaseInputsFromDom();
    if (kind === "sample") studioSamples.splice(idx, 1);
    else studioHidden.splice(idx, 1);
    renderStudioCaseLists();
  };

  function collectStudioProblemDraft() {
    syncStudioCaseInputsFromDom();
    const selTopic = document.getElementById("stTopicSelect").value;
    const topic = selTopic === "__CUSTOM__" ? document.getElementById("stTopicCustom").value.trim() : selTopic;

    return {
      id: document.getElementById("stId").value.trim(),
      title: document.getElementById("stTitle").value.trim(),
      topic: topic || "General",
      difficulty: document.getElementById("stDifficulty").value,
      time_limit_ms: Math.max(250, parseInt(document.getElementById("stTimeLimit").value || "2000", 10)),
      source: document.getElementById("stSource").value.trim() || "Custom Problem",
      statement: document.getElementById("stStatement").value.trim(),
      input_format: document.getElementById("stInputFormat").value.trim(),
      output_format: document.getElementById("stOutputFormat").value.trim(),
      constraints: document.getElementById("stConstraints").value.trim(),
      starter_code: document.getElementById("stStarter").value.trim(),
      solution: document.getElementById("stSolution").value.trim(),
      test_cases: studioSamples
        .filter((tc) => tc.input.trim() || tc.expected.trim())
        .map((tc) => ({
          input: tc.input,
          expected: tc.expected,
          ...(tc.explanation?.trim() ? { explanation: tc.explanation.trim() } : {})
        })),
      hidden_cases: studioHidden
        .filter((tc) => tc.input.trim() || tc.expected.trim())
        .map((tc) => ({ input: tc.input, expected: tc.expected })),
      isCustom: true
    };
  }

  window.switchStudioTab = function (tab) {
    const map = { details: ["stabDetails", "sbodyDetails"], cases: ["stabCases", "sbodyCases"], preview: ["stabPreview", "sbodyPreview"] };
    for (const [k, [tid, bid]] of Object.entries(map)) {
      document.getElementById(tid).classList.toggle("active", k === tab);
      document.getElementById(bid).style.display = k === tab ? "block" : "none";
    }
    if (tab === "preview") {
      const draft = collectStudioProblemDraft();
      document.getElementById("studioPreviewContent").innerHTML = renderProblemHtml(draft, true);
    }
  };

  window.verifyStudioCases = async function () {
    syncStudioCaseInputsFromDom();
    const sol = document.getElementById("stSolution").value.trim();
    const errBox = document.getElementById("studioError");
    errBox.textContent = "";
    if (!sol) {
      errBox.textContent = "Paste a Reference Java Solution first to verify or auto-fill outputs.";
      return;
    }

    const allInputs = [
      ...studioSamples.map((tc, i) => ({ kind: "sample", i, input: tc.input, expected: tc.expected })),
      ...studioHidden.map((tc, i) => ({ kind: "hidden", i, input: tc.input, expected: tc.expected }))
    ].filter((x) => x.input.trim() !== "" || x.expected.trim() !== "");

    if (!allInputs.length) {
      errBox.textContent = "Add at least one test case input first.";
      return;
    }

    const btn = document.getElementById("btnStudioVerify");
    btn.disabled = true;
    btn.textContent = "⏳ Compiling & Running...";

    try {
      const tl = parseInt(document.getElementById("stTimeLimit").value || "2000", 10);
      const outcome = await compileAndRun(
        sol,
        allInputs.map((x) => ({ input: x.input, expected: null })),
        tl
      );

      if (!outcome.compiled) {
        errBox.textContent = "Solution compile error: " + outcome.compileError.split("\n")[0];
        return;
      }

      let filled = 0;
      let updated = 0;
      const runErrors = [];
      outcome.results.forEach((r, idx) => {
        const meta = allInputs[idx];
        const targetArr = meta.kind === "sample" ? studioSamples : studioHidden;
        const label = `${meta.kind === "sample" ? "Sample" : "Hidden"} #${meta.i + 1}`;
        if (r.status === "TLE") {
          runErrors.push(`${label}: Time Limit Exceeded (${r.time_ms} ms)`);
          return;
        }
        if (r.status === "RUNTIME_ERROR") {
          runErrors.push(`${label}: Runtime Error${r.stderr ? " (" + r.stderr.split("\n")[0] + ")" : ""}`);
          return;
        }
        const curExp = (targetArr[meta.i].expected || "").trim();
        if (!curExp) {
          targetArr[meta.i].expected = r.output;
          filled++;
        } else if (normalizeOut(curExp) !== normalizeOut(r.output)) {
          targetArr[meta.i].expected = r.output;
          updated++;
        }
      });

      renderStudioCaseLists();
      if (runErrors.length) {
        errBox.textContent = runErrors[0];
        showToast(`Verified ${allInputs.length} case(s): ${filled} filled, ${updated} updated, ${runErrors.length} error(s)`);
      } else {
        showToast(`Verified ${allInputs.length} case(s): ${filled} filled, ${updated} updated`);
      }
    } catch (e) {
      errBox.textContent = "Verification failed: " + e.message;
    } finally {
      btn.disabled = false;
      btn.textContent = "▶ Verify / Auto-Fill Outputs with Reference Solution";
    }
  };

  window.saveStudioProblem = function () {
    const draft = collectStudioProblemDraft();
    const errBox = document.getElementById("studioError");
    errBox.textContent = "";

    if (!draft.id) { errBox.textContent = "Problem ID is required."; switchStudioTab("details"); return; }
    if (!draft.title) { errBox.textContent = "Problem Title is required."; switchStudioTab("details"); return; }
    if (!draft.statement) { errBox.textContent = "Problem Statement is required."; switchStudioTab("details"); return; }
    if (!draft.test_cases.length) { errBox.textContent = "Add at least 1 Sample Test Case."; switchStudioTab("cases"); return; }

    const collision = allProblems().find((p) => p.id === draft.id && p.id !== studioEditOriginalId);
    if (collision) {
      errBox.textContent = `Problem ID "${draft.id}" already exists. Choose a unique ID.`;
      switchStudioTab("details");
      return;
    }

    if (studioEditOriginalId) {
      const idx = customProblems.findIndex((p) => p.id === studioEditOriginalId);
      if (idx >= 0) customProblems[idx] = draft;
      else customProblems.push(draft);
    } else {
      customProblems.push(draft);
    }

    saveState();
    persistCustomProblemsRemote();
    refreshTopicsDropdown();
    updateProgress();
    closeModal("modalStudioBg");
    selectProblem(draft.id);
    showToast(`Saved problem ${draft.id}: ${draft.title}`);
  };

  window.deleteCustomProblem = function (id) {
    if (!confirm(`Delete custom problem "${id}"? This cannot be undone.`)) return;
    customProblems = customProblems.filter((p) => p.id !== id);
    delete solved[id];
    delete attempted[id];
    delete submissions[id];
    delete extraTests[id];
    delete notesMap[id];
    localStorage.removeItem(STORAGE_KEYS.codePrefix + id);
    saveState();
    persistCustomProblemsRemote();
    refreshTopicsDropdown();
    updateProgress();
    const remaining = allProblems();
    if (remaining.length) selectProblem(remaining[0].id);
    showToast(`Deleted problem ${id}`);
  };

  // ---------- Import & Export ----------
  window.triggerImport = function () {
    document.getElementById("importFile").click();
  };

  window.handleImportFile = async function (ev) {
    const file = ev.target.files?.[0];
    ev.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      let added = 0;
      for (const item of arr) {
        if (!item || !item.id || !item.title || !Array.isArray(item.test_cases)) continue;
        const idx = customProblems.findIndex((p) => p.id === item.id);
        const clean = { ...item, isCustom: true };
        if (idx >= 0) customProblems[idx] = clean;
        else customProblems.push(clean);
        added++;
      }
      saveState();
      persistCustomProblemsRemote();
      refreshTopicsDropdown();
      updateProgress();
      renderList();
      showToast(`Imported ${added} problem(s)`);
    } catch (e) {
      showToast("Import failed: Invalid JSON file");
    }
  };

  window.openExportMenu = function () {
    document.getElementById("modalExportBg").style.display = "grid";
  };

  function downloadBlob(filename, content, mime = "application/json") {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  window.downloadProblemsJson = function (scope) {
    const data = scope === "custom" ? customProblems : allProblems();
    downloadBlob(`javajudge-problems-${scope}.json`, JSON.stringify(data, null, 2));
    closeModal("modalExportBg");
    showToast(`Downloaded ${data.length} problem(s)`);
  };

  window.downloadProblemsJs = function () {
    const all = allProblems().map(({ isCustom, ...rest }) => rest);
    const js = `// Verified dataset: ${all.length} JavaForge problems with sample & hidden test suites\nwindow.PROBLEMS = ${JSON.stringify(all, null, 2)};\n`;
    downloadBlob("problems.js", js, "application/javascript");
    closeModal("modalExportBg");
    showToast(`Downloaded problems.js (${all.length} problems)`);
  };

  // ---------- Standalone Java Compiler (Playground Mode) ----------
  function getActivePgFile() {
    return pgFiles.find((f) => f.id === pgActiveId) || pgFiles[0];
  }

  window.pgSaveFiles = function () {
    const active = getActivePgFile();
    if (active) {
      active.code = getPgCode();
      active.stdin = document.getElementById("pgStdin").value;
    }
    localStorage.setItem(STORAGE_KEYS.pgFiles, JSON.stringify(pgFiles));
    localStorage.setItem(STORAGE_KEYS.pgActive, pgActiveId);
  };

  function getPgCode() {
    return pgEditor ? pgEditor.getValue() : document.getElementById("pgFallbackCode").value;
  }

  function setPgCode(val) {
    clearPgErrorMarkers();
    if (pgEditor) pgEditor.setValue(val);
    else document.getElementById("pgFallbackCode").value = val;
    updatePgFileBadge(val);
  }

  function updatePgFileBadge(code) {
    const cls = detectEntryClass(code);
    document.getElementById("pgFileBadge").textContent = cls + ".java";
  }

  function clearPgErrorMarkers() {
    if (!pgEditor || !pgErrLineHandles.length) return;
    for (const h of pgErrLineHandles) pgEditor.removeLineClass(h, "background", "cm-err-line");
    pgErrLineHandles = [];
  }

  function highlightPgErrorLines(errors) {
    clearPgErrorMarkers();
    if (!pgEditor || !Array.isArray(errors)) return;
    const count = pgEditor.lineCount();
    for (const err of errors) {
      const ln = parseInt(err.line, 10);
      if (ln >= 1 && ln <= count) {
        pgErrLineHandles.push(pgEditor.addLineClass(ln - 1, "background", "cm-err-line"));
      }
    }
  }

  window.jumpToPgLine = function (line, col) {
    if (!pgEditor) return;
    const ln = Math.max(0, (parseInt(line, 10) || 1) - 1);
    const ch = Math.max(0, (parseInt(col, 10) || 1) - 1);
    pgEditor.focus();
    pgEditor.setCursor({ line: ln, ch });
    pgEditor.scrollIntoView({ line: ln, ch }, 100);
  };

  function renderPgTabs() {
    const container = document.getElementById("pgFileTabs");
    container.innerHTML = pgFiles
      .map(
        (f) => `
      <div class="pg-file-tab ${f.id === pgActiveId ? "active" : ""}" onclick="pgSelectFile('${esc(f.id)}')" ondblclick="pgRenameFile('${esc(f.id)}')" title="Click to switch, double-click to rename">
        <span>${esc(f.name)}</span>
        ${pgFiles.length > 1 ? `<span class="pg-tab-close" onclick="event.stopPropagation(); pgDeleteFile('${esc(f.id)}')" title="Close file">✕</span>` : ""}
      </div>
    `
      )
      .join("");
  }

  window.pgSelectFile = function (id) {
    pgSaveFiles();
    pgActiveId = id;
    localStorage.setItem(STORAGE_KEYS.pgActive, pgActiveId);
    const f = getActivePgFile();
    setPgCode(f.code || PLAYGROUND_TEMPLATES.hello.code);
    document.getElementById("pgStdin").value = f.stdin || "";
    renderPgTabs();
  };

  window.pgNewFile = function () {
    pgSaveFiles();
    let idx = pgFiles.length + 1;
    while (pgFiles.some((f) => f.name === `Program${idx}.java`)) idx++;
    const file = {
      id: "pg_" + Date.now(),
      name: `Program${idx}.java`,
      code: PLAYGROUND_TEMPLATES.hello.code,
      stdin: ""
    };
    pgFiles.push(file);
    pgActiveId = file.id;
    localStorage.setItem(STORAGE_KEYS.pgFiles, JSON.stringify(pgFiles));
    localStorage.setItem(STORAGE_KEYS.pgActive, pgActiveId);
    setPgCode(file.code);
    document.getElementById("pgStdin").value = "";
    renderPgTabs();
  };

  window.pgRenameFile = function (id) {
    const f = pgFiles.find((x) => x.id === id);
    if (!f) return;
    const next = prompt("Rename program tab:", f.name);
    if (!next || !next.trim()) return;
    f.name = next.trim().endsWith(".java") ? next.trim() : next.trim() + ".java";
    pgSaveFiles();
    renderPgTabs();
  };

  window.pgDeleteFile = function (id) {
    if (pgFiles.length <= 1) return;
    const f = pgFiles.find((x) => x.id === id);
    if (f && !confirm(`Delete "${f.name}"?`)) return;
    pgFiles = pgFiles.filter((x) => x.id !== id);
    if (pgActiveId === id) pgActiveId = pgFiles[0].id;
    localStorage.setItem(STORAGE_KEYS.pgFiles, JSON.stringify(pgFiles));
    localStorage.setItem(STORAGE_KEYS.pgActive, pgActiveId);
    const active = getActivePgFile();
    setPgCode(active.code);
    document.getElementById("pgStdin").value = active.stdin || "";
    renderPgTabs();
  };

  window.pgLoadTemplate = function (key) {
    const sel = document.getElementById("pgTemplateSelect");
    if (!key || !PLAYGROUND_TEMPLATES[key]) return;
    const t = PLAYGROUND_TEMPLATES[key];
    setPgCode(t.code);
    document.getElementById("pgStdin").value = t.stdin || "";
    pgSaveFiles();
    sel.value = "";
    showToast("Loaded Java template");
  };

  window.pgResetCurrentFile = function () {
    const tmpl = PLAYGROUND_TEMPLATES.hello.code;
    if (getPgCode().trim() !== tmpl.trim() && !confirm("Reset this program back to Hello World?")) return;
    setPgCode(tmpl);
    pgSaveFiles();
  };

  window.pgCopyCode = async function () {
    try {
      await navigator.clipboard.writeText(getPgCode());
      showToast("Java code copied to clipboard");
    } catch {
      showToast("Could not copy automatically");
    }
  };

  window.pgDownloadJava = function () {
    const code = getPgCode();
    const cls = detectEntryClass(code);
    downloadBlob(`${cls}.java`, code, "text/x-java-source");
    showToast(`Downloaded ${cls}.java`);
  };

  window.pgCopyOutput = async function () {
    try {
      await navigator.clipboard.writeText(lastPgOutputText || "");
      showToast("Output copied to clipboard");
    } catch {
      showToast("Could not copy output");
    }
  };

  window.pgClearOutput = function () {
    lastPgOutputText = "";
    document.getElementById("pgStatusChip").textContent = "Ready";
    document.getElementById("pgStatusChip").className = "chip";
    document.getElementById("pgOutputArea").innerHTML = `
      <div class="verdict-banner info" style="margin-bottom:0;">
        <span>Output cleared. Click <b>▶ Run Code</b> (<code>Ctrl+Enter</code>) to execute your Java program.</span>
      </div>
    `;
  };

  window.runPlayground = async function () {
    if (pgIsRunning) return;
    pgIsRunning = true;
    clearPgErrorMarkers();
    pgSaveFiles();

    const btn = document.getElementById("btnPgRun");
    const chip = document.getElementById("pgStatusChip");
    const outArea = document.getElementById("pgOutputArea");
    btn.disabled = true;
    chip.className = "chip";
    chip.textContent = "Compiling...";
    outArea.innerHTML = `<div class="verdict-banner info" style="margin-bottom:0;"><span>⏳ Compiling and running Java program...</span></div>`;

    const code = getPgCode();
    const stdin = document.getElementById("pgStdin").value;

    try {
      const outcome = await compileAndRun(code, [{ input: stdin, expected: null }], 3000);
      if (!outcome.compiled) {
        highlightPgErrorLines(outcome.errors);
        chip.className = "chip Hard";
        chip.textContent = "Compile Error";
        lastPgOutputText = outcome.compileError || "";

        const items = (outcome.errors && outcome.errors.length)
          ? outcome.errors
              .map(
                (e) => `
              <div class="err-item" onclick="jumpToPgLine(${e.line}, ${e.col})">
                <span class="err-loc">Line ${e.line}:${e.col}</span>
                <span>${esc(e.message)}</span>
              </div>`
              )
              .join("")
          : `<pre class="pg-stderr">${esc(outcome.compileError)}</pre>`;

        outArea.innerHTML = `
          <div class="verdict-banner wa" style="margin-bottom:0;">
            <span>✘ Compilation Failed</span>
            <span style="font-size:11.5px;font-weight:600;">Click an error to jump to line</span>
          </div>
          <div class="err-list">${items}</div>
          <div class="pg-meta-footer"><span>Engine: ${esc(outcome.engineUsed)}</span><span>Wall time: ${outcome.wallMs} ms</span></div>
        `;
        return;
      }

      const r = outcome.results[0];
      const rawStdout = r?.rawOutput !== undefined ? r.rawOutput : (r?.output || "");
      const stderr = r?.stderr || "";
      lastPgOutputText = [rawStdout, stderr].filter(Boolean).join("\n");

      if (r?.status === "TLE") {
        chip.className = "chip Medium";
        chip.textContent = `TLE • ${r.time_ms} ms`;
      } else if (r?.status === "RUNTIME_ERROR") {
        chip.className = "chip Hard";
        chip.textContent = `Runtime Error • ${r.time_ms} ms`;
      } else {
        chip.className = "chip Easy";
        chip.textContent = `Executed • ${r?.time_ms || 0} ms`;
      }

      outArea.innerHTML = `
        ${r?.status === "TLE" ? `<div class="verdict-banner tle" style="margin-bottom:0;"><span>⏱ Time Limit Exceeded (stopped after 3.0s)</span></div>` : ""}
        ${rawStdout ? `<pre class="pg-stdout">${esc(rawStdout)}</pre>` : `<div class="hint" style="margin:0;">(Program finished with no stdout output)</div>`}
        ${stderr ? `<div><div class="io-label" style="color:var(--red);">Standard Error / Exception</div><pre class="pg-stderr">${esc(stderr)}</pre></div>` : ""}
        <div class="pg-meta-footer">
          <span>Engine: ${esc(outcome.engineUsed)}</span>
          <span>Run time: ${r?.time_ms || 0} ms • Total: ${outcome.wallMs} ms</span>
        </div>
      `;
    } catch (err) {
      chip.className = "chip Hard";
      chip.textContent = "Failed";
      lastPgOutputText = err.message;
      outArea.innerHTML = `
        <div class="verdict-banner wa" style="margin-bottom:0;"><span>Execution Failed</span></div>
        <pre class="pg-stderr">${esc(err.message)}</pre>
      `;
    } finally {
      pgIsRunning = false;
      btn.disabled = false;
    }
  };

  function initPgEditor() {
    const ta = document.getElementById("pgFallbackCode");
    const active = getActivePgFile();
    if (typeof CodeMirror !== "undefined") {
      pgEditor = CodeMirror.fromTextArea(ta, {
        mode: "text/x-java",
        theme: currentTheme === "dark" ? "dracula" : "eclipse",
        lineNumbers: true,
        matchBrackets: true,
        electricChars: false,
        spellcheck: false,
        autocorrect: false,
        autocapitalize: false,
        styleActiveLine: true,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        extraKeys: {
          "Enter": smartEnterHandler,
          "Backspace": smartBackspaceHandler,
          "Ctrl-Enter": () => runPlayground(),
          "Cmd-Enter": () => runPlayground()
        }
      });
      attachSmartBrackets(pgEditor);
      pgEditor.on("change", () => {
        clearPgErrorMarkers();
        const code = pgEditor.getValue();
        updatePgFileBadge(code);
        pgSaveFiles();
      });
      applyFontSize();
    } else {
      ta.addEventListener("input", () => {
        updatePgFileBadge(ta.value);
        pgSaveFiles();
      });
      ta.addEventListener("keydown", function (e) {
        if (e.key === "Tab") {
          e.preventDefault();
          const s = this.selectionStart;
          const end = this.selectionEnd;
          this.value = this.value.substring(0, s) + "    " + this.value.substring(end);
          this.selectionStart = this.selectionEnd = s + 4;
        }
      });
    }
    setPgCode(active.code || PLAYGROUND_TEMPLATES.hello.code);
    document.getElementById("pgStdin").value = active.stdin || "";
    renderPgTabs();
  }

  function initPgSplitters() {
    const col = document.getElementById("pgEditorCol");
    const stdinPane = document.getElementById("pgStdinPane");
    const ioCol = document.getElementById("pgIoCol");
    const saved = safeParse(STORAGE_KEYS.pgLayout, {});
    if (saved.editorW) col.style.width = saved.editorW + "px";
    if (saved.stdinH) stdinPane.style.height = saved.stdinH + "px";

    const vSplit = document.getElementById("pgSplitMid");
    vSplit.addEventListener("mousedown", (e) => {
      e.preventDefault();
      vSplit.classList.add("dragging");
      const startX = e.clientX;
      const initW = col.getBoundingClientRect().width;
      function move(ev) {
        col.style.width = Math.max(280, Math.min(window.innerWidth - 260, initW + (ev.clientX - startX))) + "px";
        if (pgEditor) pgEditor.refresh();
      }
      function up() {
        vSplit.classList.remove("dragging");
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
        localStorage.setItem(
          STORAGE_KEYS.pgLayout,
          JSON.stringify({
            editorW: Math.round(col.getBoundingClientRect().width),
            stdinH: Math.round(stdinPane.getBoundingClientRect().height)
          })
        );
      }
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    });

    const hSplit = document.getElementById("pgSplitIO");
    hSplit.addEventListener("mousedown", (e) => {
      e.preventDefault();
      hSplit.classList.add("dragging");
      const startY = e.clientY;
      const initH = stdinPane.getBoundingClientRect().height;
      const totalH = ioCol.getBoundingClientRect().height;
      function move(ev) {
        stdinPane.style.height = Math.max(100, Math.min(totalH - 160, initH + (ev.clientY - startY))) + "px";
      }
      function up() {
        hSplit.classList.remove("dragging");
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
        localStorage.setItem(
          STORAGE_KEYS.pgLayout,
          JSON.stringify({
            editorW: Math.round(col.getBoundingClientRect().width),
            stdinH: Math.round(stdinPane.getBoundingClientRect().height)
          })
        );
      }
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    });
  }

  window.switchAppMode = function (mode) {
    appMode = mode === "compiler" ? "compiler" : "arena";
    localStorage.setItem(STORAGE_KEYS.appMode, appMode);
    if (history.replaceState) {
      history.replaceState(null, "", appMode === "compiler" ? "#compiler" : "#arena");
    }

    const isComp = appMode === "compiler";
    document.getElementById("workspace").style.display = isComp ? "none" : "flex";
    document.getElementById("compilerWorkspace").style.display = isComp ? "flex" : "none";
    document.getElementById("modeArenaBtn").classList.toggle("active", !isComp);
    document.getElementById("modeCompilerBtn").classList.toggle("active", isComp);
    document.getElementById("btnToggleSidebar").style.display = isComp ? "none" : "inline-flex";
    document.getElementById("arenaHeaderNav").style.display = isComp ? "none" : "flex";
    document.getElementById("btnHeaderAddProb").style.display = isComp ? "none" : "inline-flex";

    setTimeout(() => {
      if (isComp && pgEditor) pgEditor.refresh();
      if (!isComp && cmEditor) cmEditor.refresh();
    }, 30);
  };

  // ---------- Modals & Settings ----------
  window.openSettings = function () {
    document.getElementById("engSelect").value = settings.engine;
    document.getElementById("ocKeyInput").value = settings.ocKey || "";
    document.getElementById("localUrlInput").value = settings.localUrl || "http://localhost:8765";
    document.getElementById("autoFallbackChk").checked = settings.autoFallback !== false;
    toggleEngFields();
    document.getElementById("modalSettingsBg").style.display = "grid";
  };

  window.toggleEngFields = function () {
    const v = document.getElementById("engSelect").value;
    document.getElementById("ocKeyField").style.display = v === "onlinecompiler" ? "block" : "none";
    document.getElementById("localUrlField").style.display = v === "local" ? "block" : "none";
  };

  window.saveSettings = async function () {
    settings.engine = document.getElementById("engSelect").value;
    settings.ocKey = document.getElementById("ocKeyInput").value.trim();
    settings.localUrl = document.getElementById("localUrlInput").value.trim() || "http://localhost:8765";
    settings.autoFallback = document.getElementById("autoFallbackChk").checked;
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    closeModal("modalSettingsBg");
    const ok = await connectEngine(true);
    showToast(ok ? "Compiler engine connected!" : "Could not reach selected compiler backend");
  };

  window.openHelp = function () {
    document.getElementById("modalHelpBg").style.display = "grid";
  };

  window.closeModal = function (id) {
    document.getElementById(id).style.display = "none";
  };

  // ---------- Event Wiring & Boot ----------
  document.getElementById("search").oninput = renderList;
  document.getElementById("topicFilter").onchange = renderList;
  document.getElementById("diffFilter").onchange = renderList;
  document.getElementById("statusFilter").onchange = renderList;
  document.getElementById("problemNotes").addEventListener("input", (e) => {
    if (current) {
      notesMap[current.id] = e.target.value;
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notesMap));
    }
  });

  document.getElementById("customInput").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      runAction("custom");
    }
  });

  document.getElementById("pgStdin").addEventListener("input", pgSaveFiles);
  document.getElementById("pgStdin").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      runPlayground();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["modalSettingsBg", "modalStudioBg", "modalExportBg", "modalSubBg", "modalHelpBg"].forEach(closeModal);
      return;
    }
    const modalOpen = ["modalSettingsBg", "modalStudioBg", "modalExportBg", "modalSubBg", "modalHelpBg"].some(
      (id) => document.getElementById(id).style.display === "grid"
    );
    if (!modalOpen && (e.ctrlKey || e.metaKey) && e.key === "Enter") {
      if (appMode === "compiler") {
        e.preventDefault();
        runPlayground();
      } else if (e.shiftKey) {
        e.preventDefault();
        runAction("sample");
      } else if (e.altKey) {
        e.preventDefault();
        runAction("submit");
      }
    }
  });

  window.addEventListener("resize", () => {
    clampArenaWidths();
    if (cmEditor) cmEditor.refresh();
    if (pgEditor) pgEditor.refresh();
  });

  applyTheme(currentTheme);
  updateAutoCloseButtons();
  initEditor();
  initPgEditor();
  initSplitters();
  initPgSplitters();
  refreshTopicsDropdown();
  updateProgress();
  renderList();
  const initialList = allProblems();
  if (initialList.length) selectProblem(initialList[0].id);
  switchAppMode(appMode);
  connectEngine(false);
})();
