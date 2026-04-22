const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-forest px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        {/* Top row */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="font-heading text-lg font-bold">
            St. Thomas Rastafari Collective
          </p>
          <div className="flex gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="my-8 border-white/20" />

        {/* Bottom row */}
        <div className="text-center text-sm text-white/60">
          <p>&copy; 2021 St. Thomas Rastafari Collective. All rights reserved.</p>
          <p className="mt-2">
            St. Thomas Rastafari Collective is a registered 501(c)(3) nonprofit
            organization. All donations are tax-deductible to the extent allowed
            by law.
          </p>
        </div>
      </div>
    </footer>
  )
}
