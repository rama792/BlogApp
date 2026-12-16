
import React from 'react'
import { Login as LoginComponent } from '../components'

function Login() {
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

      {/* Login Form */}
      <div className="relative z-10 w-full max-w-md">
        <LoginComponent />
      </div>

    </div>
  )
}

export default Login
