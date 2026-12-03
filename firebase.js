// Firebase setup for Art Gallery (Realtime Database stores artwork as data-URL text).
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getDatabase, ref, get, set, push } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js';
import { getAuth, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAR0hv4NFLBCwXkHnOEgEjJ8ZPqhx1udKo',
  authDomain: 'artgallery-427a4.firebaseapp.com',
  databaseURL: 'https://artgallery-427a4-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'artgallery-427a4',
  storageBucket: 'artgallery-427a4.firebasestorage.app',
  messagingSenderId: '1089466181792',
  appId: '1:1089466181792:web:ca2536dc0c8ffd28bf81c5',
  measurementId: 'G-BEX5KL87DZ'
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
export { ref, get, set, push, signInWithEmailAndPassword, signOut };
