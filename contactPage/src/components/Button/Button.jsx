import React from 'react'
import { MdMessage } from "react-icons/md";
import styles from './Button.module.scss'
const Button = () => {
  return (
    <button className={`${styles.primary_btn}`}>
      <MdMessage />
      VIA SUPPORT CHAT
    </button>
  )
}

export default Button
