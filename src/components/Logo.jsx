import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'

const Logo = ({ className = '', size = 'default' }) => {
  const sizes = {
    sm: { icon: 'w-5 h-5', container: 'w-9 h-9', text: 'text-lg' },
    default: { icon: 'w-6 h-6', container: 'w-11 h-11', text: 'text-xl' },
    lg: { icon: 'w-7 h-7', container: 'w-14 h-14', text: 'text-2xl' }
  }

  const sizeConfig = sizes[size] || sizes.default

  return (
    <Link
      to="/resources"
      className={`flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:rounded-lg px-2 -mx-2 transition-all duration-200 ${className}`}
      aria-label="Find Here - Go to Resources"
    >
      <div className={`${sizeConfig.container} bg-secondary rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 group-hover:shadow-lg transition-all duration-300`}>
        <Search className={sizeConfig.icon} />
      </div>
      <span className={`${sizeConfig.text} font-bold text-white group-hover:text-secondary transition-colors duration-300`}>
        Find Here
      </span>
    </Link>
  )
}

export default Logo
