import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBU1g9ChOiDf6pnnMvuli6Sdc6wZQD8szM",
  authDomain: "todolist-cec23.firebaseapp.com",
  projectId: "todolist-cec23",
  storageBucket: "todolist-cec23.firebasestorage.app",
  messagingSenderId: "575891353180",
  appId: "1:575891353180:web:148378df6a37a8f087c099",
  measurementId: "G-30H0JQ21KE",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
