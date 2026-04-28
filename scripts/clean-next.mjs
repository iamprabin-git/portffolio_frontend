import { rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const targets = [join(root, ".next"), join(root, "node_modules", ".cache")];

for (const dir of targets) {
  if (!existsSync(dir)) {
    continue;
  }
  try {
    rmSync(dir, {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 200,
    });
    console.log("Removed:", dir);
  } catch (e) {
    console.error(
      "Could not remove cache. Stop `npm run dev` (Ctrl+C), close editors using the folder, then run: npm run clean",
    );
    console.error(e);
    process.exit(1);
  }
}
