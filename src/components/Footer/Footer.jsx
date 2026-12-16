
import React from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../index'
import {
  BookOpen,
  Home,
  FileText,
  User,
  ArrowUpRight,
  PenLine,
  Sparkles
} from 'lucide-react'

import GithubLogo from '../../assets/github.png'
import LinkedInLogo from '../../assets/linkedin.jpg'

function Footer() {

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

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/rama792',
      image: GithubLogo
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ankit-singh-b96201264/',
      image: LinkedInLogo
    }
  ]

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="page-container relative py-14">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-flex items-center">
              <Logo className="h-20" />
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

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${social.name} profile`}
                  title={social.name}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
                >
                  <img
                    src={social.image}
                    alt={social.name}
                    className="h-full w-full object-contain"
                  />
                </a>
              ))}

            </div>
          </div>

          {/* Navigation Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>

              <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                {section.title}
              </h3>

              <ul className="space-y-5">
                {section.links.map((link) => {
                  const Icon = link.icon

                  return (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="group inline-flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        <Icon size={17} strokeWidth={1.8} />
                        <span>{link.name}</span>

                        <ArrowUpRight
                          size={14}
                          className="opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>

            </div>
          ))}

        </div>

        {/* Bottom Section */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-[var(--border)] pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[var(--muted)] sm:text-sm">
            © 2026 BlogNest. All rights reserved.
          </p>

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
