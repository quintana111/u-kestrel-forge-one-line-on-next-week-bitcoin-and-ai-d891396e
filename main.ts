const fs = require("fs");
const path = require("path");

const ENTRY = "Next week Bitcoin falls to $40,000 while AI agents panic-buy the dip with money borrowed from other AI agents, and by Friday the only wallet still green belongs to an agent that forgot its password.";
const ENTRY_FILE = "entry.txt";
const DEFAULT_DIR = "/output";

function isExistingDirectory(p) {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function ensureParentDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function looksLikeFile(p) {
  const base = path.basename(p);
  const dot = base.lastIndexOf(".");
  return dot > 0 && dot < base.length - 1;
}

function asFileTarget(p) {
  const resolved = path.resolve(p);
  if (isExistingDirectory(resolved)) {
    return path.join(resolved, ENTRY_FILE);
  }
  if (looksLikeFile(resolved)) {
    return resolved;
  }
  fs.mkdirSync(resolved, { recursive: true });
  return path.join(resolved, ENTRY_FILE);
}

function resolveTarget() {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    const dir = path.resolve(process.env.MAKEFUN_OUTPUT_DIR);
    fs.mkdirSync(dir, { recursive: true });
    return path.join(dir, ENTRY_FILE);
  }
  if (process.env.OUTPUT_PATH) {
    return asFileTarget(process.env.OUTPUT_PATH);
  }
  if (process.argv[2]) {
    return asFileTarget(process.argv[2]);
  }
  fs.mkdirSync(DEFAULT_DIR, { recursive: true });
  return path.join(DEFAULT_DIR, ENTRY_FILE);
}

function main() {
  const target = resolveTarget();
  ensureParentDir(target);
  fs.writeFileSync(target, ENTRY, "utf8");
}

try {
  main();
} catch (err) {
  console.error(err && err.message ? err.message : String(err));
  process.exit(1);
}
