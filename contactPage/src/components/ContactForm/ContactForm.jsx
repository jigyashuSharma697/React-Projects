import React from 'react'
import styles from './ContactForm.module.scss'
import Button from '../Button/Button'

const ContactForm = () => {
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.contactForm}`}></div>

      <div className={`${styles.contactImage}`}></div>


      <Button />
    </div>
  )
}

export default ContactForm
