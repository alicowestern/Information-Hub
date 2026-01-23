import { Link } from 'react-router-dom'
import Button from '../components/Button'

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-16">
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
          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Purpose</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Information Hub was created to solve a common problem: finding reliable, high-quality 
              learning resources in the vast sea of online content. We curate and organize the best 
              articles, videos, courses, and tools so you can focus on learning instead of searching.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Our mission is to make quality education accessible and discoverable for everyone, 
              whether you're a student just starting out or a developer looking to expand your skills.
            </p>
          </section>

          {/* Who It's For Section */}
          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Who Is This For?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-primary-50 rounded-lg">
                <div className="text-4xl mb-4">🎓</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Students</h3>
                <p className="text-gray-700">
                  Whether you're in high school, college, or pursuing self-education, 
                  find resources that match your learning style and goals.
                </p>
              </div>
              <div className="p-6 bg-primary-50 rounded-lg">
                <div className="text-4xl mb-4">💻</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Developers</h3>
                <p className="text-gray-700">
                  Stay updated with the latest technologies, frameworks, and best practices 
                  in software development.
                </p>
              </div>
              <div className="p-6 bg-primary-50 rounded-lg">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Career Changers</h3>
                <p className="text-gray-700">
                  Transitioning into tech? Find structured learning paths and resources 
                  to help you make the switch.
                </p>
              </div>
              <div className="p-6 bg-primary-50 rounded-lg">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Lifelong Learners</h3>
                <p className="text-gray-700">
                  Explore new topics, deepen your knowledge, and discover resources 
                  across various domains.
                </p>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">What We Offer</h2>
            <ul className="space-y-4">
              <li className="flex items-start space-x-4">
                <span className="text-2xl">✨</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Curated Resources</h3>
                  <p className="text-gray-700">
                    Every resource is carefully selected for quality and relevance. 
                    We only include official sources and reputable platforms.
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <span className="text-2xl">🏷️</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Organized by Category</h3>
                  <p className="text-gray-700">
                    Resources are organized into clear categories like Programming, AI, 
                    Cloud Computing, and Cybersecurity for easy navigation.
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <span className="text-2xl">🔍</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Easy Discovery</h3>
                  <p className="text-gray-700">
                    Powerful search and filtering tools help you find exactly what you're 
                    looking for quickly and efficiently.
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <span className="text-2xl">🔗</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Direct to Source</h3>
                  <p className="text-gray-700">
                    All resources link directly to their official sources. 
                    We're a discovery platform, not a content aggregator.
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <span className="text-2xl">🆓</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Free to Use</h3>
                  <p className="text-gray-700">
                    Information Hub is completely free. No accounts, no subscriptions, 
                    no hidden costs. Just quality resources at your fingertips.
                  </p>
                </div>
              </li>
            </ul>
          </section>

          {/* CTA Section */}
          <section className="bg-primary-600 rounded-lg shadow-md p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
            <p className="text-xl text-primary-100 mb-6">
              Explore our curated collection of learning resources today.
            </p>
            <Link to="/resources">
              <Button variant="secondary" size="lg">
                Browse Resources
              </Button>
            </Link>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About

