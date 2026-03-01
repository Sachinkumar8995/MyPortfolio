import React, { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Home from './section/Home'
import About from './section/About'
import Skills from './section/Skills'
import Project from './section/Project'
import Experience from './section/Experience'
import Testimonials from './section/Testimonials'
import Contact from './section/Contact'
import Footer from './section/Footer'
import ParticlesBackground from './component/ParticlesBackground'
import CustomCursor from './component/CustomCursor'
import IntroAnimation from './component/IntroAnimation'

const App = () => {
  const [introDone, setIntroDone] = useState(false);
  return (
    <>
    {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}

    {introDone && (
    <div className='relative gradient text-white'>
      <ParticlesBackground />
      <CustomCursor />
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Project />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
    )}
    </>

  )
}

export default App
