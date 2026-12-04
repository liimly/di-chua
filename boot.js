(function(root){
 let loading=false;
 function load(intent){
  if(root.TempleGame){if(intent==='guest')root.TempleGame.enterGuest();return;}
  if(loading)return;loading=true;const s=document.createElement('script');s.src='app.js';
  s.onload=()=>{if(intent==='guest')root.TempleGame.enterGuest();else if(root.location.hash==='#tiep-tuc'&&root.TempleStorage.auth.user)root.TempleGame.enter();if(root.location.hash)root.history.replaceState(null,'',root.location.pathname);};
  s.onerror=()=>{loading=false;document.getElementById('save-status').textContent='Chưa tải được game. Hãy tải lại trang.';};document.body.append(s);
 }
 root.TempleBoot={load};(async()=>{await root.TempleStorage.prepare();if(root.TempleAuth.init())load();})();
})(window);
