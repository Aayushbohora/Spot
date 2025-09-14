import { initializeApp } from "https://www.gstatic.com/firebasejs/10.6.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.6.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyCVGR4wq9PDic9Q9LnVNfmjGmbLShI7r7M",
    authDomain: "camclass-ef10e.firebaseapp.com",
    projectId: "camclass-ef10e",
    storageBucket: "camclass-ef10e.firebasestorage.app",
    messagingSenderId: "797919776212",
    appId: "1:797919776212:web:f96fcfd4b60342b66a9a41"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs, query, orderBy, serverTimestamp };
