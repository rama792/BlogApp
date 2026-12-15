
import React from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../index'
import {
  BookOpen,
  Home,
  FileText,
  User,
  Code2,
  Globe,
  ArrowUpRight,
  PenLine,
  Sparkles
} from 'lucide-react'

function Footer() {

  // Footer links are grouped to keep the component clean and maintainable.
  const footerLinks = [
    {
      title: 'Discover',
      links: [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Explore Articles', path: '/all-posts', icon: FileText },
        { name: 'Write an Article', path: '/add-post', icon: PenLine }
      ]
    },
    {
      title: 'Your Account',
      links: [
        { name: 'Sign In', path: '/login', icon: User },
        { name: 'Create Account', path: '/signup', icon: BookOpen }
      ]
    }
  ]

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]">

      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="page-container relative py-14">

        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand information */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-flex items-center">
              <Logo width="105px" />
            </Link>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
              <Sparkles size={16} />
              <span>Ideas worth sharing.</span>
            </div>

            <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
              Welcome to BlogNest — a place where creativity meets
              knowledge. Explore inspiring stories, share your ideas,
              and connect with a community of curious minds.
            </p>

            {/* Social and developer links */}
            <div className="mt-7 flex items-center gap-3">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600"
              >
                <Code2 size={19} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600"
              >
                <Globe size={19} />
              </a>

            </div>
          </div>

          {/* Dynamic footer navigation */}
          {footerLinks.map((section) => (
            <div key={section.title}>

              <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                {section.title}
              </h3>

              <ul className="space-y-5">
                {section.links.map((link) => {

                  // Dynamically render the icon component stored in the link object.
                  const Icon = link.icon

                  return (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="group inline-flex items-center gap-3 text-sm text-[var(--muted)] transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        <Icon size={17} strokeWidth={1.8} />

                        <span>{link.name}</span>

                        <ArrowUpRight
                          size={14}
                          className="opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>

            </div>
          ))}

        </div>

        {/* Bottom footer section */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-[var(--border)] pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[var(--muted)] sm:text-sm">
            © 2026 BlogNest. All rights reserved.
          </p>

          {/* Developer attribution */}
          <p className="text-xs text-[var(--muted)] sm:text-sm">
            Designed & Developed by{' '}
            <span className="font-semibold text-[var(--foreground)]">
              Ankit Singh
            </span>
          </p>

          <Link
            to="/"
            className="text-xs font-medium text-[var(--muted)] transition hover:text-blue-600 sm:text-sm"
          >
            Back to top ↑
          </Link>

        </div>

      </div>
    </footer>
  )
}

export default Footer
