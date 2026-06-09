interface Partner {
  name: string;
  url: string;
  logo: string;      /* WebP or SVG — primary */
  logoPng?: string;  /* PNG fallback for browsers without WebP */
  darkBg?: boolean;
}

const PARTNERS: Partner[] = [
  {
    name: 'S-Marketing',
    url: 'https://s-marketing.it',
    logo: '/partner-smarketing-nobg.webp',
    logoPng: '/partner-smarketing-nobg.png',
  },
  {
    name: 'Apuana SB',
    url: 'https://apuanasb.it/',
    logo: '/partner-apuana.svg',
  },
  {
    name: 'Factorybook',
    url: 'https://www.factorybook.it/',
    logo: '/partner-factorybook.svg',
    darkBg: true,
  },
  {
    name: 'Artigiano Digitale',
    url: 'https://artigianodigitale.tech/',
    logo: '/partner-artigianodigitale.png',
  },
  {
    name: 'Turini Rental Driver',
    url: 'https://www.turinirentaldriver.it/',
    logo: '/partner-turini.webp',
    logoPng: '/partner-turini.png',
    darkBg: true,
  },
  {
    name: 'Salsafactory',
    url: 'https://www.facebook.com/salsafactoryitalia/',
    logo: '/logo-salsafactory-nobg.webp',
    logoPng: '/logo-salsafactory-nobg.png',
    darkBg: true,
  },
  {
    name: 'Associazione 8puntozero',
    url: 'https://www.8puntozero.it/',
    logo: '/logo-8puntozero-nobg.webp',
    logoPng: '/logo-8puntozero-nobg.png',
    darkBg: true,
  },
  {
    name: 'Ristorante Marrakech',
    url: 'https://ristorante-marrakech-altopascio.it/',
    logo: '/logo-marrakech-nobg.webp',
    logoPng: '/logo-marrakech-nobg.png',
    darkBg: true,
  },
  {
    name: 'Chalet i Poggetti',
    url: 'https://www.chaletipoggetti.com/',
    logo: '/logo-chalet-poggetti.webp',
    logoPng: '/logo-chalet-poggetti.png',
  },
  {
    name: 'Sei Sicura Urban',
    url: 'https://www.seisicura.com/',
    logo: '/logo-seisicura-nobg.webp',
    logoPng: '/logo-seisicura-nobg.png',
    darkBg: true,
  },
];

function PartnerCard({ p }: { p: Partner }) {
  const isSvg = p.logo.endsWith('.svg');

  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={p.name}
      className="group flex flex-col items-center gap-2.5 focus:outline-none"
    >
      <div
        className="relative flex items-center justify-center rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-105"
        style={{
          width: 128,
          height: 96,
          background: p.darkBg
            ? 'rgba(16,18,38,0.95)'
            : 'rgba(255,255,255,0.93)',
          border: `1px solid ${p.darkBg ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
          boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
          padding: '14px 16px',
        }}
      >
        {isSvg ? (
          <img
            src={p.logo}
            alt={p.name}
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        ) : p.logoPng ? (
          <picture>
            <source srcSet={p.logo} type="image/webp" />
            <img
              src={p.logoPng}
              alt={p.name}
              loading="lazy"
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </picture>
        ) : (
          <img
            src={p.logo}
            alt={p.name}
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        )}

        {/* Magenta hover ring */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
          style={{ boxShadow: 'inset 0 0 0 2px rgba(255,0,122,0.55)' }}
        />
      </div>

      <span
        className="text-xs font-semibold text-center leading-tight transition-colors duration-200 group-hover:text-white"
        style={{ color: 'rgba(255,255,255,0.5)', maxWidth: 120 }}
      >
        {p.name}
      </span>
    </a>
  );
}

export function Collaborations() {
  return (
    <section
      id="collaborazioni"
      aria-label="Collaborazioni e Partnership"
      className="relative border-t overflow-hidden"
      style={{
        borderColor: 'rgba(255,255,255,0.06)',
        background:
          'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(157,0,255,0.05) 0%, transparent 60%), hsl(var(--background))',
      }}
    >
      <div className="container mx-auto px-4 py-12 md:py-16 max-w-5xl">
        <div className="text-center mb-10">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-3"
            style={{ color: '#E8A0FF' }}
          >
            Ecosistema
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-white">
            Collaborazioni &amp; Partnership
          </h2>
          <p className="text-gray-400 text-sm md:text-base mt-2 max-w-xl mx-auto">
            Realtà con cui collaboro per portare valore concreto ai clienti.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {PARTNERS.map(p => (
            <PartnerCard key={p.name} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
