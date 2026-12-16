
import React from 'react'
import BlogNestLogo from '../assets/Blognest.png'

function Logo({ className = '' }) {
  return (
    <img
      src={BlogNestLogo}
      alt="BlogNest Logo"
      className={`h-16 sm:h-20 w-auto max-w-none object-contain drop-shadow-md ${className}`}
    />
  )
}

export default Logo
