importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyB0gm81jwRZRI1nzfjBUP7GOuhHDUMBWiA",
  authDomain: "manajemen-dana-rsg.firebaseapp.com",
  projectId: "manajemen-dana-rsg",
  storageBucket: "manajemen-dana-rsg.firebasestorage.app",
  messagingSenderId: "135167129641",
  appId: "1:135167129641:web:a4224e729e6ef59ae78438"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(function(payload){
  self.registration.showNotification(payload.notification.title || 'REIGN SHADOW GIANT', {
    body: payload.notification.body || 'Ada dana masuk baru!',
    icon: 'gojo.png'
  });
});
