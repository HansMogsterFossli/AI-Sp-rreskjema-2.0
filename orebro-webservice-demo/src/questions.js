export const QUESTIONS = [
  { id: "open_intro", type: "text", label: "Start med en setning: Hva ønsker du at vi skal forstå om plagene dine?" },
  {
    id: "q1_duration", type: "select_scored",
    label: "1. Hvor lenge har du hatt dine nåværende plager?",
    options: [
      { label: "0–1 uker", score: 1 },
      { label: "1–2 uker", score: 2 },
      { label: "3–4 uker", score: 3 },
      { label: "4–5 uker", score: 4 },
      { label: "6–8 uker", score: 5 },
      { label: "9–11 uker", score: 6 },
      { label: "3–6 måneder", score: 7 },
      { label: "6–9 måneder", score: 8 },
      { label: "9–12 måneder", score: 9 },
      { label: "Over ett år", score: 10 }
    ]
  },
  { id: "q2_pain", type: "scale", label: "2. Hvor mye smerte har du hatt den siste uken? (0–10)", min: 0, max: 10, reverse: false },
  { id: "q3_lightWork", type: "scale", label: "3. Jeg kan utføre lettere arbeid under en time. (0–10)", min: 0, max: 10, reverse: true },
  { id: "q4_sleep", type: "scale", label: "4. Jeg kan sove på natten. (0–10)", min: 0, max: 10, reverse: true },
  { id: "q5_stress", type: "scale", label: "5. Hvor anspent eller stresset har du kjent deg den siste uken? (0–10)", min: 0, max: 10, reverse: false },
  { id: "q6_mood", type: "scale", label: "6. I hvilken grad har du kjent deg nedstemt den siste uken? (0–10)", min: 0, max: 10, reverse: false },
  { id: "q7_risk", type: "scale", label: "7. Hvor stor risiko mener du det er for at dine nåværende plager kan bli langvarige? (0–10)", min: 0, max: 10, reverse: false },
  { id: "q8_work3mo", type: "scale", label: "8. Hvor stor er sjansen for at du er i arbeid om tre måneder? (0–10)", min: 0, max: 10, reverse: true },
  { id: "q9_stopSignal", type: "scale", label: "9. Om plagene øker, er det et signal på at jeg bør slutte med det jeg holder på med, til plagene minker. (0–10)", min: 0, max: 10, reverse: false },
  { id: "q10_avoidNormal", type: "scale", label: "10. Jeg bør ikke utføre mine normale aktiviteter eller arbeid med den smerten jeg har nå. (0–10)", min: 0, max: 10, reverse: false }
];

export const SCORE_ITEM_IDS = [
  "q1_duration","q2_pain","q3_lightWork","q4_sleep","q5_stress","q6_mood","q7_risk","q8_work3mo","q9_stopSignal","q10_avoidNormal"
];
