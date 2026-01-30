import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Plus, ArrowRight, User } from 'lucide-react'
import Button from './Button'
import Logo from './Logo'
import { api } from '../services/api'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const currentUser = api.getCurrentUser()
    setUser(currentUser)
  }, [location])

  const isActive = (path) => {
    return location.pathname === path ? 'text-secondary font-semibold bg-secondary/10' : 'text-gray-300 hover:text-white hover:bg-slate-700/50'
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 shadow-lg">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Always links to Resources */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 hover:scale-105 active:scale-95 ${isActive(link.path)}`}
              >
                {link.name}
              </Link>
            ))}
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 hover:scale-105 active:scale-95 ${isActive('/admin')}`}
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-gray-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </Link>
                <Link to="/share-resource">
                  <Button variant="primary" size="sm" className="shadow-md hover:shadow-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    Share Resource
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/auth"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  Log in
                </Link>
                <Link to="/share-resource">
                  <Button variant="primary" size="sm" className="shadow-md hover:shadow-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    Share Resource
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-slate-900/98 backdrop-blur-xl border-b border-slate-700 shadow-xl animate-fade-in z-50">
          <div className="container-custom py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive(link.path)}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive('/admin')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Admin Dashboard
              </Link>
            )}
            <div className="h-px bg-slate-700 my-2" />
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="px-4 py-3 rounded-lg text-sm font-semibold text-gray-300 hover:text-white hover:bg-slate-700/50 flex items-center justify-between transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Profile
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/share-resource" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="primary" className="w-full justify-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Share Resource
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/auth"
                  className="px-4 py-3 rounded-lg text-sm font-semibold text-gray-300 hover:text-white hover:bg-slate-700/50 flex items-center justify-between transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Log In
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/share-resource" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="primary" className="w-full justify-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Share Resource
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
