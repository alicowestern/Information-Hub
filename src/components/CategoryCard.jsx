import { Link } from 'react-router-dom'
import CategoryIcon from './CategoryIcon'
import { ArrowRight } from 'lucide-react'

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/resources?category=${category.id}`}
      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:rounded-xl"
    >
      <div className="h-full p-8 bg-slate-700 rounded-xl border border-slate-600 shadow-sm hover:shadow-xl hover:shadow-secondary/10 hover:border-secondary/30 transition-all duration-500 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-5 ${category.color} blur-3xl group-hover:opacity-10 group-hover:scale-125 transition-all duration-700`} />

        <div className="relative z-10">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-sm ${category.color} bg-opacity-20 group-hover:scale-110 group-hover:shadow-md transition-all duration-300`}>
            <CategoryIcon
              name={category.icon}
              className={`w-7 h-7 ${category.color.replace('bg-', 'text-')} transition-transform duration-300`}
            />
          </div>

          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors">
            {category.name}
          </h3>

          <p className="text-gray-300 text-sm mb-6 line-clamp-2 leading-relaxed">
            {category.description}
          </p>

          <div className="flex items-center text-secondary font-bold group-hover:translate-x-1 transition-all duration-300">
            <span>Explore</span>
            <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CategoryCard

