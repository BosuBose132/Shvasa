import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const sourceDir = path.join(projectRoot, "frontend");
const targetDir = path.join(projectRoot, "public");

if (!existsSync(sourceDir)) {
  throw new Error("The frontend directory is missing.");
}

if (existsSync(targetDir)) {
  rmSync(targetDir, { recursive: true, force: true });
}

mkdirSync(targetDir, { recursive: true });
cpSync(sourceDir, targetDir, { recursive: true });

console.log("Copied frontend assets to public/ for deployment.");
