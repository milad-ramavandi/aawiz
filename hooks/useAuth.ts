"use client"

import { AuthContext } from "@/context/AuthContext";
import { useContext } from "react";


const useAuth = () => {
  const authContext = useContext(AuthContext);
  if (!authContext) {
    throw new Error("useAuth should be use in AuthContextProvider"); 
  }
  return authContext
}

export default useAuth