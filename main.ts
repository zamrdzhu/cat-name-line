import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our cat Miso is named after the takeaway miso soup she had her whole head inside when we found her on the porch — and she's stolen every bowl since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
