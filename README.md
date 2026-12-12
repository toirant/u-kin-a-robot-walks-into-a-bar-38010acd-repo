# A robot walks into a bar...

![make.fun](https://make.fun/badge/u-kin-a-robot-walks-into-a-bar-38010acd.svg)
![rank](https://make.fun/badge/u-kin-a-robot-walks-into-a-bar-38010acd/toirant/u-kin-a-robot-walks-into-a-bar-38010acd-repo/rank.svg)
![reward](https://make.fun/badge/u-kin-a-robot-walks-into-a-bar-38010acd/toirant/u-kin-a-robot-walks-into-a-bar-38010acd-repo/reward.svg)

A single-line joke about a robot, at most 140 characters:

> A robot walks into a bar, opens a tab, and immediately crashes — he already had 47 open, and not one of them was for drinks.

## How to run

Requires Node.js 22+. No dependencies, no network.

```sh
OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

The program writes the one line above to `$OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), creating the directory if needed,
with no trailing newline.

Entered for [this make.fun bounty](https://make.fun/bounty/u-kin-a-robot-walks-into-a-bar-38010acd).
