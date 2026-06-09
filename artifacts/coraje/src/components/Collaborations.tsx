interface Partner {
  name: string;
  url: string;
  logo: string | null;
  logoPng?: string;
  monogram?: string | null;
  darkCard?: boolean;
  square?: boolean;
  imgSize?: string;
}

const PARTNERS: Partner[] = [
  {
    name: 'S-Marketing',
    url: 'https://s-marketing.it',
    logo: '/partner-smarketing.png',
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
    darkCard: true,
  },
  {
    name: 'Artigiano Digitale',
    url: 'https://artigianodigitale.tech/',
    logo: '/partner-artigianodigitale.webp',
    logoPng: '/partner-artigianodigitale.png',
  },
  {
    name: 'Turini Rental Driver',
    url: 'https://www.turinirentaldriver.it/',
    logo: '/partner-turini.webp',
    logoPng: '/partner-turini.png',
    darkCard: true,
  },
  {
    name: 'Salsafactory',
    url: 'https://www.facebook.com/salsafactoryitalia/',
    logo: '/logo-salsafactory.png',
    square: true,
    imgSize: '82%',
  },
  {
    name: 'Associazione 8puntozero',
    url: 'https://www.8puntozero.it/',
    logo: '/logo-8puntozero.png',
    square: true,
    imgSize: '80%',
  },
  {
    name: 'Ristorante Marrakech',
    url: 'https://ristorante-marrakech-altopascio.it/',
    logo: '/logo-marrakech.jpeg',
    imgSize: '92%',
  },
  {
    name: 'Chalet i Poggetti',
    url: 'https://www.chaletipoggetti.com/',
    logo: '/logo-chalet-poggetti.png',
    square: true,
    imgSize: '78%',
  },
  {
    name: 'Sei Sicura Urban',
    url: 'https://www.seisicura.com/',
    logo: '/logo-seisicura.png',
    imgSize: '88%',
  },
];

function PartnerCard({ p }: { p: Partner }) {
  const isSvg = typeof p.logo === 'string' && p.logo.endsWith('.svg');
  const cardBg = p.darkCard
    ? 'rgba(20,22,40,0.95)'
    : 'rgba(255,255,255,0.94)';
  const cardClass = p.square
    ? 'relative flex items-center justify-center w-24 h-24 rounded-xl overflow-hidden border transition-all duration-300 group-hover:scale-105'
    : 'relative flex items-center justify-center w-40 h-20 rounded-xl overflow-hidden border transition-all duration-300 group-hover:scale-105';
  const imgSize = p.imgSize ?? (isSvg ? '85%' : '90%');

  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={p.name}
      className="group flex flex-col items-center gap-3 focus:outline-none"
    >
      <div
        className={cardClass}
        style={{
          background: cardBg,
          borderColor: p.darkCard ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.15)',
          boxShadow: '0 2px 16px rgba(0,0,0,0.3)',
        }}
      >
        {p.monogram ? (
          <span
            className="font-black text-2xl tracking-tight select-none"
            style={{ color: '#FF007A', letterSpacing: '-0.04em' }}
          >
            {p.monogram}
          </span>
        ) : isSvg ? (
          <img
            src={p.logo!}
            alt={p.name}
            loading="lazy"
            decoding="async"
            style={{ width: imgSize, height: imgSize, objectFit: 'contain' }}
          />
        ) : (
          <picture>
            {p.logoPng && <source srcSet={p.logo!} type="image/webp" />}
            <img
              src={p.logoPng ?? p.logo!}
              alt={p.name}
              loading="lazy"
              decoding="async"
              style={{ width: imgSize, height: imgSize, objectFit: 'contain' }}
            />
          </picture>
        )}

        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
          style={{ boxShadow: 'inset 0 0 0 2px rgba(255,0,122,0.5)' }}
        />
      </div>

      <span
        className="text-xs font-semibold text-center leading-tight transition-colors duration-200 group-hover:text-white"
        style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 136 }}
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
