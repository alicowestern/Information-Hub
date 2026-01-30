import { useState } from 'react'
import Button from '../components/Button'
import { Mail, MessageSquare, Clock, Send, CheckCircle2, MapPin } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setIsSubmitting(false)

      // Reset form after a delay
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', subject: '', message: '' })
      }, 5000)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email Us',
      detail: 'support@findhere.com',
      description: 'Our team is here to help you with any queries.'
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: 'Suggestions',
      detail: 'feedback@findhere.com',
      description: 'We love hearing your ideas for new features.'
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: 'Response Time',
      detail: 'Within 24 Hours',
      description: 'We strive to respond as quickly as possible.'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500 rounded-full blur-[100px]" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Connect with Us</h1>
            <p className="text-xl text-gray-300 font-light">
              Have suggestions or feedback? Our community grows through your input.
            </p>
          </div>
        </div>
      </section>

      <div className="container-custom py-20 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-sm">
              <h2 className="text-2xl font-bold text-white mb-8">Get in Touch</h2>
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-700 text-secondary flex items-center justify-center shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm uppercase tracking-wider">{info.title}</h3>
                      <p className="text-secondary font-semibold mb-1">{info.detail}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="bg-slate-800 rounded-2xl shadow-xl border border-slate-700 p-8 md:p-12">
              {submitted ? (
                <div className="text-center py-12 animate-fade-in">
                  <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4">Message Sent!</h2>
                  <p className="text-gray-300 text-lg mb-8 max-w-md mx-auto">
                    Thank you for your feedback. Our team has received your message and will get back to you shortly.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-10">
                    <h2 className="text-3xl font-bold text-white mb-3">Send a Message</h2>
                    <p className="text-gray-300 leading-relaxed">
                      Fill out the form below and we'll get back to you as soon as we can.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-white ml-1">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-slate-700 border border-slate-600 rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none text-white placeholder-gray-400"
                        placeholder="e.g. John Doe"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-white ml-1">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-slate-700 border border-slate-600 rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none text-white placeholder-gray-400"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label htmlFor="subject" className="text-sm font-bold text-white ml-1">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-slate-700 border border-slate-600 rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none text-white placeholder-gray-400"
                        placeholder="How can we help?"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label htmlFor="message" className="text-sm font-bold text-white ml-1">Message / Suggestions</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-slate-700 border border-slate-600 rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none text-white resize-none placeholder-gray-400"
                        placeholder="Tell us what's on your mind..."
                      />
                    </div>

                    <div className="md:col-span-2 pt-4">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full md:w-auto min-w-[200px] h-14"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending...' : (
                          <>
                            <span>Send Message</span>
                            <Send className="ml-2 w-4 h-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact

