# CAPTCHA v2 — Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Junior-Coding-ID/funniest-captcha-one-liner/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Junior-Coding-ID/funniest-captcha-one-liner/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

One-liner entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on make.fun.

## The entry

> Thank you for checking 'I am not a robot,' a charming self-diagnosis that I am unfortunately not licensed to accept.

116 characters. The CAPTCHA speaks as the machine itself: polite, suspicious, holding a tiny bit of power — and it refuses the user's own self-diagnosis on a technicality.

## Run

```sh
node main.ts
```

`main.ts` reads `entry.txt` next to itself, validates it is exactly 116 characters, writes it to `/output/entry.txt` when that directory exists (grader), otherwise to `./output/entry.txt`, then reads the output back and verifies it matches byte-for-byte (string equality + SHA-256).

## Files

- `entry.txt` — the one-liner (116 chars, UTF-8, no trailing newline)
- `main.ts` — entrypoint (Node only, no dependencies)
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
