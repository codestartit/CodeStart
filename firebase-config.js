// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBE_GbVSBcmthgALV19VxEuYRKxo_6Nhrk",
    authDomain: "codestart-d6037.firebaseapp.com",
    projectId: "codestart-d6037",
    storageBucket: "codestart-d6037.firebasestorage.app",
    messagingSenderId: "235562274331",
    appId: "1:235562274331:web:e310a8b722e409546572be",
    measurementId: "G-QG4D86GRDK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);