/** Source: design/prototypes/Track.dc.html (NAMES, T). Exactly seven beats per track. */
export type TrackKey = 'factorymind' | 'url-shortener';

export type Beat = { name: string; head: string; points: string[]; ascii?: string };

export type Track = { key: TrackKey; label: string; beats: Beat[] };

export const beatNames = [
  "PROBLEM",
  "NUMBERS",
  "OPTIONS",
  "DECISION",
  "EVIDENCE",
  "WHAT BROKE",
  "WHAT NEXT"
];

export const tracks: Track[] = [
  {
    key: "factorymind",
    label: "FACTORYMIND · KD001",
    beats: [
      {
        name: "PROBLEM",
        head: "When a screw comes out not-OK, someone has to find out why.",
        points: [
          "Engineers investigated tightening failures by hand.",
          "The answer was buried in millions of torque readings and plant documents.",
          "The goal: agents do the first pass, people make the call."
        ]
      },
      {
        name: "NUMBERS",
        head: "The scale of it.",
        points: [
          "4M+ torque events in the pipeline",
          "320-question golden set; 187 of the 200 questions run so far pass.",
          "Role-based access for 9 personas · human approval for high-risk actions"
        ]
      },
      {
        name: "OPTIONS",
        head: "Three forks in the road.",
        points: [
          "Dashboard: query Postgres live, a foreign catalog, or a synced copy?",
          "SQL: run what the model writes, or check it first?",
          "Evals: let an LLM judge, or let people score?"
        ]
      },
      {
        name: "DECISION",
        head: "What I built.",
        points: [
          "LangGraph orchestrates; MCP servers expose the tools",
          "GraphRAG over plant knowledge, pgvector over documents",
          "Text-to-SQL behind a validator, human approval for high-risk actions, Langfuse on every step"
        ],
        ascii: "torque ─▶ lakebase ─▶ LangGraph\n                       │ GraphRAG · pgvector\n                       │ text→SQL ─▶ validator\n                       ▼\n            approval gate ─▶ engineer\n\n        every step traced in Langfuse"
      },
      {
        name: "EVIDENCE",
        head: "Did it work?",
        points: [
          "Plants worldwide use it for filling, where rework rate fell from 14% to 9%, with EUR 3M in credited savings.",
          "Used by engineers since March 2026 and line workers since August 2026",
          "Found two failure modes that ran across the whole plant",
          "2nd place, MO Digital Innovation Awards 2026"
        ]
      },
      {
        name: "WHAT BROKE",
        head: "Where I got it wrong.",
        points: [
          "Built the dashboard against dev tables while the real engagement data lived in prod.",
          "Most dev alerts had no hall attached, so every query needed a filter before the numbers meant anything."
        ]
      },
      {
        name: "WHAT NEXT",
        head: "What came next.",
        points: [
          "Rebuilt the UI into configurable sections; the existing backend moved onto it within two weeks.",
          "Evaluated Databricks Agent Bricks as a place to host it."
        ]
      }
    ]
  },
  {
    key: "url-shortener",
    label: "URL SHORTENER · B1",
    beats: [
      {
        name: "PROBLEM",
        head: "Long link in, short link out.",
        points: [
          "Every link has an owner, an expiry and click analytics.",
          "POST /urls returns 201; GET /{shortCode} redirects."
        ]
      },
      {
        name: "NUMBERS",
        head: "Derive, then cross-check.",
        points: [
          "250M clicks a day ≈ 2,900 RPS",
          "25M creates a day ≈ 290 RPS",
          "~150 B a record ≈ 1.37 TB a year · redirects in 100–200 ms"
        ]
      },
      {
        name: "OPTIONS",
        head: "How do you make a code?",
        points: [
          "Hash the long URL",
          "Random strings, retry on collision",
          "A counter, encoded in Base62",
          "…and: one database sequence, or hand out ID ranges?"
        ]
      },
      {
        name: "DECISION",
        head: "What I chose.",
        points: [
          "A counter from a Postgres sequence, encoded in Base62",
          "Stateless app servers behind a load balancer; Redis for hot codes",
          "A 302 redirect, so every click is counted"
        ],
        ascii: "client ─▶ LB ─▶ app servers ─▶ Redis\n                     │\n                     └──▶ Postgres\n                          urls · url_seq\n\n  id 21 ─▶ base62 ─▶ sho.rt/21"
      },
      {
        name: "EVIDENCE",
        head: "Why it holds.",
        points: [
          "62⁷ ≈ 3.5 trillion codes: 380+ years at 9.1B links a year",
          "One sequence handles ~290 creates a second",
          "1.37 TB a year fits one well-provisioned database: no sharding"
        ]
      },
      {
        name: "WHAT BROKE",
        head: "Where I got it wrong.",
        points: [
          "Hashing first: two users shortening one URL with different expiries share a record.",
          "My first write estimate came out higher than reads in a read-heavy system."
        ]
      },
      {
        name: "WHAT NEXT",
        head: "What I’d revisit.",
        points: [
          "Sequential codes are guessable: obfuscate the IDs",
          "A purge job for expired links, with cache TTLs no longer than the expiry",
          "An explicit eviction policy, likely LRU"
        ]
      }
    ]
  }
];

export const trackBySlug = (slug: string) => tracks.find((t) => t.key === slug);
