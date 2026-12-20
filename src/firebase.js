
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCapVxNDzVF_uh19LPAmlhUSEYSC-zPgBs",
  authDomain: "zynora-93e5f.firebaseapp.com",
  projectId: "zynora-93e5f",
  storageBucket: "zynora-93e5f.firebasestorage.app",
  messagingSenderId: "309553604299",
  appId: "1:309553604299:web:2d74f44db67e3858e0dd4e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
