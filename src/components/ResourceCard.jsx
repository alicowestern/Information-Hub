import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'
import CategoryIcon from './CategoryIcon'
import Badge from './Badge'
import { CheckCircle2, ArrowRight, ExternalLink, Star } from 'lucide-react'

const ResourceCard = ({ resource }) => {
  const category = categories.find(cat => cat.id === resource.category)

  // Simulated data for UI requirements if missing in mock
  const rating = resource.rating || (4 + Math.random()).toFixed(1)
  const level = resource.level || (Math.random() > 0.5 ? 'beginner' : 'advanced')
  const cost = resource.isPaid ? 'paid' : 'free'

  return (
    <div className="group bg-slate-800 rounded-xl border border-slate-700 shadow-sm hover:shadow-xl hover:shadow-secondary/10 hover:border-secondary/30 transition-all duration-500 ease-in-out flex flex-col h-full overflow-hidden">
      {/* Category & Status Bar */}
      <div className="p-5 pb-0 flex items-center justify-between">
        <Badge variant={level} className="opacity-90">
          {level}
        </Badge>
        <div className="flex items-center gap-1 text-accent">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span className="text-xs font-bold font-mono">{rating}</span>
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-slate-700 rounded-lg text-gray-400 group-hover:text-secondary transition-colors">
            {category && <CategoryIcon name={category.icon} className="w-4 h-4" />}
          </div>
          <Badge variant={cost}>
            {cost}
          </Badge>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-secondary transition-colors line-clamp-2 leading-tight mb-2">
          {resource.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6">
          {resource.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto mb-6">
          {resource.tags?.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 bg-slate-700 text-gray-300 text-[10px] font-mono border border-slate-600 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-gray-400">
            <ExternalLink className="w-3 h-3 opacity-50" />
            <span className="text-[11px] font-medium tracking-wide truncate max-w-[100px]">
              {resource.source}
            </span>
          </div>

          <Link
            to={`/resources/${resource.id}`}
            className="flex items-center gap-1.5 text-sm font-bold text-secondary hover:translate-x-1 transition-transform"
          >
            <span>Learn More</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ResourceCard

