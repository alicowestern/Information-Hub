import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/mockData'
import CategoryCard from '../components/CategoryCard'
import ResourceCard from '../components/ResourceCard'
import SkeletonLoader from '../components/SkeletonLoader'
import Button from '../components/Button'
import { ArrowRight, Sparkles, Loader2 } from 'lucide-react'
import { api } from '../services/api'

const Home = () => {
  const [featuredResources, setFeaturedResources] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeatured = async () => {
      setLoading(true)
      try {
        // Try API first
        const data = await Promise.race([
          api.getResources(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 1000))
        ])
        const featured = data.filter(r => r.featured).slice(0, 3)
        if (featured.length > 0) {
          setFeaturedResources(featured)
          setLoading(false)
          return
        }
      } catch (error) {
        console.log('Using mock data for featured resources')
      }
      
      // Fallback to mock data
      const { resources } = await import('../data/mockData')
      setFeaturedResources(resources.filter(r => r.featured).slice(0, 3))
      setLoading(false)
    }
    fetchFeatured()
  }, [])

  return (
    <div>
      {/* Modern Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-gray-50">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-200/50 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-200/50 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-pulse delay-1000" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-warning-500" />
              <span className="text-sm font-medium text-gray-600">The #1 curated tech resource platform</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight text-gray-900 animate-slide-up">
              Master your craft with <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600">
                verified resources
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-gray-600 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Stop wasting time searching. Access the best articles, courses, and tools, curated by experts and verified by the community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link to="/resources">
                <Button variant="primary" size="lg" className="h-14 px-8 text-lg shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/30 transition-all">
                  Explore Library
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/share-resource">
                <Button variant="secondary" size="lg" className="h-14 px-8 text-lg bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 shadow-sm">
                  Submit Resource
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Featured Verified Resources
              </h2>
              <p className="text-lg text-gray-600 max-w-xl">
                Hand-picked high-quality resources to accelerate your learning.
              </p>
            </div>
            <Link to="/resources" className="hidden md:inline-flex items-center font-medium text-primary-600 hover:text-primary-700">
              View all resources <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <SkeletonLoader count={3} />
          ) : featuredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredResources.map((resource, index) => (
                <div
                  key={resource._id || resource.id}
                  className="h-full animate-fade-in stagger-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ResourceCard resource={{ ...resource, id: resource._id || resource.id }} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-200">
              <p className="text-gray-600">No featured resources available at the moment.</p>
            </div>
          )}

          <div className="text-center md:hidden">
            <Link to="/resources">
              <Button variant="outline" size="lg" className="w-full">
                View All Resources
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse learning resources organized by topic. Find exactly what you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-900 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary-600/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Ready to contribute?
          </h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Join thousands of developers sharing knowledge. Submit a resource today and help the community grow.
          </p>
          <Link to="/share-resource">
            <Button variant="secondary" size="lg" className="h-14 px-10 text-lg bg-white text-primary-900 hover:bg-gray-50 border-none shadow-xl">
              Share a Resource
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

