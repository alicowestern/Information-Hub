import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import { categories } from '../data/mockData'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { api } from '../services/api'

const ShareResource = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    description: '',
    category: '',
    type: 'Article'
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)

  useEffect(() => {
    const currentUser = api.getCurrentUser()
    if (!currentUser) {
      // Optional: Redirect or just show message
      setUser(null)
    } else {
      setUser(currentUser)
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      navigate('/auth')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Try to submit to API
      try {
        await api.createResource(formData)
      } catch (apiError) {
        // If API fails, store in localStorage for frontend-only mode
        console.log('API not available, storing in localStorage:', apiError)
        const newResource = {
          id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          _id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          ...formData,
          userId: user._id || user.id,
          userName: user.name,
          userEmail: user.email,
          status: 'pending',
          createdAt: new Date().toISOString(),
          source: new URL(formData.url).hostname.replace('www.', ''),
          featured: false,
          tags: []
        }

        // Get existing resources from localStorage
        const existingResources = JSON.parse(localStorage.getItem('userResources') || '[]')
        existingResources.push(newResource)
        localStorage.setItem('userResources', JSON.stringify(existingResources))

        // Also add to all resources list
        const allResources = JSON.parse(localStorage.getItem('allResources') || '[]')
        allResources.push(newResource)
        localStorage.setItem('allResources', JSON.stringify(allResources))
      }

      setIsSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError(err.message || 'Failed to submit resource')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-xl p-8 text-center animate-fade-in border border-slate-700">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Submission Received!</h2>
          <p className="text-gray-300 mb-8">
            Thank you for sharing, <strong>{user.name}</strong>. Your resource <strong>{formData.title}</strong> has been submitted for review. Once verified, it will be added to the hub.
          </p>
          <div className="flex flex-col gap-3">
            <Link to="/profile">
              <Button variant="primary" className="w-full justify-center">
                View My Resources
              </Button>
            </Link>
            <Link to="/resources">
              <Button variant="outline" className="w-full justify-center">
                Browse All Resources
              </Button>
            </Link>
            <button
              onClick={() => {
                setIsSubmitted(false)
                setFormData({ title: '', url: '', description: '', category: '', type: 'Article' })
              }}
              className="text-gray-500 hover:text-gray-700 text-sm font-medium"
            >
              Submit another resource
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-12 md:py-24 bg-slate-900">
      <div className="container-custom max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Share a Resource
          </h1>
          <p className="text-lg text-gray-300 font-light">
            Know a great article, course, or tool? Share it with the community.
          </p>
        </div>

        <div className="bg-slate-800 rounded-2xl shadow-xl border border-slate-700 p-8 md:p-12 mb-12">
          {!user ? (
            <div className="text-center py-8">
              <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Login Required</h3>
              <p className="text-gray-400 mb-6">You need to be logged in to submit a resource.</p>
              <Link to="/auth">
                <Button variant="primary">Log In / Sign Up</Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4 mb-8 flex gap-3">
                <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-300">
                  All submissions are reviewed by our team to assign the <strong>Verified</strong> badge. Please ensure the link is direct and high-quality.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">
                    Resource Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. The Complete Guide to Flexbox"
                    className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="url" className="block text-sm font-medium text-gray-300 mb-1">
                    URL
                  </label>
                  <input
                    type="url"
                    id="url"
                    name="url"
                    required
                    value={formData.url}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-1">
                      Category
                    </label>
                    <select
                      id="category"
                      name="category"
                      required
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-700 text-white focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    >
                      <option value="">Select a category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-300 mb-1">
                      Type
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-700 text-white focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    >
                      <option>Article</option>
                      <option>Video</option>
                      <option>Course</option>
                      <option>Tool</option>
                      <option>Documentation</option>
                      <option>Book</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
                    Description (Optional)
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Why is this resource useful?"
                    className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isLoading}
                    className="w-full justify-center text-base py-3"
                  >
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Submit Resource'}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Suggestion / Contact Section */}
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6 animate-fade-in">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Can't find a category?</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              If you have suggestions for new categories or want to provide feedback on the platform,
              we'd love to hear from you.
            </p>
          </div>
          <Link to="/contact">
            <Button variant="secondary" className="whitespace-nowrap shadow-md">
              Send Suggestion
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ShareResource
