/* Theme switch: normal site <-> Retro Desktop.
   - Adds a small "Retro Desktop" button to every normal page.
   - Remembers the choice; the home page opens the desktop if it was last chosen.
   - Does nothing when a page is shown inside a desktop window (an iframe). */
(function () {
  'use strict';
  var KEY = 's90.theme';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } }

  var framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (framed) return;

  var isHome = /\/(index\.html)?$/.test(location.pathname);
  if (isHome && get() === 'retro' && !/[?&]classic\b/.test(location.search)) {
    location.replace('desktop.html');
    return;
  }

  function addButton() {
    if (document.getElementById('theme-pill')) return;
    var css = document.createElement('style');
    css.textContent =
      '#theme-pill{position:fixed;left:14px;bottom:14px;z-index:9999;display:flex;align-items:center;gap:6px;' +
      'padding:6px 12px;background:#c0c0c0;color:#000;font:700 12px Tahoma,Verdana,Arial,sans-serif;cursor:pointer;' +
      'border:2px solid;border-color:#fff #000 #000 #fff;box-shadow:inset -1px -1px #808080,2px 3px 0 rgba(0,0,0,.35);text-decoration:none}' +
      '#theme-pill:active{border-color:#000 #fff #fff #000}#theme-pill:focus-visible{outline:2px dotted #000;outline-offset:2px}' +
      /* on phones it sits under the footer instead of floating over the footer links */
      '@media (max-width:700px){#theme-pill{position:static;margin:14px auto;width:max-content}}';
    document.head.appendChild(css);
    var a = document.createElement('a');
    a.id = 'theme-pill';
    a.href = 'desktop.html';
    a.setAttribute('aria-label', 'Switch to the Retro Desktop theme');
    a.innerHTML = '<span aria-hidden="true">🪟</span><span>Retro Desktop</span>';
    a.addEventListener('click', function () { set('retro'); });
    document.body.appendChild(a);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
  else addButton();
})();
