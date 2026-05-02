const SEVERITY_CONFIG = {
  Mild:     { minMatchCount: 1, minMatchRatio: 0.25, coreCount: 2, coreWeight: 2, supportWeight: 1 },
  Moderate: { minMatchCount: 2, minMatchRatio: 0.35, coreCount: 3, coreWeight: 3, supportWeight: 1 },
  Severe:   { minMatchCount: 3, minMatchRatio: 0.50, coreCount: 3, coreWeight: 5, supportWeight: 2 },
};

export const evaluateSymptoms = (conditions, userSymptoms) => {
  if (!userSymptoms || userSymptoms.length === 0) return [];

  const normalize = (str) =>
    str.toLowerCase().replace(/\s+/g, " ").trim();

  const userSet = new Set(userSymptoms.map(normalize));

  const results = conditions.map(condition => {
    const config = SEVERITY_CONFIG[condition.severity] || SEVERITY_CONFIG["Moderate"];

    const allSymptoms = condition.symptoms || [];

    const normalizedSymptoms = allSymptoms.map(normalize);

    // Infer "core" from first N symptoms
    const coreSymptoms = normalizedSymptoms.slice(0, config.coreCount);
    const supportSymptoms = normalizedSymptoms.slice(config.coreCount);

    const matchedCore = coreSymptoms.filter(s => userSet.has(s));
    const matchedSupport = supportSymptoms.filter(s => userSet.has(s));

    const totalMatched = matchedCore.length + matchedSupport.length;

    // Gate 1: minimum absolute matches
    if (totalMatched < config.minMatchCount) return null;

    // Gate 2: minimum ratio
    const matchRatio = totalMatched / normalizedSymptoms.length;
    if (matchRatio < config.minMatchRatio) return null;

    // Weighted score
    const earned =
      matchedCore.length * config.coreWeight +
      matchedSupport.length * config.supportWeight;

    const maxScore =
      coreSymptoms.length * config.coreWeight +
      supportSymptoms.length * config.supportWeight;

    const scorePercent =
      maxScore > 0 ? Math.round((earned / maxScore) * 100) : 0;

    let confidence;
    if (scorePercent >= 70) confidence = "High";
    else if (scorePercent >= 45) confidence = "Moderate";
    else confidence = "Low";

    return {
      ...condition._doc,
      scorePercent,
      confidence,
      matchedCount: totalMatched
    };
  });

  return results
    .filter(Boolean)
    .sort((a, b) => b.scorePercent - a.scorePercent)
    .slice(0, 5);
};