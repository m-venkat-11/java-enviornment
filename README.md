# JavaJudge Pro — Online Java Compiler & Coding Environment

A CodeChef / HackerEarth–style Java coding environment and online judge pre-loaded with **40 verified Matrices, Strings, and StringBuffer problems** (including both visible Sample cases and Hidden judging suites), plus a **Problem Studio** for creating and testing your own problems.

## Live Usage (GitHub Pages — Zero Setup)

Open the live GitHub Pages site (`https://m-venkat-11.github.io/java-enviornment/`) or open `index.html` directly:

- **▶ Run (`Ctrl + Enter`)**: Compiles and executes your Java code against custom `stdin`.
- **🧪 Test Cases (`Ctrl + Shift + Enter`)**: Tests against all visible Sample Cases and your Custom Test Cases with line-by-line output diffs.
- **🚀 Submit (`Ctrl + Alt + Enter`)**: Evaluates against ALL Sample + Hidden Test Cases, records your submission history, and tracks progress (`AC`, `WA`, `CE`, `RE`, `TLE`).
- **+ Add Problem**: Built-in **Problem Studio** to design new problems (Statement, Constraints, Difficulty, Time Limit, Starter Code, Sample Cases, Hidden Cases), auto-generate/verify expected outputs from your Reference Solution, and import/export JSON or `problems.js`.

## Compiler Backends (Status Pill in Top Bar)

1. **Cloud OpenJDK 25 (Default on GitHub Pages):** Powered by Codapi (`api.codapi.org`) using an in-memory `javax.tools.JavaCompiler` judge runner that compiles once per run, isolates each test case in its own `ClassLoader`, enforces time limits, and reports exact clickable line diagnostics (with automatic failover to Wandbox OpenJDK 22).
2. **Local JDK Server (Optional Offline Mode):** Run `node server.mjs` (Node.js 18+ with zero npm dependencies) and open `http://localhost:8765` to compile and judge directly against your PC's installed JDK (`javac` + `java`) with isolated OS subprocesses and local persistence in `custom-problems.json`.
3. **OnlineCompiler.io (Optional):** Java 25 cloud runner with a personal API key stored only in your browser `localStorage`.
