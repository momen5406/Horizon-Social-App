import React from 'react'
import Style from "./Logo.module.css"

const Logo = ({className}) => {
  return (
    <h1 className={className + " text-primary-orange text-4xl font-headlines font-light uppercase inline-block"}>Horizon</h1>
  )
}

export default Logo