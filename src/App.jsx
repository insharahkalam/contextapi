
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import { useContext } from 'react'
import { themeCon } from './Context/ThemeContext'


const App = () => {
  const { theme } = useContext(themeCon)

  return (
    
      <section className={`h-[100vh] ${theme === 'light' ? 'bg-black text-white' : 'bg-white text-black'}`}>
        <Navbar />
        <Home />
      </section>
    
  )
}




export default App
