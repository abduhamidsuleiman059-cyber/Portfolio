// Mobile nav toggle
(function(){
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if(!toggle || !mobileNav) return;

  toggle.addEventListener('click', function(){
    const isOpen = mobileNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });

  mobileNav.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click', function(){
      mobileNav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
})();

// Auth modal: open/close, tab switch, password show/hide, demo submit
(function(){
  const overlay = document.getElementById('authOverlay');
  if(!overlay) return;

  const openBtns = document.querySelectorAll('[data-open-auth]');
  const closeBtn = document.getElementById('authClose');
  const tabs = overlay.querySelectorAll('.tab-btn');
  const forms = overlay.querySelectorAll('.auth-form');
  const toast = document.getElementById('toast');
  let toastTimer;

  function openModal(){
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  openBtns.forEach(function(btn){ btn.addEventListener('click', openModal); });
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', function(e){
    if(e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){ t.classList.remove('active'); });
      tab.classList.add('active');
      const target = tab.getAttribute('data-tab');
      forms.forEach(function(form){
        form.hidden = form.getAttribute('data-form') !== target;
      });
    });
  });

  overlay.querySelectorAll('.toggle-pass').forEach(function(btn){
    btn.addEventListener('click', function(){
      const input = btn.previousElementSibling;
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      btn.innerHTML = showing ? '<i class="fa-solid fa-eye"></i>' : '<i class="fa-solid fa-eye-slash"></i>';
    });
  });

  function showToast(message){
    if(!toast) return;
    toast.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 3200);
  }

  forms.forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      showToast('This is a UI demo — no data is stored.');
      setTimeout(closeModal, 900);
    });
  });
})();

// Contact form: build a mailto: link from the fields and open the mail client
(function(){
  const form = document.getElementById('contactForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = form.querySelector('#contactName').value.trim();
    const email = form.querySelector('#contactEmail').value.trim();
    const message = form.querySelector('#contactMessage').value.trim();

    const subject = encodeURIComponent('New project inquiry from ' + name);
    const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
    window.location.href = 'mailto:abduhamidsuleiman059@gmail.com?subject=' + subject + '&body=' + body;
  });
})();