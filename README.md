# works-on-my-machine-line

One line: the excuse after "it works on my machine", confessing the March .env, the database named final_v2_REAL, and the 2:13am test nobody watched. Run it and it validates the line (single line, at most 200 chars, opens with the phrase) and writes it to `entry.txt`, verifying the file byte-for-byte.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
