import { useState } from 'react'
import Education from"./Component/Education/Education.jsx"
import About from "./Component/About/About.jsx"
import Contact from "./Component/Contact/Contact.jsx"
// import Experince from"./Component/Experince/Experince.jsx"
import Footer from"./Component/footer/Footer.jsx"
import Navbar from "./Component/Navbar/Navbar.jsx"
import Skills from"./Component/Skills/Skills.jsx"
import Work from "./Component/work/Work.jsx"
import './App.css'
import BlurBob from './BlurBob.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='bg-[#050414]'>
<BlurBob position={{ top: '35%', left: '20%' }} size={{ width: '30%', height: '40%' }} />

      <div className='absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'> </div>
        
     <div className='relative pt-20'>
      <Navbar/>
      <About/>
      <Skills/>
      {/* <Experince/> */}
      <Work/>
      <Education/>
      <Contact/>
      <Footer/>
     </div>
      </div> 
    </>
  )
}

export default App
