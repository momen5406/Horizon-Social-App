import React from 'react'
import Style from "./MobileNavbar.module.css"
import { Grid2X2, Home, Settings, Users } from "lucide-react";


const MobileNavbar = () => {
  return (
    <div className='fixed bottom-0  w-full'>
      <ul className="text-white rounded-t-xl md:hidden bg-background-main w-full flex items-center justify-between p-5">
        <li data-tip="Home" className="tooltip tooltip-top text-primary-orange flex flex-col items-center gap-2 cursor-pointer">
          <Home />
        </li>
        <li data-tip="Explore"  className="tooltip tooltip-top flex flex-col items-center gap-2 cursor-pointer">
          <Grid2X2 />
        </li>
        <li data-tip="Groups"  className="tooltip tooltip-top flex flex-col items-center gap-2 cursor-pointer">
          <Users />
        </li>
        <li data-tip="Settings"  className="tooltip tooltip-top flex flex-col items-center gap-2 cursor-pointer">
          <Settings />
        </li>
      </ul>
    </div>
  )
}

export default MobileNavbar