
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyD_ErjnuSJ3jYHpRcHxFjYNTlP1npUYbE4",
  authDomain: "ppm-projekti-f2326.firebaseapp.com",
  projectId: "ppm-projekti-f2326",
  storageBucket: "ppm-projekti-f2326.firebasestorage.app",
  messagingSenderId: "281233211652",
  appId: "1:281233211652:web:1200412162c3f22dbdd051",
  measurementId: "G-QWW0EEDW29"
};



const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
