
import React, { useEffect, useState } from 'react'
import { Container, Logo, LogoutBtn } from '../index'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Sun, Moon } from 'lucide-react'

function Header() {
  // Get authentication status from the global Redux store.
  const authStatus = useSelector((state) => state.auth.status)

  // Initialize theme from localStorage to preserve user preference.
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('blognest-theme') || 'light'
  })

  // Apply theme to the HTML element and save it in localStorage.
  useEffect(() => {
    const isDark = theme === 'dark'

    document.documentElement.classList.toggle('dark', isDark)

    localStorage.setItem('blognest-theme', theme)
  }, [theme])

  // Toggle between light and dark themes.
  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === 'light' ? 'dark' : 'light'
    )
  }

  // Navigation links depend on the user's authentication status.
  const navItems = [
    {
      name: 'Home',
      slug: '/',
      active: true
    },
    {
      name: 'Login',
      slug: '/login',
      active: !authStatus
    },
    {
      name: 'Signup',
      slug: '/signup',
      active: !authStatus
    },
    {
      name: 'All Posts',
      slug: '/all-posts',
      active: authStatus
    },
    {
      name: 'Add Post',
      slug: '/add-post',
      active: authStatus
    }
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/95 shadow-sm backdrop-blur-md">
      <Container>
        <nav className="flex min-h-20 flex-wrap items-center justify-between gap-4 py-3">

          {/* BlogNest brand logo */}
          <Link to="/" className="shrink-0">
            <Logo width="70px" />
          </Link>

          {/* Main navigation links */}
          <ul className="flex flex-wrap items-center justify-end gap-1 sm:gap-2">

            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <NavLink
                    to={item.slug}
                    end={item.slug === '/'}
                    className={({ isActive }) =>
                      `inline-flex rounded-full px-3 py-2 text-sm font-medium transition-all duration-200 sm:px-4 ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-[var(--muted)] hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-800'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ) : null
            )}

            {/* Professional light and dark theme toggle */}
            <li>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-all duration-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-800"
              >
                {theme === 'light' ? (
                  <Moon size={19} strokeWidth={1.8} />
                ) : (
                  <Sun size={19} strokeWidth={1.8} />
                )}
              </button>
            </li>

            {/* Logout button is visible only when user is authenticated */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}

          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
