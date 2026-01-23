import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { resources, categories } from '../data/mockData'
import ResourceCard from '../components/ResourceCard'
import CategoryIcon from '../components/CategoryIcon'

const Resources = () => {
  const [searchParams] = useSearchParams()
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
    window.history.replaceState({}, '', `${window.location.pathname}?${newSearchParams.toString()}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top band */}
      <div className="border-b bg-gradient-to-b from-white to-gray-50">
        <div className="container-custom py-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 tracking-tight">
              Resources
            </h1>
            <p className="text-lg text-gray-600">
              Find articles, videos, courses, and tools by topic. When you click a resource, we’ll send you to the official source.
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          {/* Sidebar filters */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 lg:sticky lg:top-24">
              <div className="mb-4">
                <h2 className="text-base font-semibold text-gray-900">Search & filter</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Narrow things down, or leave it open and scroll.
                </p>
              </div>

              {/* Search Bar */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="resource-search">
                  Search
                </label>
                <div className="relative">
                  <input
                    id="resource-search"
                    type="text"
                    placeholder="Keyword, tag, or site (React, AWS, MDN)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <svg
                    className="absolute left-3 top-3.5 h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Topic Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="topic-filter">
                  Topic
                </label>
                <select
                  id="topic-filter"
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                >
                  <option value="all">All topics</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quick topics */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Quick topics</p>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 5).map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategoryChange(category.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 ${
                        selectedCategory === category.id
                          ? 'border-primary-200 bg-primary-50 text-primary-800'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <CategoryIcon name={category.icon} className="h-4 w-4" />
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Filters Display */}
              {(selectedCategory !== 'all' || searchQuery) && (
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {selectedCategory !== 'all' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800">
                        Topic: {categories.find(c => c.id === selectedCategory)?.name}
                        <button
                          onClick={() => handleCategoryChange('all')}
                          className="ml-2 hover:text-primary-600"
                          aria-label="Clear topic filter"
                        >
                          ×
                        </button>
                      </span>
                    )}
                    {searchQuery && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                        Match: "{searchQuery}"
                        <button
                          onClick={() => setSearchQuery('')}
                          className="ml-2 hover:text-gray-600"
                          aria-label="Clear search"
                        >
                          ×
                        </button>
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Product intent */}
              <div className="mt-5 pt-5 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900">Why this exists</h3>
                <p className="text-sm text-gray-600 mt-2">
                  The internet is noisy. This is a short list of solid resources that point to the official source—no reposts, no paywalls surprise.
                </p>

                <div className="mt-4 space-y-3">
                  <div className="rounded-lg bg-gray-50 border border-gray-200 p-3">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Save for later</span>: bookmarking is on the roadmap. For now, open a resource and keep the tab, or copy the link.
                    </p>
                  </div>

                  <div className="rounded-lg bg-primary-50 border border-primary-100 p-3">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Add to the list</span>: found something great?{' '}
                      <Link to="/contact" className="text-primary-700 hover:text-primary-800 font-medium underline underline-offset-2">
                        Send a suggestion
                      </Link>
                      . We’re aiming for quality over quantity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <section className="mt-8 lg:mt-0 lg:col-span-8 xl:col-span-9">
            {/* Results header */}
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-gray-600">
                  <span className="font-semibold text-gray-900">{filteredResources.length}</span> result{filteredResources.length !== 1 ? 's' : ''}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Tip: open a resource for the full write-up and the official link. Saving for later is coming.
                </p>
              </div>
            </div>

            {filteredResources.length > 0 ? (
              <>
                {/* Featured section (visual hierarchy) */}
                {filteredResources.some(r => r.featured) && (
                  <div className="mb-10">
                    <div className="flex items-baseline justify-between gap-4 mb-4">
                      <h2 className="text-lg font-semibold text-gray-900">Featured</h2>
                      <p className="text-sm text-gray-500">Good starting points if you’re not sure where to begin.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredResources
                        .filter(r => r.featured)
                        .map(resource => (
                          <div key={resource.id} className="md:odd:translate-y-2">
                            <ResourceCard resource={resource} />
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Regular resources */}
                <div className="mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">All results</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredResources
                    .filter(r => !r.featured)
                    .map(resource => (
                      <div key={resource.id} className="xl:odd:translate-y-1">
                        <ResourceCard resource={resource} />
                      </div>
                    ))}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">We couldn’t find a match</h3>
                <p className="text-gray-600 mb-6">
                  Try a different keyword, or switch the topic filter back to “All topics”. If you’re stuck, clear everything and browse.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    handleCategoryChange('all')
                  }}
                  className="text-primary-600 hover:text-primary-700 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500"
                >
                  Reset search and filters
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

