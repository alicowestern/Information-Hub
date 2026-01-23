import { Link } from 'react-router-dom'
import CategoryIcon from './CategoryIcon'

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/resources?category=${category.id}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-primary-300 group"
    >
      <div className="flex items-center space-x-4">
        <div className={`${category.color} w-16 h-16 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
          <CategoryIcon name={category.icon} className="h-8 w-8 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-primary-600 transition-colors">
            {category.name}
          </h3>
          <p className="text-gray-600 text-sm">
            {category.description}
          </p>
        </div>
        <div className="text-primary-600 group-hover:translate-x-1 transition-transform duration-300">
          →
        </div>
      </div>
    </Link>
  )
}

export default CategoryCard

