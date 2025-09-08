import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Sparkles, 
  Lightbulb, 
  PenTool, 
  Calendar, 
  Menu, 
  X,
  Crown,
  User
} from 'lucide-react'
import { Button } from './Button'
import { Card } from './Card'
import { DarkModeToggle } from './DarkModeToggle'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Sparkles },
    { name: 'Ideation', href: '/ideation', icon: Lightbulb },
    { name: 'Drafting', href: '/drafting', icon: PenTool },
    { name: 'Scheduler', href: '/scheduler', icon: Calendar },
  ]

  const isActive = (href: string) => location.pathname === href

  return (
    <div className="min-h-screen bg-bg dark:bg-dark-bg">
      {/* Header */}
      <header className="border-b border-surface bg-surface/80 backdrop-blur-sm sticky top-0 z-40 dark:border-dark-surface dark:bg-dark-surface/80">
        <div className="container-app">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-heading1 text-text-primary dark:text-dark-text-primary">ContentSpark</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? 'bg-primary/10 text-primary dark:bg-dark-primary/10 dark:text-dark-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface dark:text-dark-text-secondary dark:hover:text-dark-text-primary dark:hover:bg-dark-surface'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                <Crown className="w-4 h-4 mr-2" />
                Upgrade
              </Button>
              <DarkModeToggle />
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4" />
              </Button>
              
              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-surface dark:bg-dark-surface">
            <div className="container-app py-2">
              <nav className="space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? 'bg-primary/10 text-primary dark:bg-dark-primary/10 dark:text-dark-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg dark:text-dark-text-secondary dark:hover:text-dark-text-primary dark:hover:bg-dark-bg'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}
