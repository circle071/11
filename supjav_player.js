// supjav_player.js
let body = $response.body || "";
if (body.indexOf("<head") !== -1) {
  const patch = '<script>(function(){try{window.open=function(){return null;};}catch(e){}})();<\/script>';
  body = body.replace(/<head[^>]*>/i, function (m) { return m + patch; });
  $done({ body });
} else {
  $done({});
}
