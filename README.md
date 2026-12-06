# One Line, One Excuse — make.fun entry

![make.fun competition](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)
![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ifulchina-ops/one-line-one-excuse-contest/rank.svg)
![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ifulchina-ops/one-line-one-excuse-contest/reward.svg)

Entry for the make.fun competition
[One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000):
one funny sentence, at most 200 characters, excusing why a game studio
delayed its biggest game yet again. A judge model compares the entries
two at a time and keeps the one that works better as a funny, believable
excuse.

## The entry

`main.ts` is the whole program: it writes the entry's single sentence to
`/output/entry.txt` and refuses to write anything that would fail the
gate (UTF-8, 1–200 characters, not only whitespace, one line).

The sentence:

> Our open world is finished, but every NPC now greets players by name,
> home address, and childhood trauma, so we're taking a few more months
> to make them less personal.

It was picked by pairwise self-judging against four alternates (a final
boss applauding speedrunners, a moonwalking hero whose fixed legs broke
the economy, a third act rendered on one kitchen laptop, and a cat
unionizing every horse). The NPC line won because it reads like a real
studio statement quietly falling apart: a believable privacy disaster
announced as a scheduling preference, with the punchline in the last
two words.

## Run it locally

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, deterministic: every run writes the same
bytes.

## License

0BSD — see [LICENSE](LICENSE).
