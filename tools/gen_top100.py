"""Build the Top 100 Games bank: 1,000 rounds of three games from the 100 best-selling video games, pick the one that sold the most.

Sales figures come from top100/games.tsv (Wikipedia's list of best-selling video games for the top 50, then the per-console
best-seller lists and the games' own articles). A round is only kept when the best seller is clearly ahead: at least 1.2 times
each of the others, or 1.5 times a game whose figure is old or partial (marked "grow") and may be higher by now.
Usage: gen_top100.py games.tsv OUT.json
"""
import sys, json, random, re, itertools, collections, os, unicodedata

SRC, OUT = sys.argv[1:3]
rng = random.Random(20261212)
G = []
for line in open(SRC, encoding="utf-8"):
    if not line.strip() or line.startswith("#"):
        continue
    name, sold, year, plat, grow, note = (line.rstrip("\n").split("\t") + [""] * 6)[:6]
    G.append({"name": name, "m": float(sold), "year": int(year), "plat": plat, "grow": grow == "1", "note": note})
assert len(G) == 100 and len({g["name"] for g in G}) == 100
G.sort(key=lambda g: -g["m"])
for i, g in enumerate(G):                       # tied sales share a rank (1, 2, 2, 4)
    g["rank"] = next(j for j, h in enumerate(G) if h["m"] == g["m"]) + 1
    g["key"] = re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", g["name"]).encode("ascii", "ignore").decode().lower()).strip("-")

def shown(g):
    m = g["m"]
    s = f"{m:.0f}" if m >= 100 or m == int(m) else f"{m:.1f}".rstrip("0").rstrip(".")
    return ("over " if g["grow"] else "") + s + " million"

# extra words for the entries that count more than one version
COUNTS = {"Mario Kart 8 Deluxe": "Mario Kart 8 Deluxe's total includes the Wii U original.",
          "Pokémon Sun and Moon": "Pokémon Sun and Moon's total includes Ultra Sun and Ultra Moon.",
          "Tetris": "Tetris counts every official version since 1984, phones included.",
          "Marvel's Spider-Man (2018)": "Spider-Man's figure is PS4 copies alone.",
          "The Last of Us": "The Last of Us counts the PS3 game and its PS4 remaster.",
          "Brain Age": "Brain Age is called Brain Training in Europe.",
          "Brain Age 2": "Brain Age 2 is called More Brain Training in Europe.",
          "Nintendogs": "Nintendogs counts all its versions together."}

def ok(t):
    a = t[0]
    return all(a["m"] / o["m"] >= (1.5 if o["grow"] else 1.2) for o in t[1:])

cands = collections.defaultdict(list)
for tri in itertools.combinations(G, 3):        # G is sorted, so tri[0] sells the most
    if ok(tri):
        r = tri[0]["m"] / tri[1]["m"]
        cands["close" if r < 1.6 else "mid" if r < 3 else "easy"].append(tri)
print({k: len(v) for k, v in cands.items()}, "valid rounds")

TARGET = {"close": 420, "mid": 380, "easy": 200}
assert sum(TARGET.values()) == 1000
cap = {g["key"]: (15 if g["rank"] <= 3 else 34) for g in G}
use = collections.Counter()
picked = []
for b in ["easy", "close", "mid"]:              # landslides need a big seller, so they go first while the big sellers have room
    lst = cands[b][:]
    rng.shuffle(lst)
    lst.sort(key=lambda t: sum(use[g["key"]] for g in t) + rng.random() * 6)
    got = 0
    while got < TARGET[b]:
        lst.sort(key=lambda t: sum(use[g["key"]] for g in t) + rng.random() * 4)
        for t in lst:
            if all(use[g["key"]] < cap[g["key"]] for g in t):
                picked.append((b, t)); lst.remove(t); got += 1
                for g in t: use[g["key"]] += 1
                break
        else:
            sys.exit(f"ran out of {b} rounds at {got}")
print("appearances per game: min", min(use[g["key"]] for g in G), "max", max(use.values()))

out = []
for b, t in picked:
    a, *o = t
    order = sorted(t, key=lambda g: g["rank"])
    notes = " ".join(COUNTS[g["name"]] for g in t if g["name"] in COUNTS)
    ranks = ", ".join(f"{g['name']} #{g['rank']}" for g in order)
    out.append({"c": b, "k": "t100:" + "|".join(sorted(g["key"] for g in t)), "ks": [g["key"] for g in t],
                "q": "Which of these games has sold the most copies?", "a": a["name"], "o": [g["name"] for g in o],
                "v": {g["name"]: shown(g) for g in t}, "d": {g["name"]: f"{g['year']} · {g['plat']}" for g in t},
                "x": f"Places in the top 100: {ranks}." + (" " + notes if notes else "")})
rng.shuffle(out)
assert len(out) == 1000 and len({q["k"] for q in out}) == 1000
json.dump(out, open(OUT, "w"), ensure_ascii=False, indent=0)
json.dump({"close": "Close call", "mid": "Clear winner", "easy": "Landslide"},
          open(os.path.join(os.path.dirname(OUT) or ".", "top100_groups.json"), "w"), ensure_ascii=False)
json.dump([{k: g[k] for k in ("rank", "name", "m", "year", "plat", "grow", "note", "key")} for g in G],
          open(os.path.join(os.path.dirname(OUT) or ".", "top100_games.json"), "w"), ensure_ascii=False, indent=0)
print(len(out), "rounds;", dict(collections.Counter(q["c"] for q in out)))
print("answers: top 10", sum(1 for q in out if next(g for g in G if g["name"] == q["a"])["rank"] <= 10),
      "| distinct answers", len({q["a"] for q in out}))
