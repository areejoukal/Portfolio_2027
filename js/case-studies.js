'use strict';
(function(){
  var root=document.documentElement;
  function setTheme(theme){root.setAttribute('data-theme',theme);try{localStorage.setItem('theme',theme);}catch(e){}var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute('content',theme==='dark'?'#0d0d0f':'#ffffff');}
  var btn=document.getElementById('cs-theme');
  if(btn)btn.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark');});
  document.querySelectorAll('[data-set-lang]').forEach(function(link){link.addEventListener('click',function(){try{localStorage.setItem('lang',link.getAttribute('data-set-lang'));}catch(e){}});});
})();
