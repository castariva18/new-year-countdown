// Procedural Lottie v5.7.4 vector animation: Multiverse Incursion Quantum Rings
// Used with lottie-react to render crisp rotating crimson & Doom-emerald dimensional rings

export const incursionPortalLottie = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 180,
  w: 600,
  h: 600,
  nm: "IncursionQuantumRift",
  ddd: 0,
  assets: [],
  layers: [
    // Outer dashed crimson ring rotating clockwise
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "OuterCrimsonArc",
      sr: 1,
      ks: {
        o: { a: 0, k: 55 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 180, s: [360] },
          ],
        },
        p: { a: 0, k: [300, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [520, 520] },
              p: { a: 0, k: [0, 0] },
              nm: "Ellipse",
            },
            {
              ty: "st",
              c: { a: 0, k: [0.94, 0.27, 0.27, 1] },
              o: { a: 0, k: 90 },
              w: { a: 0, k: 2.5 },
              lc: 2,
              lj: 1,
              d: [
                { n: "d", nm: "dash", v: { a: 0, k: 42 } },
                { n: "g", nm: "gap", v: { a: 0, k: 22 } },
                { n: "d", nm: "dash2", v: { a: 0, k: 8 } },
                { n: "g", nm: "gap2", v: { a: 0, k: 26 } },
              ],
              nm: "Stroke",
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
          nm: "CrimsonRingGroup",
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
    // Mid Doom-emerald quantum ring rotating counter-clockwise
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "MidEmeraldArc",
      sr: 1,
      ks: {
        o: { a: 0, k: 68 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [360], e: [0] },
            { t: 180, s: [0] },
          ],
        },
        p: { a: 0, k: [300, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [430, 430] },
              p: { a: 0, k: [0, 0] },
              nm: "Ellipse",
            },
            {
              ty: "st",
              c: { a: 0, k: [0.06, 0.78, 0.52, 1] },
              o: { a: 0, k: 95 },
              w: { a: 0, k: 3 },
              lc: 2,
              lj: 1,
              d: [
                { n: "d", nm: "dash", v: { a: 0, k: 75 } },
                { n: "g", nm: "gap", v: { a: 0, k: 38 } },
                { n: "d", nm: "dash2", v: { a: 0, k: 18 } },
                { n: "g", nm: "gap2", v: { a: 0, k: 24 } },
              ],
              nm: "Stroke",
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
          nm: "EmeraldRingGroup",
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
    // Inner pulsing fractured energy ring
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "InnerPulseRing",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [25], e: [60] },
            { t: 90, s: [60], e: [25] },
            { t: 180, s: [25] },
          ],
        },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [180] },
            { t: 180, s: [180] },
          ],
        },
        p: { a: 0, k: [300, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [96, 96, 100], e: [104, 104, 100] },
            { t: 90, s: [104, 104, 100], e: [96, 96, 100] },
            { t: 180, s: [96, 96, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [340, 340] },
              p: { a: 0, k: [0, 0] },
              nm: "Ellipse",
            },
            {
              ty: "st",
              c: { a: 0, k: [0.98, 0.75, 0.45, 1] },
              o: { a: 0, k: 75 },
              w: { a: 0, k: 1.5 },
              lc: 2,
              lj: 1,
              d: [
                { n: "d", nm: "dash", v: { a: 0, k: 12 } },
                { n: "g", nm: "gap", v: { a: 0, k: 18 } },
              ],
              nm: "Stroke",
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
            },
          ],
          nm: "InnerGroup",
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
  ],
};
