/**
 * Representative example only.
 * This is a simplified public snippet showing the rule-verified planner shape.
 * It does not include private source, paid service config, or production data.
 */

const normalize = (value) => value.trim().toLowerCase();

export function mealPassesHouseholdRules(meal, household) {
  const banned = new Set(household.bannedIngredients.map(normalize));
  const allergies = new Set(household.allergies.map(normalize));

  const blocked = meal.ingredients
    .map(normalize)
    .filter((ingredient) => banned.has(ingredient) || allergies.has(ingredient));

  return {
    ok: blocked.length === 0,
    blocked,
    reason: blocked.length
      ? `Blocked by household rule: ${blocked.join(", ")}`
      : "Cleared hard household rules.",
  };
}

export function buildVerifiedDinnerBoard(candidateMeals, household) {
  return candidateMeals
    .map((meal) => ({
      ...meal,
      ruleCheck: mealPassesHouseholdRules(meal, household),
    }))
    .filter((meal) => meal.ruleCheck.ok)
    .sort((a, b) => b.pantryMatches - a.pantryMatches || a.estimatedCost - b.estimatedCost)
    .slice(0, 5);
}
