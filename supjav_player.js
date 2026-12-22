// supjav_player.js
// Quantumult X script-response-body: injects into each matching HTML document.
// Add every cross-origin player/embed hostname to QX MITM and this rewrite rule too.
let body = $response.body || "";
if (typeof body === "string" && /<head\b/i.test(body)) {
  const patch = '<script>(function(){' +
    'try { window.open = function(){ return null; }; } catch(e) {}' +
    'try { Window.prototype.open = function(){ return null; }; } catch(e) {}' +
    'function isBlockedAdURL(url){' +
      'try {' +
        'var host = new URL(url, location.href).hostname.toLowerCase();' +
        'return host === "cacklegrievingtank.com" || host.endsWith(".cacklegrievingtank.com");' +
      '} catch(e) { return false; }' +
    '}' +
    'function stopNewTab(e){' +
      'var el = e.target;' +
      'if (el && el.nodeType !== 1) el = el.parentElement;' +
      'var a = el && el.closest ? el.closest("a") : null;' +
      'var form = el && el.closest ? el.closest("form") : null;' +
      'var target = ((a && a.getAttribute("target")) || (form && form.getAttribute("target")) || "").toLowerCase();' +
      'if (target === "_blank" || (a && isBlockedAdURL(a.href))) {' +
        'e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();' +
      '}' +
    '}' +
    'document.addEventListener("click", stopNewTab, true);' +
    'document.addEventListener("auxclick", stopNewTab, true);' +
    'document.addEventListener("submit", function(e){' +
      'var form = e.target;' +
      'if (form && (form.target || "").toLowerCase() === "_blank") {' +
        'e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();' +
      '}' +
    '}, true);' +
    'function removeKnownOverlay(){' +
      'document.querySelectorAll("div[style]").forEach(function(d){' +
        'var s = d.style;' +
        'if (s && s.zIndex === "2147483647" && s.cursor === "pointer") d.remove();' +
      '});' +
    '}' +
    'try { removeKnownOverlay(); new MutationObserver(removeKnownOverlay).observe(document.documentElement, {childList:true,subtree:true}); } catch(e) {}' +
  '})();</script>';
  body = body.replace(/<head\b[^>]*>/i, function (m) { return m + patch; });
  $done({ body });
} else {
  $done({});
}
