import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { resources, categories } from '../data/mockData'
import ResourceCard from '../components/ResourceCard'
import CategoryIcon from '../components/CategoryIcon'
import { Search, Filter, X } from 'lucide-react'

const Resources = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filteredResources, setFilteredResources] = useState(resources)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')

  useEffect(() => {
    let filtered = resources

    // Filter by category
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(resource => resource.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(resource =>
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.tags.some(tag => tag.toLowerCase().includes(query)) ||
        resource.source.toLowerCase().includes(query)
      )
    }

    setFilteredResources(filtered)
  }, [searchQuery, selectedCategory])

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    // Update URL without page reload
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
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="resource-search">
                  Search
                </label>
                <div className="relative group">
                  <input
                    id="resource-search"
                    type="text"
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none"
                  />
                  <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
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
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {filteredResources.length} Resource{filteredResources.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="hidden sm:block text-sm text-gray-500">
                Showing {selectedCategory === 'all' ? 'all' : categories.find(c => c.id === selectedCategory)?.name} resources
              </div>
            </div>

            {filteredResources.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredResources.map(resource => (
                  <div key={resource.id} className="h-full">
                    <ResourceCard resource={resource} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No matches found</h3>
                <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                  We couldn't find any resources matching your search. Try adjusting your filters or search terms.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    handleCategoryChange('all')
                  }}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default Resources

