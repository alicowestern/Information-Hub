import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories } from '../data/mockData'
import ResourceCard from '../components/ResourceCard'
import CategoryIcon from '../components/CategoryIcon'
import SkeletonLoader from '../components/SkeletonLoader'
import { Search, Filter, X, Loader2, Sparkles } from 'lucide-react'
import { api } from '../services/api'

const Resources = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')

  // Load resources immediately from mock data
  useEffect(() => {
    const loadResources = async () => {
      setLoading(true)
      
      // Load mock data directly (backend not required)
      const { resources: mockResources } = await import('../data/mockData')
      
      // Get user-submitted resources from localStorage
      const storedResources = JSON.parse(localStorage.getItem('allResources') || '[]')
      
      // Combine mock resources with stored resources
      let allResources = [...mockResources, ...storedResources]

      // Filter by category
      if (selectedCategory && selectedCategory !== 'all') {
        allResources = allResources.filter(r => r.category === selectedCategory)
      }

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        allResources = allResources.filter(r =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          (r.tags && Array.isArray(r.tags) && r.tags.some(tag => tag.toLowerCase().includes(query))) ||
          (r.source && r.source.toLowerCase().includes(query))
        )
      }

      setResources(allResources)
      setLoading(false)
    }

    loadResources()
  }, [searchQuery, selectedCategory])

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    const newSearchParams = new URLSearchParams(searchParams)
    if (categoryId === 'all') {
      newSearchParams.delete('category')
    } else {
      newSearchParams.set('category', categoryId)
    }
    setSearchParams(newSearchParams)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top band */}
      <div className="border-b border-gray-200 bg-white">
        <div className="container-custom py-12 md:py-16">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Resource Library
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Explore our collection of verified articles, courses, and tools. Filter by category or search to find exactly what you need to level up.
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          {/* Sidebar filters */}
          <aside className="lg:col-span-4 xl:col-span-3 mb-8 lg:mb-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:sticky lg:top-28">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5 text-gray-400" />
                <h2 className="text-base font-semibold text-gray-900">Filters</h2>
              </div>

              {/* Search Bar */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2.5" htmlFor="resource-search">
                  Search Resources
                </label>
                <div className="relative group">
                  <input
                    id="resource-search"
                    type="text"
                    placeholder="Type to search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 pl-11 pr-4 bg-white border-2 border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none placeholder:text-gray-400 text-gray-900 shadow-sm hover:border-gray-300"
                  />
                  <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors pointer-events-none" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-3.5 p-1 rounded-md hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Topic Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Categories
                </label>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategoryChange('all')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === 'all'
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                  >
                    All Categories
                  </button>
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${selectedCategory === category.id
                          ? 'bg-primary-50 text-primary-700 shadow-sm ring-1 ring-primary-100'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                    >
                      <span className={`w-6 h-6 rounded-md flex items-center justify-center ${selectedCategory === category.id ? 'bg-primary-100' : 'bg-gray-100'
                        } transition-colors`}>
                        <CategoryIcon name={category.icon} className={`w-3.5 h-3.5 ${selectedCategory === category.id ? 'text-primary-600' : 'text-gray-500'
                          }`} />
                      </span>
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Filters Display */}
              {(selectedCategory !== 'all' || searchQuery) && (
                <div className="pt-6 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    {selectedCategory !== 'all' && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-700 border border-primary-100">
                        {categories.find(c => c.id === selectedCategory)?.name}
                        <button
                          onClick={() => handleCategoryChange('all')}
                          className="ml-1.5 hover:text-primary-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {searchQuery && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                        "{searchQuery}"
                        <button
                          onClick={() => setSearchQuery('')}
                          className="ml-1.5 hover:text-gray-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      handleCategoryChange('all')
                    }}
                    className="mt-4 text-xs font-medium text-gray-500 hover:text-gray-900 underline underline-offset-2"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* Main content */}
          <section className="lg:col-span-8 xl:col-span-9">
            {/* Results header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin text-primary-500" />
                      <span>Loading resources...</span>
                    </span>
                  ) : (
                    <>
                      <span className="text-primary-600">{resources.length}</span>{' '}
                      {resources.length === 1 ? 'Resource' : 'Resources'}
                    </>
                  )}
                </h2>
                {!loading && (
                  <p className="text-sm text-gray-500">
                    {selectedCategory === 'all'
                      ? 'Showing all resources'
                      : `Filtered by ${categories.find(c => c.id === selectedCategory)?.name}`}
                  </p>
                )}
              </div>
              {resources.length > 0 && !loading && (
                <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                  <Sparkles className="w-4 h-4 text-primary-500" />
                  <span>All verified resources</span>
                </div>
              )}
            </div>

            {loading ? (
              <SkeletonLoader count={6} />
            ) : resources.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {resources.map((resource, index) => (
                  <div
                    key={resource._id || resource.id}
                    className="h-full animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <ResourceCard resource={{ ...resource, id: resource._id || resource.id }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-16 text-center animate-fade-in">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                  <Search className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No resources found</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
                  We couldn't find any resources matching your search criteria. Try adjusting your filters or search terms to discover more resources.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      handleCategoryChange('all')
                    }}
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Clear All Filters
                  </button>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-sm font-semibold rounded-lg shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 transition-all duration-200"
                  >
                    Clear Search
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default Resources

