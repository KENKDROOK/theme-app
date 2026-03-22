// Navbar.jsx
import {useContext} from "react"
import ThemeContext from "../context/ThemeContext"

export default function Navbar() {

  const { dark, toggleTheme } = useContext(ThemeContext)

  return (
    <nav style={{ background: dark ? "#000" : "#fff" }}>
      <h1>Theme App 🌙</h1>
      <button  onClick={toggleTheme}>{dark ? "☀️ Light" : "🌙 Dark"}</button>
      
    </nav>
  )
}
