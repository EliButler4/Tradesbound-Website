// importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
// importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging.js');


firebase.initializeApp({
        apiKey: "AIzaSyDBNUgCro5gzJ1d6Jo0rrlbshRcC-2nMvg",
        authDomain: "tradesbound-2da89.firebaseapp.com",
        projectId: "tradesbound-2da89",
        storageBucket: "tradesbound-2da89.firebasestorage.app",
        messagingSenderId: "230798886910",
        appId: "1:230798886910:web:009f59b947ef07e7a562af",
        measurementId: "G-RQXKLX79B3"
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
 
  // Customize notification here
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.image
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});