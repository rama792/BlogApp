
import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import './App.css'
import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice"
import { Footer, Header } from './components'
import { Outlet } from 'react-router-dom'

function App() {
  // Tracks whether the initial authentication check is complete.
  const [loading, setLoading] = useState(true)

  // useDispatch allows us to update the global Redux store.
  const dispatch = useDispatch()

  useEffect(() => {
    // Check whether a user session already exists in Appwrite.
    // This helps maintain the user's login state after refreshing the page.
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          // Store authenticated user data in Redux.
          dispatch(login({ userData }))
        } else {
          // Clear authentication state when no session exists.
          dispatch(logout())
        }
      })
      .finally(() => {
        // Stop loading after the authentication check completes.
        setLoading(false)
      })
  }, [dispatch])

  // Render the application only after checking authentication.
  if (loading) return null

  return (
    <div className="app-layout">
      {/* Common navigation shared across all routes */}
      <Header />

      {/* Outlet renders the currently matched child route. */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Common footer shared across all routes */}
      <Footer />
    </div>
  )
}

export default App
