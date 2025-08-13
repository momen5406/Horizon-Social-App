import React from 'react'
import Style from "./Layout.module.css"
import Navbar from '../../Components/Navbar/Navbar'
import { Outlet } from 'react-router-dom'


const Layout = () => {
  return (
    <>
      <Outlet />
    </>
  )
}

export default Layout