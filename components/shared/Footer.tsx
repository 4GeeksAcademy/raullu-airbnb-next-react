const footerGroups = [
  {
    title: "Asistencia",
    items: [
      "Centro de ayuda",
      "Ayuda: problema de seguridad",
      "AirCover",
      "Lucha contra la discriminación",
      "Ayuda a la discapacidad",
      "Opciones de cancelación",
      "¿Problemas en el barrio?",
    ],
  },
  {
    title: "Cómo ser anfitrión",
    items: [
      "Pon tu casa en Airbnb",
      "Pon tu hotel en Airbnb",
      "Pon tu experiencia en Airbnb",
      "Pon tu servicio en Airbnb",
      "AirCover para anfitriones",
      "Recursos para anfitriones",
      "Centro de la comunidad",
      "Ser un anfitrión responsable",
      "Apúntate a una clase gratuita sobre la actividad de los anfitriones",
      "Encuentra un coanfitrión",
      "Invita a un anfitrión",
    ],
  },
  {
    title: "Airbnb",
    items: [
      "Lanzamiento de verano de 2026",
      "Newsroom",
      "Empleo",
      "Inversores",
      "Tarjetas regalo",
      "Estancias con Airbnb.org",
    ],
  },
];

const Footer = () => (
  <footer className="mt-12 border-t border-zinc-200 bg-zinc-50 text-zinc-800">
    <div className="mx-auto max-w-7xl px-5 py-9 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
        {footerGroups.map((group) => (
          <section key={group.title} className="border-b border-zinc-200 pb-6 last:border-b-0 md:border-0 md:pb-0">
            <h2 className="text-sm font-semibold">{group.title}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {group.items.map((item) => (
                <li key={item} className="leading-5 text-zinc-700">{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-5 border-t border-zinc-200 pt-5 text-sm md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-2 gap-y-1 text-zinc-700">
          <span>© 2026 Airbnb, Inc.</span>
          <span aria-hidden="true">·</span>
          <span>Privacidad</span>
          <span aria-hidden="true">·</span>
          <span>Condiciones</span>
          <span aria-hidden="true">·</span>
          <span>Datos de la empresa</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 font-medium">
          <span className="inline-flex items-center gap-2">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
              <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            Español (ES)
          </span>
          <span>€ EUR</span>
          <span aria-label="Redes sociales" className="flex items-center gap-4 text-lg">
            <span aria-hidden="true">f</span>
            <span aria-hidden="true">𝕏</span>
            <span aria-hidden="true">◎</span>
          </span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;