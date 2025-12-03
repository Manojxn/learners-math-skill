import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { get, getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAeVo_go6dJoidki5fFi7nL1nMk14cIFxk",
    authDomain: "learners-eaaed.firebaseapp.com",
    projectId: "learners-eaaed",
    storageBucket: "learners-eaaed.firebasestorage.app",
    messagingSenderId: "55493329126",
    appId: "1:55493329126:web:1283edc736496031347b27",
    measurementId: "G-XK2H812D3P"
  };


const app = initializeApp(firebaseConfig);
export const firebaseDatabase = getDatabase(app);
export const auth = getAuth(app);
