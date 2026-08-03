/*
 * x.js — benign external-script proof-of-execution.
 *
 * Purpose: authorized XSS reproduction. If a page renders attacker-controlled
 * HTML that includes <script src=".../x.js">, this file running proves the
 * injected element executed in the page's origin. It does NOT exfiltrate data.
 *
 * Signals it sets (all locally observable, nothing sent anywhere):
 *   - window.__XSS_PROOF__      : structured proof object
 *   - <html data-xss-proof>     : attribute flag, easy to assert from a DOM read
 *   - console.log("[XSS-PROOF]"): visible in the console
 *   - a fixed red banner        : visible in a screenshot
 */
(function () {
  var proof = {
    executed: true,
    scriptOrigin: (document.currentScript && document.currentScript.src) || 'unknown',
    pageOrigin: window.location.origin,
    pageHref: window.location.href,
    // Same-origin DOM access demonstration. We report only the LENGTH of any
    // non-HttpOnly cookies to show reachability — never the contents.
    readableCookieChars: (document.cookie || '').length,
    at: new Date().toISOString()
  }

  window.__XSS_PROOF__ = proof
  try {
    document.documentElement.setAttribute('data-xss-proof', 'executed')
  } catch (e) {}

  // eslint-disable-next-line no-console
  console.log('[XSS-PROOF] external script executed', proof)

  function banner() {
    if (document.getElementById('xss-proof-banner')) return
    var el = document.createElement('div')
    el.id = 'xss-proof-banner'
    el.textContent =
      'EXTERNAL SCRIPT EXECUTED — XSS PROOF · origin=' +
      proof.scriptOrigin +
      ' · page=' +
      proof.pageOrigin
    el.setAttribute(
      'style',
      [
        'position:fixed',
        'top:0',
        'left:0',
        'right:0',
        'z-index:2147483647',
        'background:#c1121f',
        'color:#fff',
        'font:700 14px/1.4 system-ui,sans-serif',
        'padding:10px 14px',
        'text-align:center',
        'letter-spacing:.02em'
      ].join(';')
    )
    document.body.appendChild(el)
  }

  if (document.body) {
    banner()
  } else {
    document.addEventListener('DOMContentLoaded', banner)
  }
})()
