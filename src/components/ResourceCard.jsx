import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'

const ResourceCard = ({ resource }) => {
  const category = categories.find(cat => cat.id === resource.category)
  
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            {category && (
              <span className={`${category.color} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                {category.icon} {category.name}
              </span>
            )}
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {resource.type}
            </span>
          </div>
          {resource.featured && (
            <span className="text-yellow-500 text-sm">⭐ Featured</span>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {resource.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {resource.description}
        </p>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-gray-500">
            Source: {resource.source}
          </span>
          <Link
            to={`/resources/${resource.id}`}
            className="text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors"
          >
            Learn More →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ResourceCard

