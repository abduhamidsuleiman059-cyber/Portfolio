// Theme toggle: White (default) <-> Black
// The very first coat of color (data-theme attribute) is set by a tiny
// inline snippet in <head> before this file loads, so there is no flash.
// This file only wires up the toggle button + keeps it in sync.
(function(){
  var STORAGE_KEY = 'ah-theme';
  var root = document.documentElement;

  function currentTheme(){
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function paintToggleIcons(theme){
    document.querySelectorAll('[data-theme-toggle]').forEach(function(btn){
      var icon = btn.querySelector('i');
      if(!icon) return;
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  function setTheme(theme, persist){
    root.setAttribute('data-theme', theme);
    if(persist){
      try{ localStorage.setItem(STORAGE_KEY, theme); }catch(e){}
    }
    paintToggleIcons(theme);
  }

  document.addEventListener('DOMContentLoaded', function(){
    paintToggleIcons(currentTheme());

    document.querySelectorAll('[data-theme-toggle]').forEach(function(btn){
      btn.addEventListener('click', function(){
        setTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
      });
    });
  });
})();