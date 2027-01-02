# JavaDesk — Online Java Compiler & Coding Arena

**JavaDesk** opens directly into an **Online Java Compiler** (`https://javadesk.vercel.app`) powered by OpenJDK 25, alongside a **Practice Arena** pre-loaded with **40 verified coding problems** (Matrices, Strings, and StringBuffer) and a built-in **Problem Studio**.

## Workspaces

1. **⚡ Java Compiler (Default View):**
   - Create & rename custom `.java` files (`+ New File`, `✏ Rename`, double-click tab, or click the class pill) with automatic `public class` name syncing
   - Starter templates (Hello World, `Scanner` Input, 2D Matrix, Collections, OOP, Recursion)
   - Dedicated `Input (stdin)` panel and live `Output` terminal supporting Java 25 compact `void main()`, clickable compile-error jump-to-line markers, smart auto-closing `{}`/`()`/`[]` toggle, and `.java` download
2. **🏆 Practice Arena:**
   - **▶ Run (`Ctrl+Enter`):** Compile and execute against custom `stdin`.
   - **🧪 Test (`Ctrl+Shift+Enter`):** Test against visible Sample Cases and Custom Test Cases with line-by-line output diffs.
   - **🚀 Submit (`Ctrl+Alt+Enter`):** Judge against Sample + Hidden Test Cases, record Submissions history, and track progress (`AC`, `WA`, `CE`, `RE`, `TLE`).
   - **+ Add Problem:** Design custom problems with Sample & Hidden test cases, verify/auto-fill outputs from a Reference Solution, and import/export JSON or `problems.js`.

## Compiler Backends

- **Cloud OpenJDK 25 (Default):** Compiles and runs directly from the browser via Codapi (`api.codapi.org`) using an in-memory `javax.tools.JavaCompiler` runner with isolated per-case `ClassLoader`s, GZIP payload transport, stack-trace trimming, and time-limit enforcement (with optional Wandbox OpenJDK 22 / OnlineCompiler.io backup).
- **Local JDK Server (Optional Offline Mode):** Run `npm run local` (`node scripts/local-server.mjs`) and open `http://localhost:8765` to compile directly with your PC's installed JDK (`javac` + `java`).
