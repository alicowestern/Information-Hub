import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'
import CategoryIcon from './CategoryIcon'

const ResourceCard = ({ resource }) => {
  const category = categories.find(cat => cat.id === resource.category)
  
  return (
    <div
      tabIndex={0}
      role="group"
      className="bg-white rounded-xl shadow-sm hover:shadow-lg focus-within:shadow-lg transition duration-300 overflow-hidden border border-gray-200/70 hover:border-primary-200 focus-within:border-primary-300 focus-within:ring-2 focus-within:ring-primary-200 hover:-translate-y-1 focus-within:-translate-y-1"
    >
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            {category && (
              <span className={`${category.color} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                <span className="inline-flex items-center gap-1.5">
                  <CategoryIcon name={category.icon} className="h-3.5 w-3.5 text-white/95" />
                  {category.name}
                </span>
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
        
        <h3 className="text-xl font-bold text-gray-800 line-clamp-2 group-hover:text-primary-700 group-focus-within:text-primary-700 transition-colors">
          {resource.title}
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-3">
          {resource.description}
        </p>
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-500">
            Source: {resource.source}
          </span>
          <Link
            to={`/resources/${resource.id}`}
            className="text-primary-600 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 font-medium text-sm transition-colors inline-flex items-center gap-1"
          >
            Learn More
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ResourceCard

