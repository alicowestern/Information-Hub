import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'
import CategoryIcon from './CategoryIcon'
import Badge from './Badge'
import { CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react'

const ResourceCard = ({ resource }) => {
  const category = categories.find(cat => cat.id === resource.category)

  return (
    <div className="group relative h-full flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-200/60 transition-all duration-300 ease-out overflow-hidden hover:-translate-y-1.5 focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:ring-offset-2">
      {/* Top Banner / Status */}
      <div className="px-6 pt-6 flex items-start justify-between gap-3">
        <div className="flex gap-2 flex-wrap">
          {category && (
            <Badge variant="primary" className="bg-primary-50 text-primary-700 border border-primary-100 shadow-sm">
              <span className="flex items-center gap-1.5">
                <CategoryIcon name={category.icon} className="w-3.5 h-3.5" />
                <span className="font-medium">{category.name}</span>
              </span>
            </Badge>
          )}
          {resource.type && (
            <Badge variant="default" className="bg-gray-50 text-gray-600 border border-gray-200">
              {resource.type}
            </Badge>
          )}
        </div>

        {resource.status === 'verified' && (
          <div className="flex items-center gap-1.5 text-success-700 text-xs font-semibold bg-success-50 border border-success-100 px-2.5 py-1 rounded-full shadow-sm shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Verified</span>
          </div>
        )}
        {resource.status === 'pending' && (
          <div className="flex items-center gap-1.5 text-amber-700 text-xs font-semibold bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-full shadow-sm shrink-0">
            <span>Pending</span>
          </div>
        )}
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-700 transition-colors mb-3 line-clamp-2 leading-tight">
          {resource.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
          {resource.description}
        </p>

        {/* Tags */}
        {resource.tags && resource.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {resource.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200"
              >
                {tag}
              </span>
            ))}
            {resource.tags.length > 3 && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium text-gray-500">
                +{resource.tags.length - 3}
              </span>
            )}
          </div>
        )}

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1.5">
            <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-medium text-gray-500">
              {resource.source}
            </span>
          </div>

          <Link
            to={`/resources/${resource.id}`}
            className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1.5 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:rounded-md px-2 py-1 -mx-2 -my-1"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-600/0 group-hover:from-primary-500/5 group-hover:to-primary-600/5 transition-opacity duration-300 pointer-events-none rounded-2xl" />
    </div>
  )
}

export default ResourceCard

