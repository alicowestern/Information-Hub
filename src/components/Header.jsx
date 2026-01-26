import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Plus, ArrowRight, User } from 'lucide-react'
import Button from './Button'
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
    return location.pathname === path ? 'text-primary-600 font-semibold bg-primary-50' : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/60 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:rounded-lg px-2 -mx-2">
            <div className="w-11 h-11 bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
              IH
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 group-hover:from-primary-600 group-hover:to-primary-700 transition-all duration-300">
              InfoHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive(link.path)}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link 
                  to="/profile" 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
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
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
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
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-xl animate-fade-in z-50">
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
            <div className="h-px bg-gray-200 my-2" />
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 flex items-center justify-between"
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
                  className="px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 flex items-center justify-between"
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
