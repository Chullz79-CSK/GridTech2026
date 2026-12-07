  // ===== Edit this one line: your Apps Script web app URL (ends in /exec) =====
  var EXEC_URL = 'https://script.google.com/macros/s/AKfycbyFdHqrTxq-Os7bj5obK4zd7gYNUDIF13L2lwDVPQ2RKc1lL1HT7z6gBWg1HrvO0NPLLg/exec';
  // ============================================================================

  // Pass ?page=agenda (speakers, vvip, presentation, venue, resources, register) through to the app.
  var page = new URLSearchParams(location.search).get('page') || location.hash.replace('#','');
  var src = EXEC_URL + (/^[a-z]+$/.test(page || '') ? (EXEC_URL.indexOf('?') < 0 ? '?' : '&') + 'page=' + page : '');
  var frame = document.getElementById('app');
  frame.src = src + (src.indexOf('?') < 0 ? '?' : '&') + 'embed=1';
  document.getElementById('direct').href = src;

  // Splash: stays at least 3.2 s, then fades once the portal says it is ready.
  var T0 = Date.now(), MIN = 3200, hidden = false, loaded = false;
  function hideSplash(){
    if (hidden) return; hidden = true;
    var el = document.getElementById('splash'); if (!el) return;
    setTimeout(function(){ el.classList.add('out'); setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 600); },
      Math.max(0, MIN - (Date.now() - T0)));
  }
  window.addEventListener('message', function(e){
    if (e.data === 'gridtech-ready' && /\.googleusercontent\.com$|^https:\/\/script\.google\.com$/.test(e.origin)) hideSplash();
  });
  // Fallbacks: an older deployment that sends no message, or a slow network.
  frame.addEventListener('load', function(){ loaded = true; setTimeout(hideSplash, 4000); });
  setTimeout(hideSplash, 12000);
  // If the portal hasn't loaded after 15 s (e.g. a sign-in page that refuses to load in a frame), offer a direct link.
  setTimeout(function(){ if (!loaded) document.getElementById('fallback').style.display = 'block'; }, 15000);
