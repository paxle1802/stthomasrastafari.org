import { ArrowDown } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="bg-cream px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold leading-tight text-forest md:text-5xl lg:text-6xl">
          Preserving Heritage, Empowering Community
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-600 md:text-xl">
          Dedicated to preserving the rich cultural heritage and spiritual values
          of the Rastafari movement in the U.S. Virgin Islands through education,
          social justice, and sustainable living.
        </p>
        <a
          href="#about"
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-forest px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-forest-light"
        >
          Learn More
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  )
}
