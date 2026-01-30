import { useParams, Link, useNavigate } from 'react-router-dom'
import { resources, categories } from '../data/mockData'
import Button from '../components/Button'

const ResourceDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const resource = resources.find(r => r.id === id)
  const category = resource ? categories.find(cat => cat.id === resource.category) : null

  if (!resource) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Resource Not Found</h1>
          <p className="text-gray-400 mb-8">The resource you're looking for doesn't exist.</p>
          <Link to="/resources">
            <Button variant="primary">Back to Resources</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="bg-slate-800 border-b border-slate-700">
        <div className="container-custom py-8">
          <Link
            to="/resources"
            className="text-secondary hover:text-secondary/80 mb-4 flex items-center gap-2 transition-colors font-semibold group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:rounded-lg px-2 -mx-2"
          >
            <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Resources</span>
          </Link>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden border border-slate-700">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white border-b border-slate-700">
              <div className="flex items-center space-x-3 mb-4">
                {category && (
                  <span className={`${category.color} text-white px-4 py-2 rounded-full text-sm font-semibold`}>
                    {category.icon} {category.name}
                  </span>
                )}
                <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {resource.type}
                </span>
                {resource.featured && (
                  <span className="bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    ⭐ Featured
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {resource.title}
              </h1>
              <p className="text-xl text-gray-300">
                Source: {resource.source}
              </p>
            </div>

            {/* Content Section */}
            <div className="p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">Description</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {resource.description}
                </p>
              </div>

              {/* Tags */}
              {resource.tags && resource.tags.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {resource.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-slate-700 text-gray-300 rounded-full text-sm border border-slate-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Category Info */}
              {category && (
                <div className="mb-8 p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                  <h3 className="text-lg font-semibold text-white mb-2">Category</h3>
                  <Link
                    to={`/resources?category=${category.id}`}
                    className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 transition-colors font-semibold group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:rounded-lg px-2 -mx-2"
                  >
                    <span className={`${category.color} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                      {category.icon} {category.name}
                    </span>
                    <span className="text-sm group-hover:translate-x-1 transition-transform">View more {category.name} resources →</span>
                  </Link>
                </div>
              )}

              {/* External Link Button */}
              <div className="pt-6 border-t border-slate-700">
                <Button
                  href={resource.url}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span className="mr-2">🚀</span>
                  Go to Official Resource
                  <span className="ml-2">→</span>
                </Button>
                <p className="text-sm text-gray-400 mt-2">
                  You will be redirected to the official source: {resource.source}
                </p>
              </div>
            </div>
          </div>

          {/* Related Resources */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-white mb-6">More Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resources
                .filter(r => r.id !== resource.id && r.category === resource.category)
                .slice(0, 2)
                .map(relatedResource => (
                  <Link
                    key={relatedResource.id}
                    to={`/resources/${relatedResource.id}`}
                    className="bg-slate-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-slate-700 group"
                  >
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-secondary transition-colors">
                      {relatedResource.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {relatedResource.description}
                    </p>
                    <span className="text-primary-600 text-sm font-medium mt-2 inline-block">
                      Learn More →
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResourceDetails

