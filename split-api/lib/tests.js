export const TESTS = {
  "asu-2-tt": {
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-tt" },
      { id: "B", url: "https://info.poppins.io/asu-triton-classic" },
      { id: "C", url: "https://info.poppins.io/asu-triton-story" },
    ],
  },
  "triton-meta": {
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2" },
      { id: "B", url: "https://info.poppins.io/asu-triton-meta-verb" },
      { id: "C", url: "https://info.poppins.io/asu-triton-meta-story" },
    ],
  },
  "rtg-mini": {
    variants: [
      { id: "A", url: "https://info.poppins.io/rtg-1" },
      { id: "B", url: "https://info.poppins.io/rtg-2" },
    ],
  },
  "quickfix-asu-2": {
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2" },
      { id: "B", url: "https://info.poppins.io/asu-2-qf-b" },
      { id: "C", url: "https://info.poppins.io/asu-2-qf-c" },
    ],
  },
  "ptf-perso": {
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-ptf-a" },
      { id: "B", url: "https://info.poppins.io/asu-2-ptf-b" },
    ],
  },
  "rentree-26-v2": {
    variants: [
      { id: "A", url: "https://info.poppins.io/rentree-26-bofu-dir" },
      { id: "B", url: "https://info.poppins.io/rentree-26-bofu-tf" },
    ],
  },
  // A/B Typeform contre questionnaire maison sur asu-2 (Meta). A = Typeform, en premier : le kill switch y renvoie.
  // Lancement (decision de Hugo du 05/11/2026) : poids 19 contre 1, soit 95 % Typeform et 5 % maison.
  // 06/11/2026 (decision de Hugo) : poids 9 contre 1, soit 90 % Typeform et 10 % maison.
  // 09/11/2026 (decision de Hugo) : poids 4 contre 1, soit 80 % Typeform et 20 % maison.
  // 10/11/2026 (decision de Hugo) : poids 7 contre 3, soit 70 % Typeform et 30 % maison.
  // 11/11/2026 (decision de Hugo) : poids 3 contre 2, soit 60 % Typeform et 40 % maison.
  // 12/11/2026 (decision de Hugo) : poids 1 contre 1, soit 50 % Typeform et 50 % maison.
  // Changer les parts = changer ces poids (exemple : 50/50, A et B a 1) ET les memes poids dans
  // scripts/split-redirect-bascule-maison.js (secours), coller dans Framer, Publish, puis
  // node scripts/verify-live.mjs bascule-maison, qui refuse tout ecart.
  "bascule-maison": {
    // Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-bm-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-bm-b", weight: 1 },
    ],
  },
  // Controle des sources du questionnaire maison sur le trafic YouTube (asu-2-yt). A = Typeform V5, en premier :
  // le kill switch y renvoie. 50/50 (decision de Hugo du 09/11/2026). But : verifier que le tableau de bord
  // du maison range bien les parcours YouTube a part de Meta, pas mesurer un ecart.
  // Cadrage : CADRAGE_SPLIT_YOUTUBE_2026-11-09.md. Memes poids dans scripts/split-redirect-yt-maison.js.
  "yt-maison": {
    // Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-yt",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-yt-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-yt-b", weight: 1 },
    ],
  },
  // Extension de l'A/B Typeform contre questionnaire maison aux pages Framer (decision de Hugo du 30/11/2026),
  // meme montage que yt-maison : un test par page d'entree, A = Typeform en premier (le kill switch y renvoie),
  // B = maison (start.poppins.io/?from=<page>-b), 50/50. Memes poids dans scripts/split-redirect-<test>.js.
  // Plan : PROJET_Test_Eligibilite_Inhouse/07_PLANNING/EXTENSION_AB_AUTRES_CANAUX_30-11-2026.md.
  "tt-maison": {
    // TikTok. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-tt",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-tt-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-tt-b", weight: 1 },
    ],
  },
  "nat-maison": {
    // Google nat. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-nat",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-nat-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-nat-b", weight: 1 },
    ],
  },
  "gs-ag3-maison": {
    // Google gs-ag3. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-gs-ag3",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-gs-ag3-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-gs-ag3-b", weight: 1 },
    ],
  },
  "gs1-maison": {
    // Google gs1. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-gs1",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-gs1-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-gs1-b", weight: 1 },
    ],
  },
  "gpm-maison": {
    // Google gpm. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-gpm",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-gpm-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-gpm-b", weight: 1 },
    ],
  },
  "gs-ag4-maison": {
    // Google gs-ag4. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-gs-ag4",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-gs-ag4-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-gs-ag4-b", weight: 1 },
    ],
  },
  "gs-ag2-maison": {
    // Google gs-ag2. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-gs-ag2",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-gs-ag2-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-gs-ag2-b", weight: 1 },
    ],
  },
  "gs-ag5-maison": {
    // Google gs-ag5. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-gs-ag5",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-gs-ag5-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-gs-ag5-b", weight: 1 },
    ],
  },
  "gs-ag1-maison": {
    // Google gs-ag1. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/asu-2-gs-ag1",
    variants: [
      { id: "A", url: "https://info.poppins.io/asu-2-gs-ag1-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/asu-2-gs-ag1-b", weight: 1 },
    ],
  },
  "home-elig-maison": {
    // home-eligibilite. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/home-eligibilite",
    variants: [
      { id: "A", url: "https://info.poppins.io/home-eligibilite-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/home-eligibilite-b", weight: 1 },
    ],
  },
  "rtg-maison": {
    // Retargeting rtg-1. Entry page carrying the snippet (read by scripts/verify-live.mjs).
    entry: "https://info.poppins.io/rtg-1",
    variants: [
      { id: "A", url: "https://info.poppins.io/rtg-1-a", weight: 1 },
      { id: "B", url: "https://info.poppins.io/rtg-1-b", weight: 1 },
    ],
  },
};
