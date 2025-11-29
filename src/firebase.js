

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {createUserWithEmailAndPassword,getAuth,signInWithEmailAndPassword,signOut} from "firebase/auth";
import {addDoc,collection,getFirestore} from "firebase/firestore"


const firebaseConfig = {
  apiKey: "AIzaSyBFQQTELanl-mDdr3u3SaWWPVrojK_iYI0",
  authDomain: "netflix-clone1-80b11.firebaseapp.com",
  projectId: "netflix-clone1-80b11",
  storageBucket: "netflix-clone1-80b11.firebasestorage.app",
  messagingSenderId: "959871808284",
  appId: "1:959871808284:web:65b9d54386c173bd61c0d9",
  measurementId: "G-FC0X078HQG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name,email,password)=>{
      try {
       const res = await createUserWithEmailAndPassword(auth, email,password)
       const user = res.user;
       await addDoc(collection(db, 'user'),{
        uid:user.uid,
        name,
        authProvider: "local",
        email,
       });
      } catch (error) {
        console.log(error);
        alert(error);
      }
}

const login = async(email,password)=>{
    try {
       await signInWithEmailAndPassword(auth, email,password)
    } catch (error) {
       console.log(error)
       alert(error) 
    }
}


const logout = ()=>{
    signOut(auth)
}


export {auth, db, login, signUp, logout}


