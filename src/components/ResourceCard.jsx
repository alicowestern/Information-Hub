import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'
import CategoryIcon from './CategoryIcon'
import Badge from './Badge'
import { CheckCircle2, ArrowRight } from 'lucide-react'

const ResourceCard = ({ resource }) => {
  const category = categories.find(cat => cat.id === resource.category)

  return (
    <div className="group relative h-full flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-glass-hover hover:border-primary-100/50 transition-all duration-300 ease-out overflow-hidden hover:-translate-y-1">
      {/* Top Banner / Status */}
      <div className="px-6 pt-6 flex items-start justify-between">
        <div className="flex gap-2">
          {category && (
            <Badge variant="primary" className="bg-primary-50 text-primary-600">
              <span className="flex items-center gap-1.5">
                <CategoryIcon name={category.icon} className="w-3 h-3" />
                {category.name}
              </span>
            </Badge>
          )}
        </div>

        {resource.status === 'verified' && (
          <div className="flex items-center gap-1 text-success-600 text-xs font-medium bg-success-50 px-2 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Verified</span>
          </div>
        )}
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
          {resource.title}
        </h3>

        <p className="text-gray-500 text-sm line-clamp-2 mb-6 flex-grow">
          {resource.description}
        </p>

        <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-auto">
          <span className="text-xs font-medium text-gray-400">
            Via {resource.source}
          </span>

          <Link
            to={`/resources/${resource.id}`}
            className="text-sm font-semibold text-primary-600 flex items-center gap-1 group/link"
          >
            Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ResourceCard

