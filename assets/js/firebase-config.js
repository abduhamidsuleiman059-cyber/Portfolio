// ============================================================
// PASTE YOUR FIREBASE CONFIG BELOW
// ============================================================
// 1. Go to https://console.firebase.google.com -> create a new project
//    (e.g. "abdu-portfolio").
// 2. In the project: Build > Authentication > Get started >
//    enable "Email/Password" AND "Google" sign-in providers.
// 3. Project settings (gear icon) > General > "Your apps" > Web (</>)
//    icon > register an app > copy the firebaseConfig object it gives
//    you and paste its values into the object below.
// 4. Project settings > Authentication > Settings > Authorized domains
//    > add: abduhamidsuleiman059-cyber.github.io
//
// Until you do this, the site still works fine — Sign In / Register /
// Continue with Google will just show a "not set up yet" message
// instead of crashing.
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "PASTE_API_KEY_HERE",
  authDomain: "PASTE_AUTH_DOMAIN_HERE",
  projectId: "PASTE_PROJECT_ID_HERE",
  storageBucket: "PASTE_STORAGE_BUCKET_HERE",
  messagingSenderId: "PASTE_SENDER_ID_HERE",
  appId: "PASTE_APP_ID_HERE"
};

export let auth = null;
export let firebaseReady = false;

try{
  if(firebaseConfig.apiKey && firebaseConfig.apiKey.indexOf('PASTE_') !== 0){
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    firebaseReady = true;
  }
}catch(err){
  console.warn('Firebase not configured yet:', err.message);
}