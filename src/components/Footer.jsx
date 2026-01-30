import { Link } from 'react-router-dom'
import Logo from './Logo'
import { Github, Twitter, Linkedin, Mail, ArrowRight } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-50" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">

          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Logo size="lg" />
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Your centralized platform for high-quality, community-verified learning resources.
              Master your craft with the best tools available.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 bg-slate-900 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 transition-all duration-300 border border-slate-800 hover:border-slate-700">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 transition-all duration-300 border border-slate-800 hover:border-slate-700">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 transition-all duration-300 border border-slate-800 hover:border-slate-700">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Column (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-white font-bold text-lg">Platform</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-indigo-400 transition-colors">Home</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-indigo-400 transition-colors">Resources</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-indigo-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-indigo-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories Column (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-white font-bold text-lg">Categories</h4>
            <ul className="space-y-4">
              <li><Link to="/resources?category=programming" className="text-gray-400 hover:text-indigo-400 transition-colors">Programming</Link></li>
              <li><Link to="/resources?category=ai" className="text-gray-400 hover:text-indigo-400 transition-colors">AI & ML</Link></li>
              <li><Link to="/resources?category=design" className="text-gray-400 hover:text-indigo-400 transition-colors">Design</Link></li>
              <li><Link to="/resources?category=devops" className="text-gray-400 hover:text-indigo-400 transition-colors">DevOps</Link></li>
            </ul>
          </div>

          {/* Newsletter Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-white font-bold text-lg">Stay Updated</h4>
            <p className="text-gray-400 text-sm">
              Get the latest resources and trends delivered to your inbox. No spam, ever.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg transition-colors group"
              >
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Find Here. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

