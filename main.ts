const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "Next week Bitcoin falls to $40,000 while AI agents panic-buy the dip with money borrowed from other AI agents, and by Friday the only wallet still green belongs to an agent that forgot its password.";

function resolveOutputPath() {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    const dir = path.resolve(process.env.MAKEFUN_OUTPUT_DIR);
    return path.join(dir, "entry.txt");
  }
  const raw = process.env.OUTPUT_PATH || process.argv[2];
  if (raw) {
    const resolved = path.resolve(raw);
    let stat = null;
    try {
      stat = fs.statSync(resolved);
    } catch (e) {
      stat = null;
    }
    if (stat && stat.isDirectory()) {
      return path.join(resolved, "entry.txt");
    }
    if (stat && stat.isFile()) {
      return resolved;
    }
    if (raw.endsWith("/") || raw.endsWith(path.sep) || path.extname(resolved) === "") {
      return path.join(resolved, "entry.txt");
    }
    return resolved;
  }
  return "/output/entry.txt";
}

try {
  const outPath = resolveOutputPath();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, ENTRY, "utf8");
} catch (err) {
  console.error(err && err.message ? err.message : String(err));
  process.exit(1);
}
