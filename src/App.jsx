import { useState } from 'react'
import Navbar from './Component/Navbar/Navbar'
import About from "./Component/About/About"
import Skills from './Component/Skills/Skills'
import Work from "./Component/work/Work"


import Footer from './Component/footer/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <About/>
    <Skills/>
    <Work/>
   




     <Footer/>
    </>
  )
}

export default App
