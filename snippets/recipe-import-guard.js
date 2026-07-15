/**
 * Representative example only.
 * This simplified snippet shows how imported recipe text is guarded before it
 * can affect the dinner board.
 */

const INGREDIENT_ALIASES = new Map([
  ["bell pepper", ["bell pepper", "red pepper", "green pepper"]],
  ["mushroom", ["mushroom", "mushrooms"]],
  ["salmon", ["salmon"]],
]);

function containsIngredient(text, aliases) {
  return aliases.some((alias) => new RegExp(`\\b${alias}\\b`, "i").test(text));
}

export function reviewImportedRecipe(recipeText, household) {
  const blocked = [];

  for (const banned of household.bannedIngredients) {
    const aliases = INGREDIENT_ALIASES.get(banned) || [banned];
    if (containsIngredient(recipeText, aliases)) {
      blocked.push(banned);
    }
  }

  if (blocked.length) {
    return {
      status: "blocked",
      blocked,
      nextStep: "Offer safe swaps before this recipe can join the dinner board.",
    };
  }

  return {
    status: "safe-to-price",
    blocked: [],
    nextStep: "Run pantry and budget checks before adding this recipe.",
  };
}
