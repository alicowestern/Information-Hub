import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { categories } from '../data/mockData'
import { CheckCircle2, AlertCircle } from 'lucide-react'

const ShareResource = () => {
    const [formData, setFormData] = useState({
        title: '',
        url: '',
        description: '',
        category: '',
        type: 'Article'
    })

    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        // Simulate API submission
        setTimeout(() => {
            setIsSubmitted(true)
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 800)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    if (isSubmitted) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in border border-gray-100">
                    <div className="w-16 h-16 bg-success-100 text-success-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Submission Received!</h2>
                    <p className="text-gray-600 mb-8">
                        Thank you for sharing. Your resource <strong>{formData.title}</strong> has been submitted for review. Once verified, it will be added to the hub.
                    </p>
                    <div className="flex flex-col gap-3">
                        <Link to="/resources">
                            <Button variant="primary" className="w-full justify-center">
                                Browse Resources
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
        <div className="py-12 md:py-20 bg-gray-50">
            <div className="container-custom max-w-2xl">
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Share a Resource
                    </h1>
                    <p className="text-lg text-gray-600">
                        Know a great article, course, or tool? Share it with the community.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10">
                    <div className="bg-primary-50 border border-primary-100 rounded-lg p-4 mb-8 flex gap-3">
                        <AlertCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <p className="text-sm text-primary-800">
                            All submissions are reviewed by our team to assign the <strong>Verified</strong> badge. Please ensure the link is direct and high-quality.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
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
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>

                        <div>
                            <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1">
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
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                                    Category
                                </label>
                                <select
                                    id="category"
                                    name="category"
                                    required
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white transition-all"
                                >
                                    <option value="">Select a category</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                                    Type
                                </label>
                                <select
                                    id="type"
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white transition-all"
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
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                Description (Optional)
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                rows={3}
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Why is this resource useful?"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                            />
                        </div>

                        <div className="pt-4">
                            <Button type="submit" variant="primary" size="lg" className="w-full justify-center text-base py-3">
                                Submit Resource
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ShareResource
