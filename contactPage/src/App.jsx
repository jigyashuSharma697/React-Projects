import React from 'react'
import Navbar from './components/Navigation/Navbar'
import ContactHeader from './components/ContactHeader/ContactHeader'
import ContactForm from './components/ContactForm/ContactForm'

const App = () => {
  return (
    <div>
      <Navbar />
      <ContactHeader />
      <ContactForm />
    </div>
  )
}

export default App
