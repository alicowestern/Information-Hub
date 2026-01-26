import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-primary text-gray-400 mt-auto border-t border-white/5">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center space-x-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/10">
                <Search className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Find Here</span>
            </h3>
            <p className="text-sm">
              Your centralized platform for high-quality learning resources.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-secondary transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-secondary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/resources?category=programming" className="hover:text-secondary transition-colors">
                  Programming
                </Link>
              </li>
              <li>
                <Link to="/resources?category=ai" className="hover:text-secondary transition-colors">
                  AI & ML
                </Link>
              </li>
              <li>
                <Link to="/resources?category=cloud" className="hover:text-secondary transition-colors">
                  Cloud Computing
                </Link>
              </li>
              <li>
                <Link to="/resources?category=cybersecurity" className="hover:text-secondary transition-colors">
                  Cybersecurity
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <p className="text-sm mb-2">
              Curated resources for students and developers.
            </p>
            <p className="text-xs text-gray-500 mt-4">
              © 2024 Find Here. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

