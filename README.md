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

The sentence (round 2):

> Delaying again: our NPCs learned to read the patch notes, and 214 of
> them have pre-emptively quit over the nerf we haven't announced yet.

Round 1's line (NPCs greeting players by name, home address, and
childhood trauma) scored 674321, #39 of 1941 with paid places at the
top 8. The entries ranked just above it share a method: a concrete
count, a specific absurd collective action, and a closing twist where
the studio is beaten by its own creation. Round 2 copies that method
with a new mechanism — patch-note literacy — and lands the punchline on
"pre-emptively": the NPCs quit over a nerf that does not exist yet.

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
