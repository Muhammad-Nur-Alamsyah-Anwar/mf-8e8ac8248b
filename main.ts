import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sweetheart, your mother says hi. Still not invited to Christmas. If she asks, the funeral was lovely. Love, Grandma";

if ([...line].length > 120) throw new Error(`line too long: ${[...line].length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
