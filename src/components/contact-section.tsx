import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-bold text-forest md:text-4xl">
          Get In Touch
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-center text-gray-500">
          Have questions or want to get involved? We would love to hear from you.
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Contact form */}
          <div>
            {submitted ? (
              <div className="flex h-full items-center justify-center rounded-xl border border-forest/20 bg-forest/5 p-10">
                <div className="text-center">
                  <p className="font-heading text-2xl font-bold text-forest">
                    Thank You!
                  </p>
                  <p className="mt-2 text-gray-600">
                    We have received your message and will be in touch soon.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/30"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/30"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/30"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-light"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-start gap-4">
              <Mail className="mt-0.5 shrink-0 text-gold" size={24} />
              <div>
                <p className="font-medium text-forest">Email</p>
                <a
                  href="mailto:delano.francis@stthomasrastafari.org"
                  className="text-gray-600 transition-colors hover:text-forest"
                >
                  delano.francis@stthomasrastafari.org
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 shrink-0 text-gold" size={24} />
              <div>
                <p className="font-medium text-forest">Address</p>
                <p className="text-gray-600">
                  St. Thomas, U.S. Virgin Islands 00802
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
