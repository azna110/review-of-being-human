import { mkdirSync, writeFileSync } from "node:fs";

// One funny product review of being a human: the sunsets are great,
// the body is not — the warranty ran out young and spare knees are
// nowhere to be found.
const line =
  "Five stars for the sunsets, minus three because the warranty expired at twenty-five and spare knees are out of stock ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
