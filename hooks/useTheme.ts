import { ThemeContext } from '@/context/ThemeContext'
import React, { useContext } from 'react'

const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme should be use in ThemeContextProvider")
  }
  return ctx
}

export default useTheme