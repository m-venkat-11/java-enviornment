# JavaForge — Online Java Compiler & Coding Arena

**JavaForge** combines a standalone **Online Java Compiler** scratchpad with a CodeChef / HackerEarth–style **Practice Arena** pre-loaded with **40 verified Matrices, Strings, and StringBuffer problems** (including visible Sample cases and Hidden judging suites) plus a built-in **Problem Studio**.

## Two Workspaces in One App

1. **⚡ Java Compiler (Standalone Playground):**
   - Multi-tab scratchpad (`Main.java`, `+ New Program`, double-click tabs to rename)
   - Built-in starter templates (Hello World, `Scanner` Input, 2D Matrix, Collections, OOP, Recursion)
   - Dedicated `Input (stdin)` panel and terminal `Output` console with clickable compile error line-jump and `.java` file download
2. **🏆 Practice Arena (40+ Problems & Problem Studio):**
   - **▶ Run (`Ctrl+Enter`):** Compile and execute against custom `stdin`.
   - **🧪 Test Cases (`Ctrl+Shift+Enter`):** Test against visible Sample Cases and Custom Test Cases with line-by-line output diffs.
   - **🚀 Submit (`Ctrl+Alt+Enter`):** Judge against Sample + Hidden Test Cases, record Submissions history, and track progress (`AC`, `WA`, `CE`, `RE`, `TLE`).
   - **+ Add Problem:** Design custom problems with Sample & Hidden test cases, verify/auto-fill outputs from a Reference Solution, and import/export JSON or `problems.js`.

## Compiler Backends (Top Bar Status Pill)

- **Cloud OpenJDK 25 (Default on GitHub Pages):** Powered by Codapi (`api.codapi.org`) using an in-memory `javax.tools.JavaCompiler` runner that compiles once per run, isolates each test case in its own `ClassLoader`, enforces time limits, and falls back to Wandbox OpenJDK 22 if needed.
- **Local JDK Server (Optional Offline Mode):** Run `node server.mjs` (Node.js 18+ with zero dependencies) and open `http://localhost:8765` to compile directly with your PC's installed JDK (`javac` + `java`).
- **OnlineCompiler.io (Optional):** Java 25 cloud runner with a personal API key stored only in your browser `localStorage`.
