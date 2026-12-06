/** Source: design/prototypes/Desk.dc.html (const P). Colours and tunnel hues from the reference site. */
export type RuleId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export type Rule = {
  id: RuleId;
  short: string;
  title: string;
  why: string;
  color: string;
  /** Tunnel HUE set when the rule is soloed. */
  hue: number;
  /** Chord played on solo (reference site). */
  chord: number[];
  evidence: { project: string; text: string }[];
};

/** Rows of "THE MIX", in Desk.dc.html order. Cells are computed from the evidence, never hand-set. */
export const projects = [
  "FACTORYMIND",
  "HARNESS LAB",
  "URL SHORTENER",
  "QUERYPILOT",
  "TORQUE PIPELINE",
  "WEIGHT EDITS",
  "RATE LIMITER",
  "ASYNC NOTES"
];

export const rules: Rule[] = [
  {
    id: "P1",
    short: "MEASURE",
    title: "Measure before you trust.",
    why: "A model, a query or an estimate is a claim until something checks it. I build the check first.",
    color: "#C6FF3D",
    hue: 0.3,
    chord: [196,247,294],
    evidence: [
      {
        project: "FACTORYMIND",
        text: "The golden set came from the engineers who had solved the problems: ~100 common and ~50 rare scenarios."
      },
      {
        project: "WEIGHT EDITS",
        text: "Measured the bug on the base model before trusting the edit that claims to fix it."
      },
      {
        project: "HARNESS LAB",
        text: "Same tasks, same model, different harness, scored by evals. One variable at a time."
      },
      {
        project: "URL SHORTENER",
        text: "Cross-checked the estimates: writes came out higher than reads in a read-heavy system, so the maths was wrong."
      }
    ]
  },
  {
    id: "P2",
    short: "RIGHT-SIZE",
    title: "Match complexity to the real numbers.",
    why: "Scale I can measure decides the design, not scale I can imagine.",
    color: "#FF3DF2",
    hue: 0.85,
    chord: [220,262,330],
    evidence: [
      {
        project: "URL SHORTENER",
        text: "~290 creates a second: one Postgres sequence, no ID ranges. 1.37 TB a year: one database, no sharding."
      },
      {
        project: "FACTORYMIND",
        text: "A dashboard doesn’t need live queries: a 30-minute sync into Delta, 11 tables in ~75 s."
      },
      {
        project: "TORQUE PIPELINE",
        text: "4M+ events, loaded by watermark: only what is new, never a full reprocess."
      },
      {
        project: "QUERYPILOT",
        text: "Shipped, then frozen. Done beats padded."
      }
    ]
  },
  {
    id: "P3",
    short: "CONTAIN",
    title: "Bound the blast radius.",
    why: "Agents act. Assume one will do the wrong thing, and decide in advance how far the damage can go.",
    color: "#3DE0FF",
    hue: 0.5,
    chord: [175,220,262],
    evidence: [
      {
        project: "FACTORYMIND",
        text: "A four-tier governance gate decides what an agent may do alone and what needs a human."
      },
      {
        project: "FACTORYMIND",
        text: "Every generated SQL query is checked and corrected before it reaches the database."
      },
      {
        project: "HARNESS LAB",
        text: "Every model call goes through one spend-capped key. Safety is its own swappable subsystem."
      },
      {
        project: "QUERYPILOT",
        text: "Public demo runs on synthetic data only; credentials rotated after deploy."
      }
    ]
  },
  {
    id: "P4",
    short: "REPLAY",
    title: "Make every step visible.",
    why: "If I can’t replay how an answer was made, I can’t fix it when it’s wrong.",
    color: "#FFC53D",
    hue: 0.12,
    chord: [247,294,370],
    evidence: [
      {
        project: "FACTORYMIND",
        text: "Langfuse traces every agent step, so a bad answer leads back to the retrieval or query behind it."
      },
      {
        project: "FACTORYMIND",
        text: "The investigation agent shows the torque curves it looked at, not just its verdict."
      },
      {
        project: "HARNESS LAB",
        text: "Each run is logged step by step so harnesses can be compared side by side."
      },
      {
        project: "URL SHORTENER",
        text: "A 302, not a 301: browsers cache 301s, and cached clicks vanish from analytics."
      }
    ]
  },
  {
    id: "P5",
    short: "DOUBT",
    title: "Distrust the first idea.",
    why: "My first answer is usually the obvious one. I write down where it broke.",
    color: "#FF7A3D",
    hue: 0.04,
    chord: [165,208,247],
    evidence: [
      {
        project: "URL SHORTENER",
        text: "Hashing the URL looked clean, until two users with different expiries shared one record."
      },
      {
        project: "FACTORYMIND",
        text: "LLM-as-judge was the first scorer. Its cost per response moved scoring to people."
      },
      {
        project: "RATE LIMITER",
        text: "Wrote up the design as the mistakes I made along the way."
      },
      {
        project: "ASYNC NOTES",
        text: "An async def with one sync SDK call inside freezes every request on the loop."
      }
    ]
  }
];

export const cites = (rule: Rule, project: string) => rule.evidence.some((e) => e.project === project);
