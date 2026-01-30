import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import ResourceCard from '../components/ResourceCard'
import Button from '../components/Button'
import { User, Mail, Calendar, LogOut, Plus, ExternalLink, Loader2, AlertCircle } from 'lucide-react'

const Profile = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [userResources, setUserResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [resourcesLoading, setResourcesLoading] = useState(true)

  useEffect(() => {
    const currentUser = api.getCurrentUser()
    if (!currentUser) {
      navigate('/auth')
      return
    }
    setUser(currentUser)
    setLoading(false)
    fetchUserResources(currentUser)
  }, [])

  const fetchUserResources = async (currentUser) => {
    if (!currentUser) return

    setResourcesLoading(true)
    try {
      // Try to fetch user's resources from API
      try {
        const resources = await api.getUserResources(currentUser._id || currentUser.id)
        setUserResources(resources)
      } catch (apiError) {
        // Fallback to localStorage
        console.log('API not available, fetching from localStorage:', apiError)
        const storedResources = JSON.parse(localStorage.getItem('userResources') || '[]')
        const userResources = storedResources.filter(
          r => r.userId === (currentUser._id || currentUser.id) || r.userEmail === currentUser.email
        )
        setUserResources(userResources)
      }
    } catch (error) {
      console.log('Error fetching user resources:', error)
      // Fallback to localStorage
      const storedResources = JSON.parse(localStorage.getItem('userResources') || '[]')
      const userResources = storedResources.filter(
        r => r.userId === (currentUser?._id || currentUser?.id) || r.userEmail === currentUser?.email
      )
      setUserResources(userResources)
    } finally {
      setResourcesLoading(false)
    }
  }

  const handleLogout = () => {
    api.logout()
    navigate('/')
    window.location.reload() // Refresh to update header
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="container-custom max-w-6xl">
        {/* Profile Header */}
        <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{user.name || 'User'}</h1>
                <div className="flex flex-col gap-2 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  {user.role && (
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${user.role === 'admin'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'bg-slate-700 text-gray-300 border border-slate-600'
                        }`}>
                        {user.role === 'admin' ? 'Admin' : 'Member'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/share-resource">
                <Button variant="primary" className="w-full sm:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Share Resource
                </Button>
              </Link>
              <Button variant="outline" onClick={handleLogout} className="w-full sm:w-auto">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 p-6">
            <div className="text-3xl font-bold text-white mb-1">{userResources.length}</div>
            <div className="text-sm text-gray-400">Resources Shared</div>
          </div>
          <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 p-6">
            <div className="text-3xl font-bold text-white mb-1">
              {userResources.filter(r => r.status === 'verified').length}
            </div>
            <div className="text-sm text-gray-400">Verified Resources</div>
          </div>
          <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 p-6">
            <div className="text-3xl font-bold text-white mb-1">
              {userResources.filter(r => r.featured).length}
            </div>
            <div className="text-sm text-gray-400">Featured Resources</div>
          </div>
        </div>

        {/* My Resources Section */}
        <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">My Shared Resources</h2>
            <Link to="/share-resource">
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add New
              </Button>
            </Link>
          </div>

          {resourcesLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          ) : userResources.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No resources yet</h3>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                You haven't shared any resources yet. Start contributing to the community by sharing your first resource!
              </p>
              <Link to="/share-resource">
                <Button variant="primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Share Your First Resource
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userResources.map(resource => (
                <div key={resource._id || resource.id} className="relative">
                  <ResourceCard resource={resource} />
                  {resource.status === 'pending' && (
                    <div className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">
                      Pending Review
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* How to Access Shared Resources Info */}
        <div className="mt-8 bg-slate-800 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <ExternalLink className="w-5 h-5 text-indigo-400" />
            How to Access Your Shared Resources
          </h3>
          <div className="space-y-3 text-sm text-gray-300">
            <p>
              <strong>1. After Sharing:</strong> When you submit a resource through the "Share Resource" page, it's sent for review.
            </p>
            <p>
              <strong>2. Review Process:</strong> Resources are reviewed by admins to ensure quality. Once verified, they appear in the main Resources page.
            </p>
            <p>
              <strong>3. Viewing Your Resources:</strong> All your shared resources appear in this profile page. You can see their status (pending, verified, featured).
            </p>
            <p>
              <strong>4. Finding in Main List:</strong> Once verified, your resources will appear when browsing the Resources page. They'll be searchable and filterable like all other resources.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
