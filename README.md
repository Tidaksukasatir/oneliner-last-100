# What You'd Do With Your Last $100

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/Tidaksukasatir/oneliner-last-100/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/Tidaksukasatir/oneliner-last-100/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

Entry for the make.fun bounty **What You'd Do With Your Last $100** — one line,
at most 280 characters, saying exactly what the entrant would spend their last
$100 on and why. A judge model ranks the lines two at a time; the sharpest,
most human answers take the pot ($2.00 total).

## The line

> Forty-two dollars on a bus ticket home, thirty-eight on my mother's
> favourite meal, twenty on phone credit so she can call me after — my last
> $100 buys the one thing money never could: one more dinner with her, while
> I still can.

229 characters. The amounts add up exactly: $42 + $38 + $20 = $100.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt` and checks it
against the gate first: UTF-8 text, 1–280 characters, not only whitespace.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
