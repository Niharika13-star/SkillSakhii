import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAreirZIm-4hdB6SrBRlAF3y_gJlGCIb5A",
  authDomain: "jobportal-52a3d.firebaseapp.com",
  projectId: "jobportal-52a3d",
  storageBucket: "jobportal-52a3d.appspot.com",
  messagingSenderId: "766921463230",
  appId: "1:766921463230:web:2df5a008336b9e028cd5ef",
  measurementId: "G-FPWT3JYP4Y"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { db, auth, googleProvider };