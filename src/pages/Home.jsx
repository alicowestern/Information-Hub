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
      {/* Immersive Background Video Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        {/* Background Video Element */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            src="/hero-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Subtle gradient overlay only at edges for text readability - lighter top */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900" />
        </div>

        {/* Content Container */}
        <div className="container-custom relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">

            {/* Subtle Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 mb-8 shadow-lg">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-sm font-medium text-white tracking-wide font-sans">Curated & verified by developers</span>
            </div>

            {/* Headline - Confident & Benefit-Driven */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-8 leading-tight tracking-tight drop-shadow-lg">
              Master your skills with <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">trusted tech resources</span>
            </h1>

            {/* Subheadline - Human & Reassuring */}
            <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-2xl mx-auto font-sans font-light drop-shadow-md">
              Hand-picked articles, tools, and courses reviewed by the community.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/resources">
                <Button
                  variant="primary"
                  size="lg"
                  className="h-12 px-8 text-base font-semibold rounded-full bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 transition-all duration-300"
                >
                  Explore Resources
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/share-resource">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-base font-semibold rounded-full bg-transparent border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/30 backdrop-blur-sm transition-all duration-300"
                >
                  Share a Resource
                </Button>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Resources Section */}
      <section className="py-24 bg-slate-900">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Featured Verified Resources
              </h2>
              <p className="text-lg text-gray-300 max-w-xl">
                Hand-picked high-quality resources to accelerate your learning.
              </p>
            </div>
            <Link to="/resources" className="hidden md:inline-flex items-center font-bold text-secondary hover:underline">
              View all resources <ArrowRight className="ml-1 w-4 h-4 ml-1.5" />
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
            <div className="text-center py-12 bg-slate-800 rounded-2xl border border-slate-700">
              <p className="text-gray-400">No featured resources available at the moment.</p>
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
      <section className="py-24 bg-slate-800 border-t border-slate-700">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Explore by Category
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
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
      {/* Premium CTA Section */}
      <section className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
        {/* Ambient background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">


            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white tracking-tight drop-shadow-lg">
              Ready to verify & share?
            </h2>

            <p className="text-xl text-gray-300 mb-10 font-sans font-light leading-relaxed drop-shadow-md">
              Join a community of developers dedicated to curating the best tech resources.
              Your contribution helps thousands learn faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/share-resource">
                <Button
                  variant="primary"
                  size="lg"
                  className="h-14 px-8 text-lg rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 shadow-lg shadow-indigo-900/20 border border-white/10"
                >
                  Share Now
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-14 px-8 text-lg rounded-full border-slate-700 text-gray-300 hover:text-white hover:bg-slate-800 hover:border-slate-600"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

