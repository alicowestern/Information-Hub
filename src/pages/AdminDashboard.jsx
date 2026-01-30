import { useState, useEffect } from 'react'
import { api } from '../services/api'
import { Loader2, Check, X, AlertCircle, Shield } from 'lucide-react'
import Button from '../components/Button'

const AdminDashboard = () => {
    const [resources, setResources] = useState([])
    const [loading, setLoading] = useState(true)
    const [actionLoading, setActionLoading] = useState(null) // ID of resource being acted upon

    useEffect(() => {
        fetchPendingResources()
    }, [])

    const fetchPendingResources = async () => {
        try {
            const data = await api.getPendingResources()
            setResources(data)
        } catch (error) {
            console.error('Failed to fetch pending resources:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleVerify = async (id) => {
        setActionLoading(id)
        try {
            await api.verifyResource(id)
            // Remove from list
            setResources(prev => prev.filter(r => r._id !== id && r.id !== id))
        } catch (error) {
            console.error('Failed to verify resource:', error)
            alert('Failed to verify resource')
        } finally {
            setActionLoading(null)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to reject and delete this resource?')) return

        setActionLoading(id)
        try {
            await api.deleteResource(id)
            // Remove from list
            setResources(prev => prev.filter(r => r._id !== id && r.id !== id))
        } catch (error) {
            console.error('Failed to delete resource:', error)
            alert('Failed to delete resource')
        } finally {
            setActionLoading(null)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-900">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-900 py-12">
            <div className="container-custom">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                        <Shield className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                        <p className="text-gray-400">Manage and verify community submissions</p>
                    </div>
                </div>

                {resources.length === 0 ? (
                    <div className="bg-slate-800 rounded-xl border border-slate-700 p-12 text-center">
                        <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Check className="w-8 h-8 text-green-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">All Caught Up!</h3>
                        <p className="text-gray-400">There are no pending resources to review at the moment.</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {resources.map((resource) => (
                            <div
                                key={resource._id || resource.id}
                                className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col md:flex-row gap-6 hover:border-slate-600 transition-colors"
                            >
                                <div className="flex-grow">
                                    <div className="flex items-start justify-between mb-2">
                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 capitalize">
                                            {resource.category}
                                        </span>
                                        <span className="text-xs text-slate-500 font-mono">
                                            ID: {resource._id || resource.id}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{resource.title}</h3>
                                    <p className="text-gray-400 mb-4 line-clamp-2">{resource.description}</p>
                                    <div className="flex items-center gap-4 text-sm text-gray-500">
                                        <span className="truncate max-w-[200px]">{resource.url}</span>
                                        <span>•</span>
                                        <span className="capitalize">{resource.type}</span>
                                    </div>
                                </div>

                                <div className="flex md:flex-col gap-3 min-w-[140px] justify-center">
                                    <Button
                                        variant="primary"
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                                        onClick={() => handleVerify(resource._id || resource.id)}
                                        disabled={actionLoading === (resource._id || resource.id)}
                                    >
                                        {actionLoading === (resource._id || resource.id) ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <>
                                                <Check className="w-4 h-4 mr-2" />
                                                Approve
                                            </>
                                        )}
                                    </Button>
                                    <Button
                                        variant="danger"
                                        className="w-full bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-600/20"
                                        onClick={() => handleDelete(resource._id || resource.id)}
                                        disabled={actionLoading === (resource._id || resource.id)}
                                    >
                                        <X className="w-4 h-4 mr-2" />
                                        Reject
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default AdminDashboard
