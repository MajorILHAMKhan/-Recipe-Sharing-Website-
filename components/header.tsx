"use client"

import Link from "next/link"
import { Menu, X, Search, User } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Recipes", href: "/recipes" },
    { name: "Submit Recipe", href: "/submit" },
    { name: "Categories", href: "/recipes" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-card border-b border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-primary flex-shrink-0">
            🍳 RecipeHub
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-foreground hover:text-primary transition font-medium text-sm"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition">
              <Search size={20} className="text-foreground" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition">
              <User size={20} className="text-foreground" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg transition">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-4 py-2 flex gap-2 mt-2 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 p-2 hover:bg-muted rounded-lg transition">
                <Search size={20} />
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 p-2 hover:bg-muted rounded-lg transition">
                <User size={20} />
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
