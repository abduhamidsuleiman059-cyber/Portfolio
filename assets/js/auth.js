import { auth, firebaseReady } from './firebase-config.js';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

(function(){
  const overlay = document.getElementById('authOverlay');
  if(!overlay) return;

  const signinForm = overlay.querySelector('[data-form="signin"]');
  const registerForm = overlay.querySelector('[data-form="register"]');
  const googleBtns = overlay.querySelectorAll('[data-google-signin]');
  const toast = document.getElementById('toast');
  const provider = new GoogleAuthProvider();
  let toastTimer;

  function showToast(message, isError){
    if(!toast) return;
    toast.innerHTML = (isError ? '<i class="fa-solid fa-circle-exclamation"></i> ' : '<i class="fa-solid fa-circle-check"></i> ') + message;
    toast.classList.toggle('toast-error', !!isError);
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 3600);
  }

  function closeModalSoon(){
    setTimeout(function(){ if(window.__closeAuthModal) window.__closeAuthModal(); }, 700);
  }

  function notConfiguredNotice(){
    showToast('Firebase bado haijawekwa (angalia assets/js/firebase-config.js).', true);
  }

  function friendlyError(err){
    const map = {
      'auth/invalid-email': 'That email address looks invalid.',
      'auth/user-not-found': 'No account found with that email — try Register instead.',
      'auth/wrong-password': 'Incorrect password.',
      'auth/invalid-credential': 'Incorrect email or password.',
      'auth/email-already-in-use': 'That email already has an account — try Sign In instead.',
      'auth/weak-password': 'Password should be at least 6 characters.',
      'auth/popup-closed-by-user': 'Google sign-in was closed before finishing.'
    };
    return map[err && err.code] || 'Something went wrong. Please try again.';
  }

  function setLoading(form, loading){
    const btn = form.querySelector('button[type="submit"]');
    if(!btn) return;
    btn.disabled = loading;
    btn.dataset.label = btn.dataset.label || btn.textContent;
    btn.textContent = loading ? 'Please wait…' : btn.dataset.label;
  }

  if(signinForm){
    signinForm.addEventListener('submit', function(e){
      e.preventDefault();
      if(!firebaseReady){ notConfiguredNotice(); return; }
      const email = signinForm.querySelector('input[type="email"]').value.trim();
      const pass = signinForm.querySelector('input[type="password"]').value;
      setLoading(signinForm, true);
      signInWithEmailAndPassword(auth, email, pass)
        .then(function(){ showToast("Signed in — welcome back!"); closeModalSoon(); })
        .catch(function(err){ showToast(friendlyError(err), true); })
        .finally(function(){ setLoading(signinForm, false); });
    });
  }

  if(registerForm){
    registerForm.addEventListener('submit', function(e){
      e.preventDefault();
      if(!firebaseReady){ notConfiguredNotice(); return; }
      const name = registerForm.querySelector('input[type="text"]').value.trim();
      const email = registerForm.querySelector('input[type="email"]').value.trim();
      const pass = registerForm.querySelector('input[type="password"]').value;
      setLoading(registerForm, true);
      createUserWithEmailAndPassword(auth, email, pass)
        .then(function(cred){ return updateProfile(cred.user, { displayName: name }); })
        .then(function(){ showToast("Account created — welcome, " + name.split(' ')[0] + "!"); closeModalSoon(); })
        .catch(function(err){ showToast(friendlyError(err), true); })
        .finally(function(){ setLoading(registerForm, false); });
    });
  }

  googleBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      if(!firebaseReady){ notConfiguredNotice(); return; }
      signInWithPopup(auth, provider)
        .then(function(){ showToast("Signed in with Google!"); closeModalSoon(); })
        .catch(function(err){ showToast(friendlyError(err), true); });
    });
  });

  window.__signOutUser = function(){
    if(firebaseReady) signOut(auth);
  };

  if(firebaseReady){
    onAuthStateChanged(auth, function(user){
      const isLoggedIn = !!user;
      const accountBtns = document.querySelectorAll('[data-open-auth]');
      accountBtns.forEach(function(btn){
        btn.classList.toggle('is-signed-in', isLoggedIn);
        btn.setAttribute('aria-label', isLoggedIn ? ('Account — ' + (user.displayName || user.email)) : 'Account');

        const slot = btn.classList.contains('avatar-btn') ? btn : btn.querySelector('.bn-avatar');
        if(!slot) return;
        if(isLoggedIn && user.photoURL){
          slot.innerHTML = '<img src="' + user.photoURL + '" alt="">';
        }else if(isLoggedIn){
          const initial = (user.displayName || user.email || '?').trim().charAt(0).toUpperCase();
          slot.innerHTML = '<span style="font-weight:700;font-size:13px;">' + initial + '</span>';
        }else{
          slot.innerHTML = '<i class="fa-solid fa-user"></i>';
        }
      });
    });
  }
})();