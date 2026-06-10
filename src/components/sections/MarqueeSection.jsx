const items = [
  'Invisalign Diamond Provider',
  'Scanner iTero Element',
  'Planejamento DSD',
  'CRO-SP Certificado',
  'Tomografia Cone Beam',
  'Protocolo Nobel Biocare',
  'Cerâmica Ivoclar',
  'CAD/CAM Chairside',
  'Implantes Straumann',
  'Sedação Consciente',
  'ISO 9001 Odontológica',
  'Lentes e.max IPS',
]

export default function MarqueeSection() {
  return (
    <section
      className="bg-petrol-deep border-y border-ivory/5 py-5 overflow-hidden"
      aria-label="Tecnologias e certificações"
    >
      <div className="flex">
        <div className="marquee-track flex items-center gap-0 whitespace-nowrap" aria-hidden="true">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-4 px-6">
              <span className="font-body text-[11px] text-ivory/50 tracking-[0.15em] uppercase">
                {item}
              </span>
              <span className="w-1 h-1 rounded-full bg-copper/50 flex-shrink-0" />
            </span>
          ))}
        </div>
      </div>
      {/* Accessible text hidden but present for SR */}
      <p className="sr-only">
        Tecnologias e certificações: {items.join(', ')}
      </p>
    </section>
  )
}
