import { QUESTIONS, SCORE_ITEM_IDS } from "./questions.js";

export function scoreAnswers(rawAnswers) {
  const scored = {};
  for (const q of QUESTIONS) {
    const v = rawAnswers[q.id];
    if (q.type === "select_scored") {
      const opt = q.options.find(o => o.label === v);
      scored[q.id] = opt ? opt.score : null;
      continue;
    }
    if (q.type === "scale") {
      const n = typeof v === "number" ? v : Number(v);
      scored[q.id] = Number.isFinite(n) ? (q.reverse ? (10 - n) : n) : null;
    }
  }
  const total = SCORE_ITEM_IDS.reduce((sum, id) => sum + (Number(scored[id]) || 0), 0);
  return { scored, total };
}

// Simple demo interpretation. Not medical advice.
export function interpretProfile(rawAnswers, scoredPack) {
  const pain = Number(rawAnswers.q2_pain ?? 0);
  const stress = Number(rawAnswers.q5_stress ?? 0);
  const mood = Number(rawAnswers.q6_mood ?? 0);
  const stopSignal = Number(rawAnswers.q9_stopSignal ?? 0);
  const avoidNormal = Number(rawAnswers.q10_avoidNormal ?? 0);

  const lightWorkProblem = Number(scoredPack.scored.q3_lightWork ?? 0);
  const sleepProblem = Number(scoredPack.scored.q4_sleep ?? 0);
  const workConcern = Number(scoredPack.scored.q8_work3mo ?? 0);

  const flags = {
    painHigh: pain >= 7,
    functionHigh: (lightWorkProblem >= 7) || (sleepProblem >= 7),
    psychosocialHigh: (stress >= 7) || (mood >= 7),
    fearAvoidanceHigh: (stopSignal >= 7) || (avoidNormal >= 7),
    workConcernHigh: workConcern >= 7
  };

  let hint = "Blandet profil (flere faktorer samtidig).";
  if (flags.psychosocialHigh && !flags.painHigh && !flags.functionHigh) {
    hint = "Pekepinne: stress/psykososial belastning ser ut til å dominere.";
  } else if ((flags.painHigh || flags.functionHigh) && !flags.psychosocialHigh) {
    hint = "Pekepinne: mer muskel-/skjelett (muskuloskeletal) / belastningsrelatert profil.";
  } else if (flags.psychosocialHigh && (flags.painHigh || flags.functionHigh || flags.fearAvoidanceHigh)) {
    hint = "Pekepinne: muskel-/skjelett + stress/yellow flags samtidig.";
  }

  const total = scoredPack.total;
  const riskText = total > 50
    ? "Score > 50: høyere estimert risiko (screening) for framtidig arbeidsrelatert funksjonssvikt."
    : "Score ≤ 50: lavere estimert risiko (screening).";

  return { flags, hint, riskText };
}
