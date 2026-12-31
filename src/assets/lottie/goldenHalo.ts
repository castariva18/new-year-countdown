// Procedural Lottie v5.7.4 vector animation: Celestial Golden Halo for the 2027 White Earth Finale

export const goldenHaloLottie = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 240,
  w: 600,
  h: 600,
  nm: "GoldenCelestialHalo",
  ddd: 0,
  assets: [],
  layers: [
    // Outer majestic gold orbital ring
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "OuterGoldRing",
      sr: 1,
      ks: {
        o: { a: 0, k: 50 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 240, s: [360] },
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
              s: { a: 0, k: [540, 540] },
              p: { a: 0, k: [0, 0] },
              nm: "Ellipse",
            },
            {
              ty: "st",
              c: { a: 0, k: [0.96, 0.82, 0.38, 1] },
              o: { a: 0, k: 85 },
              w: { a: 0, k: 1.5 },
              lc: 2,
              lj: 1,
              d: [
                { n: "d", nm: "dash", v: { a: 0, k: 120 } },
                { n: "g", nm: "gap", v: { a: 0, k: 45 } },
                { n: "d", nm: "dash2", v: { a: 0, k: 6 } },
                { n: "g", nm: "gap2", v: { a: 0, k: 30 } },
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
          nm: "OuterGoldGroup",
        },
      ],
      ip: 0,
      op: 240,
      st: 0,
    },
    // Inner pearl-white ring rotating counter-clockwise
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "InnerPearlRing",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [30], e: [62] },
            { t: 120, s: [62], e: [30] },
            { t: 240, s: [30] },
          ],
        },
        r: {
          a: 1,
          k: [
            { t: 0, s: [360], e: [0] },
            { t: 240, s: [0] },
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
              s: { a: 0, k: [460, 460] },
              p: { a: 0, k: [0, 0] },
              nm: "Ellipse",
            },
            {
              ty: "st",
              c: { a: 0, k: [1, 0.98, 0.92, 1] },
              o: { a: 0, k: 70 },
              w: { a: 0, k: 1 },
              lc: 2,
              lj: 1,
              d: [
                { n: "d", nm: "dash", v: { a: 0, k: 24 } },
                { n: "g", nm: "gap", v: { a: 0, k: 28 } },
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
          nm: "InnerPearlGroup",
        },
      ],
      ip: 0,
      op: 240,
      st: 0,
    },
  ],
};
