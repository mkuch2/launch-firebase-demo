// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8n_RyjIpNd-kKDERS6hQAlQCWMhk99O4",
  authDomain: "launch-firebase-demo.firebaseapp.com",
  projectId: "launch-firebase-demo",
  storageBucket: "launch-firebase-demo.firebasestorage.app",
  messagingSenderId: "220714092540",
  appId: "1:220714092540:web:387ebdbd4e7a8c16f4d479",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
