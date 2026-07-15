# Family Grocery OS Case Study

Family Grocery OS is a household meal-planning product built around picky families, pantry-first dinners, hard no-food rules, and a real grocery budget.

The product rule is simple: AI can help propose or parse meals, but deterministic rules verify the plan before a family shops or cooks.

This public repository is a portfolio case study. The private production repository, secrets, environment files, RevenueCat configuration, App Store credentials, and generated native project internals are intentionally not included.

## Links / Status

- **Live demo:** Not public yet; the public proof here is the screenshot set, architecture notes, and safe snippets.
- **Demo video:** Not published yet; a short walkthrough is the next proof item to add.
- **TestFlight/App Store:** Not publicly listed; iOS/TestFlight readiness is documented as part of the case study.
- **Repo highlights:** [highlights](highlights), [screenshots](screenshots), [architecture notes](docs/architecture.md), [safe snippets](snippets)

## What To Look At First (5 Minutes)

1. Review the six screenshots below to understand the household setup, verified dinner board, store list, import flow, and Family Plus paywall.
2. Open [highlights/README.md](highlights/README.md) for the quick hiring-manager view.
3. Skim [docs/architecture.md](docs/architecture.md) for the planner rule system and release-readiness model.
4. Check [snippets/planner-rule-check.js](snippets/planner-rule-check.js) and [snippets/recipe-import-guard.js](snippets/recipe-import-guard.js) for safe representative code samples.

## Screenshots

| Today plan | Household rules | Dinner board |
| --- | --- | --- |
| ![Today plan checks](screenshots/01-today.png) | ![Household rules setup](screenshots/02-household.png) | ![Verified dinner board](screenshots/03-dinners.png) |

| Store list | Family Plus | Recipe import |
| --- | --- | --- |
| ![Store-aware grocery list](screenshots/04-store.png) | ![Family Plus paywall](screenshots/05-family-plus.png) | ![Recipe import checks](screenshots/06-import.png) |

## Tech Stack

- JavaScript, HTML, and CSS
- Mobile-first Progressive Web App
- Browser local storage for household profile and planner state
- Service worker, web manifest, app icon, and offline fallback
- Capacitor iOS packaging path
- RevenueCat Family Plus entitlement path
- Codemagic-oriented iOS build workflow
- Node test suite for planner contracts, pricing trust, PWA shell, recipe import, monetization, and release checks

## What I Built

- Built a working meal-planning MVP for families with real constraints: banned ingredients, picky eaters, pantry items, budget, store choice, and planning mode.
- Implemented a deterministic planner that filters hard no-food rules before producing a 5-dinner board.
- Added pantry-first planning, safe swaps, leftover carryover, meal detail drawers, and copyable dinner handoff notes.
- Built a store-aware grocery list grouped by section with modeled price ranges and visible estimate assumptions.
- Added recipe import parsing that blocks banned ingredients and requires safe swaps before a recipe can join the dinner board.
- Prepared an installable PWA and iOS-ready path with Capacitor, Codemagic notes, App Store packet docs, and RevenueCat purchase flow scaffolding.
- Verified the product with contract tests and browser checks across desktop and mobile.

## Architecture Notes

The core system is a rule-verified planner:

1. Household rules capture banned foods, allergies, family likes/watch-outs, pantry items, budget, store, and planning mode.
2. Meal candidates are normalized through ingredient aliases and filtered for hard exclusions.
3. The planner scores safe meals by pantry fit, budget, protein, kid-fit, leftovers, and family preferences.
4. The grocery list removes pantry matches, groups remaining items by store section, and labels price ranges as modeled estimates.
5. Imported recipe text runs through the same hard-rule checks before it can be added to the dinner board.
6. Release readiness is checked through PWA, mobile, pricing trust, monetization, and cloud build docs.

See [docs/architecture.md](docs/architecture.md) for the longer architecture summary.

## Safe Snippets

The `snippets/` folder contains representative examples only. These examples are simplified and do not include private code, paid-provider keys, RevenueCat identifiers, App Store credentials, or production configuration.

## Why This Matters

Family Grocery OS shows how I approach product engineering from an IT reliability mindset: define the constraints, verify the plan, make the state visible, test the risky paths, and keep trust high before asking a user to spend money or time.
