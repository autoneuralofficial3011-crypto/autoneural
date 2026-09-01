/**
 * Packages the site for Hostinger shared hosting.
 *
 *   pnpm --filter @workspace/scripts run build:hostinger
 *
 * Produces `deploy/hostinger/autoneural-hostinger.zip`, whose contents go
 * straight into `public_html` on the server. The build is made with
 * VITE_CONTENT_API=off because Hostinger runs no Node process — the forms are
 * served by the PHP handlers in `deploy/hostinger/public_html/api`, and site
 * content comes from the bundled fallbacks.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptsDir, "..", "..");

const webDir = path.join(root, "artifacts", "autoneural");
const viteOutput = path.join(webDir, "dist", "public");
const deployDir = path.join(root, "deploy", "hostinger");
const extrasDir = path.join(deployDir, "public_html");
const stageDir = path.join(deployDir, "out");
const zipPath = path.join(deployDir, "autoneural-hostinger.zip");

function run(command: string, args: string[], cwd: string): void {
  execFileSync(command, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, VITE_CONTENT_API: "off" },
  });
}

console.log("→ Building the site for static hosting…");
run("pnpm", ["run", "build"], webDir);

if (!existsSync(viteOutput)) {
  throw new Error(`Expected a build at ${viteOutput}`);
}

console.log("→ Staging public_html…");
rmSync(stageDir, { recursive: true, force: true });
mkdirSync(stageDir, { recursive: true });

// 1. the compiled site
cpSync(viteOutput, stageDir, { recursive: true });
// 2. the PHP form handlers and .htaccess (dotfiles included)
cpSync(extrasDir, stageDir, { recursive: true });

console.log("→ Zipping…");
rmSync(zipPath, { force: true });
// -r recurse, -q quiet; macOS metadata excluded so the archive stays clean.
execFileSync(
  "zip",
  ["-r", "-q", zipPath, ".", "-x", ".DS_Store", "-x", "__MACOSX/*"],
  { cwd: stageDir, stdio: "inherit" },
);

console.log(`\n✓ ${path.relative(root, zipPath)}`);
console.log("  Upload its contents to public_html in Hostinger File Manager.");
