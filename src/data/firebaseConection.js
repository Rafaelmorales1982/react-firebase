import {initializeApp} from 'firebase/app';
import {getFirestore} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';


const firebaseConfig = {
  apiKey: "AIzaSyCiL0dW5jC5_-qGW8K78SVMPQQi_Gl9-ho",
  authDomain: "estudo-bb200.firebaseapp.com",
  projectId: "estudo-bb200",
  storageBucket: "estudo-bb200.firebasestorage.app",
  messagingSenderId: "916437772278",
  appId: "1:916437772278:web:784919f32a8a8a14b489d7",
  measurementId: "G-L94LP7V0F8"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp)
export {db, auth};