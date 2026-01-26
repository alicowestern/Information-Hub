import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { GraduationCap, Code2, Rocket, BookOpen, Sparkles, LayoutGrid, Search, Link as LinkIcon, Gift } from 'lucide-react'

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Information Hub</h1>
            <p className="text-xl text-primary-100">
              Your centralized platform for discovering high-quality learning resources
            </p>
          </div>
        </div>
      </section>

      <div className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          {/* Purpose Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Purpose</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Information Hub was created to solve a common problem: finding reliable, high-quality
              learning resources in the vast sea of online content. We curate and organize the best
              articles, videos, courses, and tools so you can focus on learning instead of searching.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our mission is to make quality education accessible and discoverable for everyone,
              whether you're a student just starting out or a developer looking to expand your skills.
            </p>
          </section>

          {/* Who It's For Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Who Is This For?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-primary-50 rounded-xl border border-primary-100">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Students</h3>
                <p className="text-gray-600">
                  Whether you're in high school, college, or pursuing self-education,
                  find resources that match your learning style and goals.
                </p>
              </div>
              <div className="p-6 bg-secondary-50 rounded-xl border border-secondary-100">
                <div className="w-12 h-12 bg-secondary-100 text-secondary-600 rounded-lg flex items-center justify-center mb-4">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Developers</h3>
                <p className="text-gray-600">
                  Stay updated with the latest technologies, frameworks, and best practices
                  in software development.
                </p>
              </div>
              <div className="p-6 bg-warning-50 rounded-xl border border-warning-100">
                <div className="w-12 h-12 bg-warning-100 text-warning-600 rounded-lg flex items-center justify-center mb-4">
                  <Rocket className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Career Changers</h3>
                <p className="text-gray-600">
                  Transitioning into tech? Find structured learning paths and resources
                  to help you make the switch.
                </p>
              </div>
              <div className="p-6 bg-success-50 rounded-xl border border-success-100">
                <div className="w-12 h-12 bg-success-100 text-success-600 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Lifelong Learners</h3>
                <p className="text-gray-600">
                  Explore new topics, deepen your knowledge, and discover resources
                  across various domains.
                </p>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">What We Offer</h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Curated Resources</h3>
                  <p className="text-gray-600">
                    Every resource is carefully selected for quality and relevance.
                    We only include official sources and reputable platforms.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                  <LayoutGrid className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Organized by Category</h3>
                  <p className="text-gray-600">
                    Resources are organized into clear categories like Programming, AI,
                    Cloud Computing, and Cybersecurity for easy navigation.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                  <Search className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Easy Discovery</h3>
                  <p className="text-gray-600">
                    Powerful search and filtering tools help you find exactly what you're
                    looking for quickly and efficiently.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                  <LinkIcon className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Direct to Source</h3>
                  <p className="text-gray-600">
                    All resources link directly to their official sources.
                    We're a discovery platform, not a content aggregator.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Free to Use</h3>
                  <p className="text-gray-600">
                    Information Hub is completely free. No accounts, no subscriptions,
                    no hidden costs. Just quality resources at your fingertips.
                  </p>
                </div>
              </li>
            </ul>
          </section>

          {/* CTA Section */}
          <section className="bg-primary-600 rounded-2xl shadow-xl shadow-primary-500/20 p-8 md:p-12 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -ml-16 -mb-16 blur-2xl"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                Explore our curated collection of learning resources today.
              </p>
              <Link to="/resources">
                <Button variant="secondary" size="lg" className="h-12 px-8 shadow-lg">
                  Browse Resources
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About

