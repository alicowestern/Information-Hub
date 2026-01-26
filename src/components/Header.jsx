import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Plus } from 'lucide-react'
import Button from './Button'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? 'text-primary-600 font-semibold bg-primary-50' : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ]

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-gray-200/50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform duration-300">
              IH
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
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
            <Link to="/auth" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
              Log in
            </Link>
            <Link to="/share-resource">
              <Button variant="primary" size="sm" className="shadow-lg shadow-primary-500/20">
                <Plus className="w-4 h-4 mr-2" />
                Share Resource
              </Button>
            </Link>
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
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl animate-fade-in z-50">
          <div className="container-custom py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-3 rounded-lg text-sm font-medium ${isActive(link.path)}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="h-px bg-gray-100 my-2" />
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
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
