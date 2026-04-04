import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onValue, remove, set } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDAheWdYiiEBUHgbokK7kDPjMEEk7fngYQ",
    authDomain: "abhyaslabkeys.firebaseapp.com",
    databaseURL: "https://abhyaslabkeys-default-rtdb.firebaseio.com",
    projectId: "abhyaslabkeys",
    storageBucket: "abhyaslabkeys.firebasestorage.app",
    messagingSenderId: "782150849318",
    appId: "1:782150849318:web:5eaea4cec185abdbc567e7"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dbRef = ref(db, 'notifications');

export { db, dbRef, push, onValue, remove, set, ref };
