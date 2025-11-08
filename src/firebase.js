
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAMx0PfVQdQonrUkJyjiRuJSsh-q9_Ppes",
  authDomain: "booktracker-564a0.firebaseapp.com",
  projectId: "booktracker-564a0",
  storageBucket: "booktracker-564a0.appspot.com",
  messagingSenderId: "983757214780",
  appId: "1:983757214780:web:8c8edf3921e3b3e921df39"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);


export { app, auth, db };