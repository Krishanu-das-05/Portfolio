/** Source: design/prototypes/Stems.dc.html (N, S, nums). */
export type StemNode = { kind: string; name: string; sub: string };

export type Scenario = { key: string; label: string; tag: string; title: string; on: number[]; hot: number[]; steps: string[] };

export const nodes: StemNode[] = [
  {
    kind: "CLIENT",
    name: "browser",
    sub: "GET / POST"
  },
  {
    kind: "EDGE",
    name: "load balancer",
    sub: "spreads load"
  },
  {
    kind: "COMPUTE",
    name: "app servers",
    sub: "stateless"
  },
  {
    kind: "CACHE",
    name: "Redis",
    sub: "shortCode → longUrl"
  },
  {
    kind: "STORE",
    name: "Postgres",
    sub: "urls · url_seq"
  }
];

export const scenarios: Scenario[] = [
  {
    key: "read",
    label: "READ PATH",
    tag: "GET /{shortCode} · ~2,900 RPS",
    title: "A click, from browser to redirect.",
    on: [
      0,
      1,
      2,
      3,
      4
    ],
    hot: [
      3
    ],
    steps: [
      "The browser asks for the short code.",
      "The load balancer hands it to any app server; none of them hold state.",
      "Hot codes are answered straight from Redis.",
      "Anything else is one primary-key lookup in Postgres.",
      "The answer is a 302, so the next click comes back too."
    ]
  },
  {
    key: "write",
    label: "WRITE PATH",
    tag: "POST /urls · ~290 RPS",
    title: "Making a short link.",
    on: [
      0,
      1,
      2,
      4
    ],
    hot: [
      4
    ],
    steps: [
      "The request carries a longUrl and an optional expiresAt.",
      "Postgres hands out the next number from one sequence, url_seq.",
      "The number is encoded in Base62: 7 characters give 62⁷ ≈ 3.5 trillion codes.",
      "At ~290 creates a second, one sequence is enough. Handing out ID ranges would add complexity the numbers don’t need.",
      "The response is a 201 with the short URL."
    ]
  },
  {
    key: "trap",
    label: "THE HASHING TRAP",
    tag: "the mistake",
    title: "Hashing looked clean. It was wrong.",
    on: [
      2,
      4
    ],
    hot: [
      2
    ],
    steps: [
      "Hash the long URL and the same URL always gives the same code.",
      "User A shortens a link in January for a 30-day campaign.",
      "User B shortens the same link in July with a different expiry. They now share one record.",
      "Whose expiry wins? Whose clicks are whose?",
      "Fix: every request gets its own record, so the code must not depend on the URL. Determinism isn’t always a feature."
    ]
  },
  {
    key: "redirect",
    label: "301 vs 302",
    tag: "a one-digit decision",
    title: "Why the redirect is a 302.",
    on: [
      0,
      2
    ],
    hot: [
      0
    ],
    steps: [
      "A 301 is permanent, so browsers cache it.",
      "Cached clicks never reach the server, so analytics undercount.",
      "A 302 keeps every click visible, at the cost of a little more traffic."
    ]
  },
  {
    key: "scale",
    label: "DO I SHARD?",
    tag: "back of the envelope",
    title: "The numbers said no.",
    on: [
      4
    ],
    hot: [
      4
    ],
    steps: [
      "100M users, 50M daily, ~5 clicks each: 250M clicks a day.",
      "~150 bytes a record, 25M new links a day: ~1.37 TB a year.",
      "That fits on one well-provisioned database, so no sharding yet.",
      "The first write estimate came out higher than the read estimate in a read-heavy system. That was the clue it was wrong."
    ]
  }
];

export const numbers = [
  {
    k: "reads",
    v: "250M/day ≈ 2,900 RPS"
  },
  {
    k: "writes",
    v: "25M/day ≈ 290 RPS"
  },
  {
    k: "storage",
    v: "≈ 1.37 TB / year"
  },
  {
    k: "code space",
    v: "62⁷ ≈ 3.5T · 380+ yrs"
  },
  {
    k: "redirect target",
    v: "100–200 ms"
  }
];

export const stems = {
  label: 'PLAY THE SHORTENER · SOLO A PATH LIKE A STEM',
  numbersLabel: 'THE NUMBERS',
  writeup: { text: 'full write-up ↗', href: 'https://dev.to/krishanu_das/designing-a-url-shortener-from-first-principles-and-the-hashing-trap-i-fell-into-2g6h' },
};
