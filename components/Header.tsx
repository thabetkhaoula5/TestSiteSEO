'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <span className="text-primary">E-Learning</span>
            <span>Pro</span>
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/cours" className="font-medium hover:text-primary">
              Cours
            </Link>
            <Link href="/blog" className="font-medium hover:text-primary">
              Blog
            </Link>
            <Link href="/tarifs" className="font-medium hover:text-primary">
              Tarifs
            </Link>
            <Link href="/login" className="btn-primary">
              Connexion
            </Link>
          </nav>

          {/* Bouton menu mobile */}
          <button
            className="block md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <nav className="border-t border-gray-200 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <Link href="/cours" className="font-medium hover:text-primary">
                Cours
              </Link>
              <Link href="/blog" className="font-medium hover:text-primary">
                Blog
              </Link>
              <Link href="/tarifs" className="font-medium hover:text-primary">
                Tarifs
              </Link>
              <Link href="/login" className="btn-primary inline-block w-fit">
                Connexion
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}