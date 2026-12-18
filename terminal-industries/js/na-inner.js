(function(){
  function init(){
    var btn=document.querySelector('.toggle-mobile-menu-button');
    var menu=document.querySelector('.mobile-menu');
    function closeMenu(){
      if(!menu) return;
      menu.classList.remove('is-open');
      if(btn){ btn.classList.remove('active'); btn.setAttribute('aria-expanded','false'); }
      document.body.style.overflow='';
    }
    if(btn&&menu){
      btn.addEventListener('click',function(){
        var open=menu.classList.toggle('is-open');
        btn.classList.toggle('active',open);
        btn.setAttribute('aria-expanded',open?'true':'false');
        document.body.style.overflow=open?'hidden':'';
      });
      menu.addEventListener('click',function(e){
        if(e.target===menu || (e.target.classList&&e.target.classList.contains('mobile-menu-overlay'))) closeMenu();
        if(e.target.closest&&e.target.closest('a')) closeMenu();
      });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeMenu(); });
    }
    var map={Solutions:'solutions.html',Products:'product.html',Resources:'news.html'};
    document.querySelectorAll('.nav-dropdown-trigger').forEach(function(b){
      var t=(b.textContent||'').replace(/\s+/g,' ').trim();
      if(map[t]){
        b.style.cursor='pointer';
        b.addEventListener('click',function(){ window.location.href=map[t]; });
      }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
