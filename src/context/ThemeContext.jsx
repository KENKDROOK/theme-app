// ThemeContext.jsx
import {createContext, useState} from "react"

// ✅ Step 1 — CREATE context
 const ThemeContext = createContext()

// ✅ Step 2 — CREATE provider function
export function ThemeProvider({ children }) {

  // ✅ useState → dark mode (default false)
   const [dark, setDark] = useState(false)

  // ✅ toggleTheme function → flips dark true/false
  const toggleTheme = () => setDark(!dark)

  return (<ThemeContext.Provider value={{ dark, toggleTheme }}>{children}</ThemeContext.Provider>
  

)}

 export default ThemeContext
