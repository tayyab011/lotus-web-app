 import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase/firebase.init';
 

 export const AuthContext =createContext()
 const AuthProvider = ({children}) => {
    const [loading,setLoading]=useState(true)
    const [user,setUser]=useState(null)
const googleProvider = new GoogleAuthProvider();
const registers = (email, password) => {
   setLoading(false);
  return createUserWithEmailAndPassword(auth, email, password);
};

const gglesignin = () => {
  
  return signInWithPopup(auth, googleProvider);
  
};
const logout=()=>{
    return signOut(auth)
}
useEffect(()=>{
  const hello =   onAuthStateChanged(auth,(currentuser)=>{
     setUser(currentuser);
     setLoading(false)
 
    })
   return () => {
     hello();
   };
},[])

const UpdateUser=(data)=>{
   setLoading(false);
 return updateProfile(auth.currentUser, data);
}

const loginUser = (email, password) => {
  setLoading(false)
  return signInWithEmailAndPassword(auth, email, password);
};

const forgetpass=(email)=>{
  return sendPasswordResetEmail(auth, email);
}
    const data = {
      registers,
      UpdateUser,
      setUser,
      user,
      gglesignin,
      logout,
      loginUser,
      forgetpass,
      loading,
    };
    return <AuthContext value={data}>
        {children}
        
        </AuthContext>;
 };
 
 export default AuthProvider;