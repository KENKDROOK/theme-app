// App.jsx

import {ThemeProvider} from "./context/ThemeContext"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"

export default function App() {
  return (
    <ThemeProvider>
      <Navbar/>
      <Home/>
    </ThemeProvider>

  )
}
