import React, { ReactNode } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

export type LayoutTypes = {
    children:ReactNode
}

const MainLayout = () => {
  return (
    <div>
        <div className='sticky top-0 w-full h-full bg-[#ae4225]'>
            <Navbar />
        </div>
        <div>
            <Outlet />
        </div>
    </div>
  )
}

export default MainLayout