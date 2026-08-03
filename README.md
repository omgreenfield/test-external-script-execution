# test-external-script-execution

A **benign security-testing fixture**. It exists to prove, during authorized testing, that a page which
renders attacker-controlled HTML will execute an **external** `<script src>` — the payload a
Content-Security-Policy with a bare `https:` scheme-source in `script-src` fails to stop (a per-request
nonce blocks inline `onerror`/`<script>`, but not an external host).

## What this is

- [`x.js`](./x.js) — when loaded, sets `window.__XSS_PROOF__`, stamps `data-xss-proof="executed"` on
  `<html>`, logs `[XSS-PROOF]` to the console, and draws a fixed red banner. That is the whole payload.

## What this is NOT

- It does **not** exfiltrate data. It reports only the *length* of any script-readable cookies (to
  demonstrate same-origin reachability), never their contents, and it sends nothing anywhere.
- It is not obfuscated and has no network calls.

## Why an external origin is needed

Served over HTTPS via GitHub Pages at:

```
https://omgreenfield.github.io/test-external-script-execution/x.js
```

An application whose `script-src` allows a bare `https:` will load and run this from any HTTPS origin, so an
injected `<script src="https://omgreenfield.github.io/test-external-script-execution/x.js">` executes. Serving
the same file from `raw.githubusercontent.com` would NOT work (it is sent as `text/plain` with
`nosniff`), which is why Pages is used.

Created for an internal Fleetio XSS review. Safe to delete once that work is closed.
