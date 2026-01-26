import { Link } from 'react-router-dom'
import CategoryIcon from './CategoryIcon'
import { ArrowRight } from 'lucide-react'

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/resources?category=${category.id}`}
      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:rounded-2xl"
    >
      <div className="h-full p-8 bg-white rounded-2xl shadow-sm border-2 border-gray-100 hover:shadow-xl hover:border-primary-200 transition-all duration-300 relative overflow-hidden group-hover:-translate-y-1.5">
        {/* Background Decorative Element */}
        <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-10 ${category.color} blur-3xl group-hover:opacity-20 group-hover:scale-150 transition-all duration-500`} />

        <div className="relative z-10">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md ${category.color} bg-opacity-10 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
            <CategoryIcon
              name={category.icon}
              className={`w-8 h-8 ${category.color.replace('bg-', 'text-')} transition-transform duration-300 group-hover:rotate-6`}
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors">
            {category.name}
          </h3>

          <p className="text-gray-600 mb-6 line-clamp-2 leading-relaxed">
            {category.description}
          </p>

          <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700 group-hover:translate-x-1 transition-all duration-200">
            <span>Explore</span>
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Hover gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-600/0 group-hover:from-primary-500/5 group-hover:to-primary-600/5 transition-opacity duration-300 pointer-events-none rounded-2xl" />
      </div>
    </Link>
  )
}

export default CategoryCard

