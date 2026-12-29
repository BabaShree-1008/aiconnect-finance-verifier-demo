# AI Connect Finance Verifier Demo

A tiny public-ready demo built for TensorPass AI Connect. It pairs the AI Connect web-component chat (answers run on the visitor's own AI account) with a deterministic claim verifier: every finance number in an answer must match a source-log entry, or it is flagged.

## Run
1. Get a TensorPass site key: `npx @tensorpass/aiconnect site-key localhost` (or create one at plan.tensorpass.app/sites).
2. Replace `tpk_REPLACE_ME` in `index.html` with your public `tpk_...` site key.
3. `npm start`, then open http://localhost:4173 and use the chat popup (AI Wallet extension required for your own account).

## Test
`npm test` — verifies a grounded revenue claim passes and an invented cash figure is rejected with the expected value.

## Why
Finance agents fail silently: stale inputs, hallucinated citations, narrative-vs-number drift. This demo shows the smallest useful guardrail — provenance checking outside the model, so the log, not the prose, is the source of truth.

Built by Dr. Naresh Tiwari (GitHub: BabaShree-1008). Apache-2.0.
