import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PORT = parseInt(process.env.PORT || "8765", 10);
const CUSTOM_PROBLEMS_FILE = path.join(ROOT_DIR, "custom-problems.json");
const MAX_OUTPUT_BYTES = 262144;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".webp": "image/webp"
};

function testJavac(javacPath) {
  try {
    const out = execFileSync(javacPath, ["-version"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 5000
    });
    const ver = (out || "").trim();
    return ver || "javac";
  } catch {
    return null;
  }
}

function discoverJdk() {
  const candidates = [];
  const ext = process.platform === "win32" ? ".exe" : "";

  if (process.env.JAVA_HOME) {
    candidates.push(path.join(process.env.JAVA_HOME, "bin"));
  }

  if (process.platform === "win32") {
    const roots = [
      "C:\\Program Files\\Java",
      "C:\\Program Files\\Eclipse Adoptium",
      "C:\\Program Files\\Microsoft",
      "C:\\Program Files\\Amazon Corretto",
      "C:\\Program Files\\Zulu"
    ];
    for (const root of roots) {
      if (!fs.existsSync(root)) continue;
      const dirs = fs
        .readdirSync(root, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort()
        .reverse();
      for (const d of dirs) {
        candidates.push(path.join(root, d, "bin"));
      }
    }
  } else {
    candidates.push("/usr/bin", "/usr/local/bin");
  }

  for (const binDir of candidates) {
    const javac = path.join(binDir, "javac" + ext);
    const java = path.join(binDir, "java" + ext);
    if (fs.existsSync(javac) && fs.existsSync(java)) {
      const ver = testJavac(javac);
      if (ver) return { javac, java, version: ver };
    }
  }

  // Last resort: plain PATH
  const fallbackVer = testJavac("javac");
  if (fallbackVer) return { javac: "javac", java: "java", version: fallbackVer };
  return null;
}

const JDK = discoverJdk();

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

function parseJavacErrors(errText) {
  const lines = String(errText || "").split(/\r?\n/);
  const errors = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/([^\\/:\s]+\.java):(\d+):\s*(?:error:\s*)?(.*)$/);
    if (m) {
      let col = 1;
      for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
        const caretIdx = lines[j].indexOf("^");
        if (caretIdx >= 0 && /^\s*\^/.test(lines[j])) {
          col = caretIdx + 1;
          break;
        }
      }
      errors.push({ line: parseInt(m[2], 10), col, message: m[3] });
    }
  }
  return errors;
}

