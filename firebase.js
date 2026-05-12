import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB5HloxhaGBNhzGYKeKRcxtroxDblYzj-Q",
  authDomain: "nh-banquet-booking.firebaseapp.com",
  projectId: "nh-banquet-booking",
  storageBucket: "nh-banquet-booking.firebasestorage.app",
  messagingSenderId: "158204718619",
  appId: "1:158204718619:web:d1e0ef3a575dba598a92be",
  measurementId: "G-TFNM4VBTFP"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };