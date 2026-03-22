import { useContext } from "react"   // ✅ curly braces
import ThemeContext from "../context/ThemeContext"

export default function Home() {

  const { dark } = useContext(ThemeContext)

  return (
    <div style={{
      background: dark ? "#1a1a1a" : "#ffffff",
      color:      dark ? "#ffffff" : "#000000",
      minHeight:  "100vh",
      padding:    "40px"
    }}>
      <h1>Welcome to Theme App!</h1>
      <p>This page changes between dark and light mode</p>
      <p>{dark ? "🌙 Dark Mode" : "☀️ Light Mode"}</p>  {/* ✅ */}
    </div>
  )
}