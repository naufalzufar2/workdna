import { QUESTIONS } from "@/data/questions";
import { QuizAnswer, ScoreMap, WorkTypeId } from "@/types";

const EMPTY_SCORES: ScoreMap = {
  builder: 0,
  detective: 0,
  creator: 0,
  collaborator: 0,
  explorer: 0,
  strategist: 0,
};

export function calculateScores(answers: QuizAnswer[]): ScoreMap {
  const scores: ScoreMap = { ...EMPTY_SCORES };

  for (const answer of answers) {
    const question = QUESTIONS.find((q) => q.id === answer.questionId);
    const option = question?.options.find((o) => o.id === answer.optionId);
    if (!option) continue;

    for (const [type, points] of Object.entries(option.scores)) {
      scores[type as WorkTypeId] += points ?? 0;
    }
  }

  return scores;
}

export function getTopType(scores: ScoreMap): WorkTypeId {
  let topType: WorkTypeId = "builder";
  let topScore = -Infinity;

  (Object.keys(scores) as WorkTypeId[]).forEach((type) => {
    if (scores[type] > topScore) {
      topScore = scores[type];
      topType = type;
    }
  });

  return topType;
}

/** Returns the ranked list of types from highest to lowest score */
export function getRanking(scores: ScoreMap): WorkTypeId[] {
  return (Object.keys(scores) as WorkTypeId[]).sort(
    (a, b) => scores[b] - scores[a]
  );
}

/** Percentage breakdown for the result screen's mini chart */
export function getScorePercentages(scores: ScoreMap): Record<WorkTypeId, number> {
  const total = Object.values(scores).reduce((sum, v) => sum + v, 0) || 1;
  const percentages = {} as Record<WorkTypeId, number>;
  (Object.keys(scores) as WorkTypeId[]).forEach((type) => {
    percentages[type] = Math.round((scores[type] / total) * 100);
  });
  return percentages;
}
