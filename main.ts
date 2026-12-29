import { readdirSync as r, readFileSync as f, writeFileSync as w } from "node:fs";
let n = r("/input")[0], d = f("/input/" + n);
for (let i = 0; i < d.length; i++)
  if ((d[i] | 32) > 96 && (d[i] | 32) < 123) d[i] ^= 32;
w("/output/" + n.slice(0, -2) + "out", d);
