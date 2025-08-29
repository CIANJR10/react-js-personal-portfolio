// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey:"AIzaSyBEqre9i9VZdWlnSbA4wcy9Fpi66qhX6aM",
  authDomain:"react-js-personal-portfolio.firebaseapp.com",
  projectId:"react-js-personal-portfolio",
  storageBucket:"react-js-personal-portfolio.appspot.com",
  messagingSenderId:"1234567890",
  appId:"1:1234567890:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
