(function(){
  function lockLinks(){
    document.querySelectorAll('a[href]').forEach(function(a){
      var h=a.getAttribute('href')||'';
      if(h.charAt(0)==='#') return;
      if(h!=='/') a.setAttribute('href','/');
      a.removeAttribute('target');
    });
  }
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
    lockLinks();
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a');
    if(!a) return;
    var h=a.getAttribute('href')||'';
    if(h!=='/' && h.charAt(0)!=='#'){ e.preventDefault(); window.location.href='/'; }
  },true);
  document.addEventListener('auxclick',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a');
    if(!a) return;
    var h=a.getAttribute('href')||'';
    if(h!=='/' && h.charAt(0)!=='#') e.preventDefault();
  },true);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  window.addEventListener('load',lockLinks);
})();
