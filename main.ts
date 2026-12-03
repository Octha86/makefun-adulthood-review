import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star: adulthood sold me freedom, then charged monthly for groceries, laundry, lost sleep, and Sunday-evening dread.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
