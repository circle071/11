// supjav_player.js
let body = $response.body || "";
if (body.indexOf("<head") !== -1) {
  const patch = `<script>(function(){
    try { window.open = function(){ return null; }; } catch(e) {}
    try { Window.prototype.open = function(){ return null; }; } catch(e) {}
    try {
      var oc = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function(){
        var t = (this.getAttribute('target') || '').toLowerCase();
        var h = this.getAttribute('href') || '';
        if (t === '_blank' || /^https?:\\/\\//i.test(h)) return;
        return oc.apply(this, arguments);
      };
    } catch(e) {}
    try {
      var kill = function(){
        document.querySelectorAll('div[style*="z-index:2147483647"]').forEach(function(d){
          if ((d.getAttribute('style') || '').indexOf('cursor:pointer') !== -1) d.remove();
        });
      };
      new MutationObserver(kill).observe(document.documentElement, { childList: true, subtree: true });
    } catch(e) {}
  })();<\/script>`;
  body = body.replace(/<head[^>]*>/i, function (m) { return m + patch; });
  $done({ body });
} else {
  $done({});
}
