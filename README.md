# autocodex simulate example

This project is intentionally outside `/Users/home/AutoCodex`.
Use it to validate both simulate mode and real Codex integration for `autocodex`.

## Suggested flow

1. Install dependencies:
   - `npm install`
2. Initialize autocodex runtime:
   - `node /Users/home/AutoCodex/packages/cli/dist/index.js init`
3. Run simulate mode:
   - `AUTOCODEX_SIMULATE=1 AUTOCODEX_SKIP_PR=1 node /Users/home/AutoCodex/packages/cli/dist/index.js run --issue /Users/home/AutoCodex/tests/fixtures/issues/bug.json --mode local`
4. Run real Codex mode (no simulate):
   - `AUTOCODEX_SKIP_PR=1 node /Users/home/AutoCodex/packages/cli/dist/index.js run --issue issues/bug.json --mode local`

`dangerouslyBypassSandbox` is enabled in `.autocodex/config.json` for this local validation fixture.
