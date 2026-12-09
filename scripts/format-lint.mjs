#!/usr/bin/env node
// Hook PostToolUse: depois de cada edição, formata com Prettier e roda ESLint
// no arquivo alterado, usando as ferramentas do PRÓPRIO projeto (se existirem).
// Erros de lint voltam para o Claude (exit 2) para ele corrigir na hora.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { spawnSync } from "node:child_process";

let input = "";
try { input = readFileSync(0, "utf8"); } catch { process.exit(0); }
let file;
try { file = JSON.parse(input)?.tool_input?.file_path; } catch { process.exit(0); }
if (!file || !existsSync(file)) process.exit(0);

const ext = extname(file).toLowerCase();
const formatavel = [".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".css", ".scss", ".json", ".md", ".mdx", ".html"];
const lintavel = [".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs"];
if (!formatavel.includes(ext)) process.exit(0);

// Sobe até achar a raiz do projeto (package.json)
let root = dirname(file);
while (!existsSync(join(root, "package.json"))) {
  const up = dirname(root);
  if (up === root) process.exit(0);
  root = up;
}
const bin = (name) => {
  const p = join(root, "node_modules", ".bin", process.platform === "win32" ? `${name}.cmd` : name);
  return existsSync(p) ? p : null;
};
const run = (cmd, args) => spawnSync(cmd, args, { cwd: root, encoding: "utf8", shell: process.platform === "win32" });

const prettier = bin("prettier");
if (prettier) run(prettier, ["--write", "--log-level", "warn", file]);

const eslint = bin("eslint");
if (eslint && lintavel.includes(ext)) {
  const r = run(eslint, ["--fix", "--no-warn-ignored", file]);
  if (r.status === 1) {
    process.stderr.write(`ESLint encontrou problemas em ${file}. Corrija antes de seguir:\n${(r.stdout || "") + (r.stderr || "")}`);
    process.exit(2);
  }
}
process.exit(0);
