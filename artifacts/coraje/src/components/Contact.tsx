import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface FormState {
  nome: string;
  cognome: string;
  email: string;
  cellulare: string;
  azienda: string;
  aiuto: string;
}

const EMPTY: FormState = { nome: '', cognome: '', email: '', cellulare: '', azienda: '', aiuto: '' };
const SUBJECT_PREFIX = 'Richiesta di contatto dal sito coraje-smarketing.it da';

function Required() {
  return <span aria-hidden="true" style={{ color: '#FF007A' }}> *</span>;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nome || !form.cognome || !form.email || !form.cellulare) {
      setError('Compila tutti i campi obbligatori: Nome, Cognome, Email e Cellulare.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const formData = new URLSearchParams({
        'form-name': 'contact',
        subject: `${SUBJECT_PREFIX} ${form.email}`,
        ...form,
      });

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });
      if (!res.ok) {
        setError('Errore nell\'invio. Riprova o contattaci via WhatsApp.');
        setLoading(false);
        return;
      }
    } catch {
      setError('Errore di connessione. Riprova o contattaci via WhatsApp.');
      setLoading(false);
      return;
    } finally {
      setLoading(false);
    }
    setSuccess(true);
    setForm(EMPTY);
  }

  return (
    <section id="contact" aria-label="Contatta Jessica Roccia – CORAJE" className="py-14 md:py-24 bg-background scroll-mt-32 md:scroll-mt-44">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">

          {/* Left column */}
          <div className="flex flex-col gap-6 md:gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-foreground tracking-tight" data-testid="contact-title">
                Hai il coraggio di crescere? <br />
                <span className="gradient-text">Parliamone.</span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed">
                Compila il modulo e verrai ricontattato per un <strong className="text-foreground font-semibold">test di coraggio</strong>: una chiamata strategica in cui analizzeremo insieme il tuo processo di acquisizione e capiremo, senza filtri, se ha senso crescere insieme.
              </p>
            </div>

            {/* Chiacchiere block */}
            <div
              className="bg-card border rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1"
              style={{ borderColor: 'hsl(var(--border))' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(157,0,255,0.60)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(157,0,255,0.14)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--border))';
                (e.currentTarget as HTMLElement).style.boxShadow = '';
              }}
            >
              <div className="flex items-center gap-3">
                <picture>
                  <source srcSet="/jessica.webp" type="image/webp" />
                  <img
                    src="/jessica.png"
                    alt="Jessica Roccia"
                    width="48"
                    height="48"
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full object-cover object-top ring-2 ring-primary/40 shrink-0"
                  />
                </picture>
                <div>
                  <p className="font-bold text-foreground text-sm"><em>Jessica</em> Roccia</p>
                  <p className="text-xs font-medium gradient-text leading-snug">Digital Marketing Strategist & Lead Generation Expert</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0 text-[#9D00FF]">
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <address className="not-italic">Pisa · Milano · Consulenza fisica o da remoto</address>
              </div>

              <p className="text-base md:text-lg font-bold text-foreground">Vuoi fare prima due chiacchiere?</p>

              <a
                href="tel:+393457020270"
                className="w-full flex items-center justify-center gap-2 border-2 font-semibold px-4 py-3 rounded-xl transition-all duration-300 text-sm min-h-[44px] hover:scale-105"
                style={{ color: '#FF007A', borderColor: '#FF007A', background: 'transparent' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FF007A'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#FF007A'; }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.5 2 2 0 0 1 3.6 1.3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Chiamami
              </a>

              {/* Calendly CTA */}
              <a
                href="https://calendly.com/jessica-roccia-coraje/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 font-semibold px-4 py-3 rounded-xl transition-all duration-300 text-sm min-h-[44px] hover:scale-105 hover:brightness-110"
                style={{
                  background: 'linear-gradient(90deg, #9D00FF 0%, #6600cc 100%)',
                  color: '#fff',
                  boxShadow: '0 4px 18px rgba(157,0,255,0.30)',
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Prenota una call conoscitiva
              </a>
            </div>
          </div>

          {/* Right column - form */}
          <div className="flex flex-col gap-5 md:gap-6">
            <div
              className="bg-card border rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{ borderColor: 'hsl(var(--border))' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(157,0,255,0.60)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(157,0,255,0.14)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--border))';
                (e.currentTarget as HTMLElement).style.boxShadow = '';
              }}
            >
              <form
                name="contact"
                method="POST"
                className="space-y-4 md:space-y-5"
                onSubmit={handleSubmit}
                noValidate
                data-netlify="true"
                data-testid="contact-form"
              >
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="subject" value={`${SUBJECT_PREFIX} ${form.email}`} />

                {/* Nome + Cognome */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="nome">Nome<Required /></Label>
                    <Input
                      id="nome"
                      name="nome"
                      placeholder="Mario"
                      value={form.nome}
                      onChange={handleChange}
                      required
                      className="bg-background text-base"
                      data-testid="input-nome"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="cognome">Cognome<Required /></Label>
                    <Input
                      id="cognome"
                      name="cognome"
                      placeholder="Rossi"
                      value={form.cognome}
                      onChange={handleChange}
                      required
                      className="bg-background text-base"
                      data-testid="input-cognome"
                    />
                  </div>
                </div>

                {/* Email + Cellulare */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email<Required /></Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="mario@acme.it"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="bg-background text-base"
                      data-testid="input-email"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="cellulare">Cellulare<Required /></Label>
                    <Input
                      id="cellulare"
                      name="cellulare"
                      type="tel"
                      placeholder="+39 345 0000000"
                      value={form.cellulare}
                      onChange={handleChange}
                      required
                      className="bg-background text-base"
                      data-testid="input-cellulare"
                    />
                  </div>
                </div>

                {/* Nome azienda (opzionale) */}
                <div className="space-y-1.5">
                  <Label htmlFor="azienda">
                    Nome azienda
                    <span className="ml-1 text-xs text-muted-foreground font-normal">(opzionale)</span>
                  </Label>
                  <Input
                    id="azienda"
                    name="azienda"
                    placeholder="Acme Srl"
                    value={form.azienda}
                    onChange={handleChange}
                    className="bg-background text-base"
                    data-testid="input-azienda"
                  />
                </div>

                {/* Come possiamo aiutarti (opzionale) */}
                <div className="space-y-1.5">
                  <Label htmlFor="aiuto">
                    Come possiamo aiutarti?
                    <span className="ml-1 text-xs text-muted-foreground font-normal">(opzionale)</span>
                  </Label>
                  <Textarea
                    id="aiuto"
                    name="aiuto"
                    placeholder="Raccontaci i tuoi obiettivi e le sfide attuali..."
                    value={form.aiuto}
                    onChange={handleChange}
                    className="min-h-[100px] md:min-h-[110px] bg-background text-base"
                    data-testid="input-aiuto"
                  />
                </div>

                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  I campi contrassegnati con <span style={{ color: '#FF007A' }}>*</span> sono obbligatori. Compilando il modulo dichiari di aver letto e accettato la{' '}
                  <a href="https://www.iubenda.com/privacy-policy/93639896" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#FF007A] transition-colors">Privacy Policy</a>.
                </p>

                {error && (
                  <p className="text-sm text-red-500 font-medium" role="alert">{error}</p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full font-bold text-base md:text-lg py-5 md:py-6 rounded-full transition-all duration-300 hover:scale-105 hover:brightness-110"
                  style={{ background: 'linear-gradient(90deg, #FF007A 0%, #FF5E00 100%)', color: '#fff', border: 'none', boxShadow: '0 0 24px rgba(255,0,122,0.35)' }}
                  data-testid="contact-submit"
                >
                  {loading ? 'Invio in corso…' : 'Invia Richiesta'}
                </Button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* ── Success modal ── */}
      {success && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
          onClick={() => setSuccess(false)}
        >
          <div
            className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 md:p-10"
            style={{ animation: 'fadeIn 0.35s ease' }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSuccess(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Chiudi"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-4 h-4">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>

            <div className="h-1 rounded-full mb-6" style={{ background: 'linear-gradient(90deg,#FF007A,#FF5E00,#9D00FF)' }} />

            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
              style={{ background: 'linear-gradient(135deg,#FF007A22,#9D00FF22)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="url(#ck-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                <defs>
                  <linearGradient id="ck-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF007A"/>
                    <stop offset="100%" stopColor="#9D00FF"/>
                  </linearGradient>
                </defs>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <path d="M22 4 12 14.01l-3-3"/>
              </svg>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-[#2d3748] mb-1">
              Ottima scelta: il primo passo l'hai fatto!
            </h3>

            <div className="space-y-3 text-[#4a5568] text-sm md:text-base leading-relaxed mt-4">
              <p>Abbiamo ricevuto la tua richiesta e ti ricontatteremo al più presto per organizzare la tua <strong className="text-[#2d3748]">chiamata strategica</strong>.</p>
              <p>Nel frattempo, prepara pure domande, dubbi e obiettivi:<br/>
              <em>più saremo concreti, più questa conversazione sarà utile.</em></p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <picture>
                <source srcSet="/jessica.webp" type="image/webp" />
                <img src="/jessica.png" alt="Jessica Roccia – Consulente Digital Marketing CORAJE" width="40" height="40"
                  className="w-10 h-10 rounded-full object-cover object-top ring-2 shrink-0"
                  style={{ '--tw-ring-color': 'rgba(255,0,122,0.3)' } as React.CSSProperties} />
              </picture>
              <div>
                <p className="text-sm font-semibold text-[#2d3748]">A presto,</p>
                <p className="text-sm font-bold" style={{ background: 'linear-gradient(90deg,#FF007A,#9D00FF)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Jessica</p>
              </div>
            </div>

            <button
              onClick={() => setSuccess(false)}
              className="mt-6 w-full py-3 rounded-full font-bold text-white text-sm transition-all hover:brightness-110 hover:scale-105"
              style={{ background: 'linear-gradient(90deg,#FF007A,#FF5E00)', boxShadow: '0 0 20px rgba(255,0,122,0.3)' }}
            >
              Perfetto, ci sentiamo presto!
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
