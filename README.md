# A Dog's One-Line Yelp Review

[![Bounty](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/godobox/makefun-dog-yelp/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/godobox/makefun-dog-yelp/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

A program that writes a dog's one-line Yelp review, stars and all (110 characters).

Bounty: [A Dog's One-Line Yelp Review](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9) (make.fun, $2, 1 paid place, free entry).

## The review

> The mailman ★★★★★: visits every single day just to say hello through the door — best friend, would bark again.

Why this review: it reads like a real Yelp review (subject, five stars, verdict) and it is pure dog logic — the mailman is not delivering letters, he is coming to visit the dog every single day, just to say hello through the door. The dog's priorities drive the verdict (a daily visitor = best friend = five stars), and the last line lands: "would bark again" is the dog's version of "would recommend again."

## Run

```sh
node main.ts          # writes line.txt and prints the review
node main.ts --check  # verifies line.txt matches the generated review
```

Requires Node 22. No dependencies, no network calls. Deterministic output.

## Files

- `main.ts` — the program (entry point)
- `line.txt` — the generated one-line review
- `README.md` — this file
