import Link from "next/link";

const footerLinks = [
  {
    title: "Platform",
    links: [
      { label: "Visa Finder", href: "/visa-finder" },
      { label: "Countries", href: "/countries" },
      { label: "Job Engine", href: "/jobs" },
      { label: "Egypt Pipeline", href: "/egypt-pipeline" },
    ],
  },
  {
    title: "Regions",
    links: [
      { label: "Europe", href: "/countries?region=Europe" },
      { label: "Gulf States", href: "/countries?region=Gulf" },
      { label: "Anglo Countries", href: "/countries?region=Anglo" },
      { label: "Asia", href: "/countries?region=Asia" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Official Sources", href: "#" },
      { label: "Scoring System", href: "/visa-finder" },
      { label: "Document Checklist", href: "/egypt-pipeline" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t mt-24" style={{ borderColor: "var(--glass-border)" }}>
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                MG
              </div>
              <span className="font-bold text-lg text-white">Al-Mohtaref</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              The most comprehensive migration intelligence platform for Egyptian citizens.
              Verified data. Real pathways. Zero guesswork.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-blue-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: "var(--glass-border)" }}>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Al-Mohtaref Global Gateway. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Data sourced from official government portals. Not legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
