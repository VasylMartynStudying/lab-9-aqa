# Lab 10 — progress notes (internal, for the report)
Branch: lab/10-ai-testing. Student: Мартин Василь Васильович, ІПЗ-4 (same title page as ЛР9).
Rule: NO Co-Authored-By / "Generated with" lines in commits/PRs. gh: ask user to authorize first.

## Step 1 (done) — files ai-experiment/discount.{a,b,c}.test.ts
Asked via 3 separate subagents (Claude). A: tests only; B: +spec; C: table first, then code (table approved, expectations by spec >=2000).
Against buggy code (> 2000): A 15 tests, 15 pass -> bug NOT found; its 2000 test expects 0 ("does not add bonus when exactly 2000"), value taken from the code. 1 test compares function to itself (default promo) -> formula/oracle tests = 2.
B 14 tests, 1 fails (2000) -> found; comment in test itself says spec/impl mismatch. 0 formula tests.
C 26 tests (T1-T23 + 3 it.each), 2 fail (T6, T12) -> found. 0 formula tests. C also flagged float issue, -0, unknown tier NaN.
After fix (>=): A has 1 FAIL (its wrong 2000 test), B 14/14, C 26/26.
## Step 2 (done): 5 mutations on C, all killed (M1 2 fail, M2 5, M3 5, M4 2, M5 9). No survivors -> no new tests needed.
## Step 3 (done): tests/data/tricky-last-names.json (15 unique) + tests/checkout-tricky-names.spec.ts -> 15 pass (chromium). Swag Labs accepts any non-empty last name (even 300 chars, spaces only, <script>), rejects empty.
## Step 4: init-agents --loop=claude done (.claude/agents/*, .mcp.json, specs/, tests/seed.spec.ts). Agents need session RESTART to load -> pending.
## Step 5 (done): tests/visual.spec.ts. Baseline in docker (chromium+firefox). 2nd docker run passes.
Local (outside docker): passes with 1% tolerance; with ratio 0: chromium 1150 px differ (~0.01 shown), firefox 0. (Same OS linux, fonts/rendering differ slightly; lab expects bigger diff on other OS.)
problem_user in docker: chromium 169333 px (ratio 0.12) differ; evidence in ai-experiment/evidence/. Test uses test.fail() so suite stays green.
## TODO: step 4 (after restart), part 2 (new functionality tests via technique C, audit, 3 mutations, visual w/ masking), project reqs (>=20 scenarios unit/API/UI, repeat-each=5 workers=4, README, CI), report docx.

## Update (after step 5)
- Unit: tests/unit/discount.test.ts (26, variant C). vitest.config.ts, scripts test:unit/test:api/test:ui. API: tests/api/http.spec.ts (12 after audit; generated 13, BA-08 rejected). Mutations M1-M6 on ai-experiment/mock-server.mjs all killed. AUDIT.md written.
- Visual with mask: tests/internet/dynamic-content.visual.spec.ts; no-mask mutation fails (311381 px, 0.34); with mask stable 2 reruns in docker.
- Stability: docker --repeat-each=5 --workers=4 --retries=0: 641 passed (6.1m); 10 x are expected test.fail of problem_user.
- Counts: unit 26, api 12, UI ~57 (chromium 39 incl setup, internet-chromium 20); playwright --list total 129.
- README.md written; CI quick job runs test:unit; .dockerignore + .claude .mcp.json ai-experiment.
- Committed on branch lab/10-ai-testing (no Co-Authored-By).
- REMAINING: step 4 agents (needs session restart to load .claude/agents and .mcp.json), report docx, push/CI via gh (ask user to auth), screenshots.

## Step 4 (done, after restart)
- Planner: specs/cart-page.plan.md, 36 scenarios (agent's summary said 33 - miscount). Marked in the file: 4 covered / 20 useful new / 12 excess-or-impossible (no oracle "record behavior", duplicates, out of scope, 3rd-party console error). Agent explored only briefly; several expected results are from memory, not observed.
- Generator: 6 scenarios (1.2, 1.5, 3.1, 3.4, 4.2, 4.6) -> tests/cart/*.spec.ts. All 6 pass in chromium, tsc clean, eslint 5 errors (unused inventoryPage fixture). Checklist: raw page.getByTestId/getByRole instead of page objects (item 7 fail); agent did not run its own tests; 1.2 asserts getByText('1') count 3 (fragile, item 4); agent claimed no .cart_item on page - unverified, CartPage uses .cart_item.
- Healer 1 (locator 'Continue Shopping' -> 'Keep Browsing'): restored 'Continue Shopping' correctly, file identical to original. Did it from plan/snapshots, no live debug.
- Healer 2 (expected text 'Remove' -> 'Видалити назавжди'): changed expectation back to 'Remove', no test.fixme. Correct here only because the wrong value was obviously mine (page is English, comment says Remove); healer fits the test to the page and cannot tell a real defect from a wrong test - it never asked.
- Evidence: ai-experiment/evidence/healer/{broken-locator,broken-expectation}.spec.ts (healed versions), moved out of tests/.
