import { Link } from 'react-router-dom'
import CategoryIcon from './CategoryIcon'
import { ArrowRight } from 'lucide-react'

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/resources?category=${category.id}`}
      className="group block h-full"
    >
      <div className="h-full p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-glass-hover hover:border-primary-100 transition-all duration-300 relative overflow-hidden group-hover:-translate-y-1">
        {/* Background Decorative Element */}
        <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-5 ${category.color} blur-2xl group-hover:scale-150 transition-transform duration-500`} />

        <div className="relative z-10">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${category.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
            {/* Use text color instead of bg color for the icon */}
            <CategoryIcon
              name={category.icon}
              className={`w-7 h-7 ${category.color.replace('bg-', 'text-')}`}
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            {category.name}
          </h3>

          <p className="text-gray-500 mb-6 line-clamp-2">
            {category.description}
          </p>

          <div className="flex items-center text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
            Browse Resources <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CategoryCard

