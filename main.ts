// 找不同大挑战 — entry point (Node 22, standard library only).
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(here, "screenshots"))) cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
try {
  const { buildDossier } = await import("./vendor/makefun-game.ts");
  writeFileSync(join(out, "dossier.json"), buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000 }));
} catch { /* vendor kit added at submission time */ }
console.log("Open game/index.html in a desktop browser to play offline.");
