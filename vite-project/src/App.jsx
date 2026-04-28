import React from 'react'
import Navbar from './components/navbar.jsx'
import HeroSection from './components/heroSection.jsx'
import Content from './components/content.jsx'
import Stratos from './components/stratos.jsx'
import TimerSection from './components/timerSection.jsx'
import Footer from './components/footer.jsx'
function App() {
  return (
    <div className="bg-black">
    
      <Navbar />
      <HeroSection />
      <Content />
      <Stratos />
      <TimerSection />
      <Footer />
    </div>
  )
}

export default App