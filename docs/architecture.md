# Family Grocery OS Architecture

## Core Rule

AI may propose, but deterministic rules verify.

The planner can use AI later for recipe parsing, meal suggestions, or copy polish. Hard household constraints stay in deterministic code so the product can explain why a meal, grocery item, or imported recipe is safe.

## Data Model

### Household

- Family size and family member preferences
- Likes and watch-outs
- Banned ingredients and allergies
- Pantry items
- Weekly dinner budget
- Preferred store
- Planning mode

### Meal

- Title and ingredients
- Estimated cost
- Protein estimate
- Kid-friendly flag
- Leftover flag
- Prep/cook metadata
- Pantry fit
- Missing items
- Family fit summary

### Grocery Item

- Ingredient
- Store section
- Source meals
- Pantry deduction
- Modeled price range
- Estimate confidence label
- Optional local checkout calibration

### Recipe Import

- Pasted/OCR/social recipe text
- Parsed title and ingredients
- Pantry matches
- Store add-ons
- Blocked ingredients
- Safe swap suggestions
- Import status

## Planning Flow

1. Normalize ingredients and aliases.
2. Remove meals containing banned ingredients or allergies.
3. Score remaining meals by pantry fit, budget, protein, kid-fit, leftovers, and family preferences.
4. Choose the verified dinner board.
5. Remove pantry items from the grocery list.
6. Group grocery items by store section.
7. Estimate grocery cost with visible modeled ranges.
8. Build leftover carryovers for lunches or backup dinners.
9. Run recipe imports through the same household rules before adding them to the plan.
10. Show the next best action when setup, dinner, store, or import work is incomplete.

## Trust And Pricing

Family Grocery OS does not claim live retailer pricing in the prototype. The public case study describes modeled estimates, fallback labels, and local calibration as trust boundaries:

- Fixture baselines are prototype estimates.
- Store multipliers model broad relative differences.
- Unknown ingredients use a visible fallback.
- A household can enter a real checkout total locally to narrow future estimates.
- "Live retailer price" is reserved for a future approved retailer source with freshness metadata.

## Validation

The private prototype included checks for:

- Planner contract behavior
- Recipe import rules
- Pricing trust labels
- PWA shell behavior
- Monetization/paywall path
- Cloud iOS release readiness
- Mobile and desktop browser behavior

## Release Readiness

The project includes a PWA shell and an iOS packaging path. The public case study intentionally does not include credentials, generated native internals, RevenueCat identifiers, or App Store private configuration.
