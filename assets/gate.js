/* Password gate shared by every page. Load it in <head> WITHOUT defer so the page
   is hidden before anything is drawn. Once the password is entered it is
   remembered for the rest of the browser session, so it is asked only once. */
(function () {
  var HASH = "cb91409e37b7d68879a856ba38c6a048e131bad1bdbb6908ff46203cfc507244"; // SHA-256 of the password
  var KEY = "site-unlocked";

  function isUnlocked() {
    try { if (sessionStorage.getItem(KEY) === HASH) return true; } catch (e) {}
    return document.cookie.split("; ").indexOf(KEY + "=" + HASH) !== -1;
  }
  function remember() {
    try { sessionStorage.setItem(KEY, HASH); } catch (e) {}
    // Session cookie (no expiry): shared by all pages and tabs, cleared when the browser closes.
    document.cookie = KEY + "=" + HASH + "; path=/; SameSite=Lax";
  }
  if (isUnlocked()) { remember(); return; }

  var root = document.documentElement;
  root.classList.add("locked");
  var style = document.createElement("style");
  style.textContent =
    "html.locked body > :not(#gate) { display: none !important; }" +
    "#gate { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; background: var(--bg, #fbfaff); z-index: 9999; }" +
    "#gate form { display: flex; flex-direction: column; gap: .75rem; padding: 2rem; background: var(--panel, #fff); border: 1px solid var(--rule, #e7e2f3); border-radius: var(--r-lg, 20px); box-shadow: var(--shadow); font-family: var(--ui, sans-serif); color: var(--ink, #221c35); min-width: 16rem; }" +
    "#gate input, #gate button { font: inherit; padding: .5rem .75rem; border-radius: var(--r-md, 14px); border: 1px solid var(--rule, #e7e2f3); }" +
    "#gate button { background: var(--lavender, #5e44a8); color: var(--panel, #fff); border: none; cursor: pointer; }" +
    "#gate .err { color: var(--pink, #b8306f); min-height: 1.2em; margin: 0; font-size: .9em; }";
  document.head.appendChild(style);

  async function sha256(t) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var gate = document.createElement("div");
    gate.id = "gate";
    gate.innerHTML =
      '<form autocomplete="off">' +
      '<label for="gate-pw">Enter password</label>' +
      '<input id="gate-pw" type="password" inputmode="numeric">' +
      '<button type="submit">Enter</button>' +
      '<p class="err" id="gate-err"></p>' +
      "</form>";
    document.body.prepend(gate);
    var input = gate.querySelector("input");
    input.focus();
    gate.querySelector("form").addEventListener("submit", async function (e) {
      e.preventDefault();
      if (await sha256(input.value) === HASH) {
        remember();
        gate.remove();
        root.classList.remove("locked");
      } else {
        gate.querySelector(".err").textContent = "Incorrect password";
        input.value = "";
        input.focus();
      }
    });
  });
})();