function runSingleCase(javaBin, classDir, mainClass, stdinText, timeLimitMs) {
  return new Promise((resolve) => {
    const t0 = performance.now();
    const proc = spawn(javaBin, ["-Xmx128m", "-cp", classDir, mainClass], {
      cwd: classDir,
      stdio: ["pipe", "pipe", "pipe"]
    });

    let outChunks = [];
    let outBytes = 0;
    let outTruncated = false;
    let errChunks = [];
    let errBytes = 0;
    let tle = false;
    let settled = false;

    const timer = setTimeout(() => {
      tle = true;
      try {
        proc.kill("SIGKILL");
      } catch {}
    }, timeLimitMs);

    proc.stdout.on("data", (chunk) => {
      if (outBytes < MAX_OUTPUT_BYTES) {
        const take = chunk.subarray(0, MAX_OUTPUT_BYTES - outBytes);
        outChunks.push(take);
        outBytes += take.length;
      }
      if (outBytes >= MAX_OUTPUT_BYTES) outTruncated = true;
    });

    proc.stderr.on("data", (chunk) => {
      if (errBytes < MAX_OUTPUT_BYTES) {
        const take = chunk.subarray(0, MAX_OUTPUT_BYTES - errBytes);
        errChunks.push(take);
        errBytes += take.length;
      }
    });

    proc.on("error", (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout: "",
        stderr: err.message,
        exitCode: 1,
        tle: false,
        time_ms: Math.round(performance.now() - t0)
      });
    });

    proc.on("close", (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      let stdout = Buffer.concat(outChunks).toString("utf8");
      if (outTruncated) stdout += "\n...[output truncated at 256 KB]";
      const stderr = Buffer.concat(errChunks).toString("utf8");
      resolve({
        stdout,
        stderr,
        exitCode: code ?? (tle ? 137 : 1),
        tle,
        time_ms: Math.round(performance.now() - t0)
      });
    });

    proc.stdin.on("error", () => {});
    if (stdinText) proc.stdin.write(stdinText);
    proc.stdin.end();
  });
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 2_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    res.end();
    return;
  }

  const url = new URL(req.url || "/", `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, {
      ok: !!JDK,
      jdkVersion: JDK ? JDK.version : null,
      javacPath: JDK ? JDK.javac : null
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/custom-problems") {
    try {
      if (!fs.existsSync(CUSTOM_PROBLEMS_FILE)) {
        sendJson(res, 200, []);
        return;
      }
      const data = JSON.parse(fs.readFileSync(CUSTOM_PROBLEMS_FILE, "utf8"));
      sendJson(res, 200, Array.isArray(data) ? data : []);
    } catch {
      sendJson(res, 200, []);
    }
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/custom-problems") {
    try {
      const body = await readJsonBody(req);
      if (!Array.isArray(body)) {
        sendJson(res, 400, { error: "Expected JSON array of problems" });
        return;
      }
      fs.writeFileSync(CUSTOM_PROBLEMS_FILE, JSON.stringify(body, null, 2), "utf8");
      sendJson(res, 200, { ok: true, count: body.length });
    } catch (e) {
      sendJson(res, 400, { error: e.message });
    }
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/compile-run") {
    if (!JDK) {
      sendJson(res, 500, { error: "No JDK (javac/java) found on this system." });
      return;
    }

    let tmpDir = null;
    try {
      const body = await readJsonBody(req);
      const code = String(body.code || "");
      const cases = Array.isArray(body.cases) ? body.cases : [];
      const timeLimitMs = Math.max(250, Math.min(10000, parseInt(body.timeLimitMs || "2000", 10)));

      tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "javajudge-"));
      const entryName = detectEntryClass(code);
      const javaFile = path.join(tmpDir, `${entryName}.java`);
      fs.writeFileSync(javaFile, code, "utf8");

      const comp = await new Promise((resolve) => {
        const proc = spawn(JDK.javac, ["-encoding", "UTF-8", "-Xlint:none", javaFile], {
          cwd: tmpDir,
          stdio: ["ignore", "pipe", "pipe"]
        });
        let out = "";
        let err = "";
        proc.stdout.on("data", (d) => (out += d.toString()));
        proc.stderr.on("data", (d) => (err += d.toString()));
        proc.on("close", (rc) => resolve({ rc, stdout: out, stderr: err }));
      });

      if (comp.rc !== 0) {
        const rawErr = (comp.stderr || comp.stdout || "Compilation failed")
          .split(tmpDir + path.sep).join("")
          .split(tmpDir + "/").join("")
          .trim();
        sendJson(res, 200, {
          compiled: false,
          compile_error: rawErr,
          errors: parseJavacErrors(rawErr),
          jdkVersion: JDK.version,
          results: []
        });
        return;
      }

      let mainClass = entryName;
      if (!fs.existsSync(path.join(tmpDir, `${mainClass}.class`))) {
        const classes = fs.readdirSync(tmpDir).filter((f) => f.endsWith(".class") && !f.includes("$"));
        if (classes.length) mainClass = classes[0].replace(/\.class$/, "");
      }

      const results = [];
      for (const tc of cases) {
        const resCase = await runSingleCase(JDK.java, tmpDir, mainClass, tc?.input || "", timeLimitMs);
        results.push(resCase);
      }

      sendJson(res, 200, {
        compiled: true,
        jdkVersion: JDK.version,
        results
      });
    } catch (e) {
      sendJson(res, 500, { error: e.message });
    } finally {
      if (tmpDir) {
        try {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        } catch {}
      }
    }
    return;
  }

  // Static file serving
  let relPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const absPath = path.resolve(ROOT_DIR, "." + relPath);
  if (
    (!absPath.startsWith(ROOT_DIR + path.sep) && absPath !== ROOT_DIR) ||
    !fs.existsSync(absPath) ||
    fs.statSync(absPath).isDirectory()
  ) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
    return;
  }

  const ext = path.extname(absPath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(absPath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`JavaDesk local server listening at http://localhost:${PORT}`);
  console.log(JDK ? `Detected JDK: ${JDK.version} (${JDK.javac})` : "WARNING: No JDK found in PATH or standard folders!");
});
