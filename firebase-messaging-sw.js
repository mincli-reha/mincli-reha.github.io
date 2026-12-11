// スマホへの通知を受け取る係（Service Worker）。GitHub の一番上（index.html と同じ場所）に置く。
// 通知が届いたら表示し、押されたら Manabili を開く（表示と開く処理は Firebase がする）。
// 下の値は公開してよいもの（入口ページの index.html と同じ）。
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyBCj0LiB0OM4MyWlR11-JJ7RmkvMYZmlFI',
  authDomain: 'manabili-push.firebaseapp.com',
  projectId: 'manabili-push',
  storageBucket: 'manabili-push.firebasestorage.app',
  messagingSenderId: '26260840611',
  appId: '1:26260840611:web:08abc4c25bc9f9223e9f16'
});
firebase.messaging();
