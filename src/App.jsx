import { useState } from 'react'
import Hero from './components/Hero'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Modal from './components/Modal'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark">
      <Navbar onGetStarted={() => setIsModalOpen(true)} />
      <Hero onGetStarted={() => setIsModalOpen(true)} />
      <Features />
      <Pricing />
      <Testimonials />
      <ContactForm />
      <Footer />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

export default App

