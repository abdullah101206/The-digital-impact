import './App.css'
import Navbar from './Components/Navbar/navbar'
import Service from './Components/Services/service'
import Aboutus from './Components/About Us/aboutus'
import Portfolio from './Components/Portfolio/Portfolio'
import Footer from './Components/Footer/footer'
import Home from './Components/Home/home'

import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App