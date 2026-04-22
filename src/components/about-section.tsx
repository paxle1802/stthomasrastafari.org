import { BookOpen, Users, Leaf } from 'lucide-react'

const pillars = [
  {
    icon: BookOpen,
    title: 'Cultural Preservation',
    description:
      'Safeguarding the traditions, music, art, and oral histories of Virgin Islands Rastafari for current and future generations.',
  },
  {
    icon: Users,
    title: 'Community Empowerment',
    description:
      'Programs for youth development, education, and social justice advocacy that strengthen our bonds and uplift our neighborhoods.',
  },
  {
    icon: Leaf,
    title: 'Holistic / Ital Living',
    description:
      'Promoting sustainable agriculture, natural wellness, and environmental stewardship rooted in Rastafari principles.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-bold text-forest md:text-4xl">
          Our Pillars
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-center text-gray-500">
          Three foundations guide our work in the U.S. Virgin Islands.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <pillar.icon className="mb-5 text-gold" size={40} strokeWidth={1.5} />
              <h3 className="mb-3 text-xl font-semibold text-forest">{pillar.title}</h3>
              <p className="leading-relaxed text-gray-600">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
