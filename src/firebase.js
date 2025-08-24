
import { initializeApp } from "firebase/app";

//import { getAnalytics } from "firebase/analytics";

import { addDoc, getFirestore, collection } from "firebase/firestore";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword , getAuth, signOut } from "firebase/auth";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyDc-BDWs0Cv-lbiYcTdUTCQRmdf6VQX24A",
  authDomain: "netflix-clone-eaca1.firebaseapp.com",
  projectId: "netflix-clone-eaca1",
  storageBucket: "netflix-clone-eaca1.firebasestorage.app",
  messagingSenderId: "171364593050",
  appId: "1:171364593050:web:62d09e11dc1d77c51f9e23",
  measurementId: "G-X0Z9NE5XY0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try{
     const res = await createUserWithEmailAndPassword (auth, email, password);
     const user = res.user;

     await addDoc(collection(db, 'user'),{
        uid : user.uid,
        name,
        authProvider: 'local',
        email,
     });
    }catch (error){
     console.log(error);
     toast.error(error.code.split('/')[1].split('-').join(' '));
    }
};

const login = async (email, password) => {
 try{
  await signInWithEmailAndPassword(auth, email, password);
 }catch (error){
  console.log(error);
  toast.error(error.code.split('/')[1].split('-').join(' '));
 }
};

const logout = () => {
    signOut(auth);
};

export {auth, db, login, signup,logout};


