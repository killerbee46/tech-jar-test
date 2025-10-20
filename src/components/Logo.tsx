import React from 'react'
import { Link } from 'react-router-dom'

const Logo = () => {
  return (
    <Link to={'/'}>
    <div className='text-2xl text-white font-semibold'>Task Manager</div>
    </Link>
  )
}

export default Logo