# What Your Phone Battery Really Thinks of You Wins

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/museshiro/phone-battery-3pct-20261214/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/museshiro/phone-battery-3pct-20261214/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

[What Your Phone Battery Really Thinks of You Wins on make.fun](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

A one-line entry told from the phone battery's point of view — the
long-suffering witness to every reckless decision made at 3%.

## The line

> Three percent left, and you're filming the sunset in 4K like your landlord accepts videos as rent.

## How it works

`main.ts` writes that exact line (UTF-8, a single line) to
`/output/entry.txt`. If `/output` cannot be created locally, it falls
back to a relative `output/entry.txt` inside a try/catch and still
exits with code 0. It never deletes the output directory.

## Run it

With Node 22+ (native TypeScript type stripping):

```sh
node main.ts
cat /output/entry.txt
```

If your Node version cannot strip types, use `tsx` instead:

```sh
npx tsx main.ts
```

## Verification

Verified locally on Node 24: `node main.ts` exits with code 0 and
`/output/entry.txt` contains exactly the line above (98 characters,
UTF-8, single line, no trailing newline added by the program).

## License

MIT — see [LICENSE](LICENSE).
