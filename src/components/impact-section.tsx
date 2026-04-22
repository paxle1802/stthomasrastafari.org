const stats = [
  { value: '10+', label: 'Years Serving the Community' },
  { value: '500+', label: 'Community Members Engaged' },
  { value: '15+', label: 'Educational Programs' },
  { value: '3', label: 'Active Initiatives' },
]

export default function ImpactSection() {
  return (
    <section id="impact" className="bg-forest/5 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-bold text-forest md:text-4xl">
          Our Impact in St. Thomas
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-center text-gray-500">
          Rooted in the U.S. Virgin Islands, we serve our neighbors through
          cultural education, community programs, and sustainable practices that
          honor our heritage.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white p-8 text-center shadow-sm"
            >
              <p className="font-heading text-4xl font-bold text-gold">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
