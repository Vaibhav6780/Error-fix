import { useState } from 'react'
import './App.css'
import Navbar from './components/layout/Navbar.jsx';
import Footer from'./components/layout/Footer.jsx';
import HeroReal from './components/layout/HeroReal.jsx';
import About from'./components/layout/About.jsx';
import Blogs from'./components/layout/Blogs.jsx';
import Contact from'./components/layout/Contact.jsx';

function App() {

  return (
    <>
   <Navbar/>
   <HeroReal/>
   <About/>
   <Blogs/>
   {/* <Contact/> */}
   <Footer/>  
   
    </>
  )
}

export default App
