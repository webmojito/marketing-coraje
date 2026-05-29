import { useState } from 'react';
import { ChevronRight, ChevronLeft, RotateCcw, ArrowRight, Check } from 'lucide-react';
import { initialState } from './assessmentTypes';
import type { AssessmentState } from './assessmentTypes';
import { computeResult } from './assessmentScoring';

const BRAND = { magenta: '#FF007A', orange: '#FF5E00', purple: '#9D00FF' };
const TOTAL_STEPS = 10;

/* ─── Primitive UI helpers ──────────────────────────────────── */

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl p-5 ${className}`}
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
      {children}
    </div>
  );
}

function Label({ text, hint }: { text: string; hint?: string }) {
  return (
    <div className="mb-3">
      <p className="font-semibold text-white text-sm md:text-base">{text}</p>
      {hint && <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{hint}</p>}
    </div>
  );
}

function SingleChoice({ options, value, onChange, columns = 2 }:
  { options: { value: string; label: string; hint?: string }[]; value: string; onChange: (v: string) => void; columns?: number }) {
  return (
    <div className={`grid gap-2`} style={{ gridTemplateColumns: `repeat(${Math.min(columns, 2)}, 1fr)` }}>
      {options.map(o => {
        const active = value === o.value;
        return (
          <button key={o.value} onClick={() => onChange(o.value)}
            className="rounded-xl px-3 py-3 text-left transition-all duration-150 active:scale-[0.98]"
            style={{
              background: active ? 'rgba(255,0,122,0.14)' : 'rgba(255,255,255,0.04)',
              border: `1.5px solid ${active ? BRAND.magenta : 'rgba(255,255,255,0.10)'}`,
            }}>
            <p className="font-medium text-sm" style={{ color: active ? BRAND.magenta : 'rgba(255,255,255,0.85)' }}>{o.label}</p>
            {o.hint && <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{o.hint}</p>}
          </button>
        );
      })}
    </div>
  );
}

function MultiChoice({ options, value, onChange, columns = 2 }:
  { options: { value: string; label: string }[]; value: string[]; onChange: (v: string[]) => void; columns?: number }) {
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v]);
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(columns, 2)}, 1fr)` }}>
      {options.map(o => {
        const active = value.includes(o.value);
        return (
          <button key={o.value} onClick={() => toggle(o.value)}
            className="rounded-xl px-3 py-3 text-left transition-all duration-150 active:scale-[0.98] flex items-center gap-2"
            style={{
              background: active ? 'rgba(157,0,255,0.12)' : 'rgba(255,255,255,0.04)',
              border: `1.5px solid ${active ? BRAND.purple : 'rgba(255,255,255,0.10)'}`,
            }}>
            <span className="w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors"
              style={{ background: active ? BRAND.purple : 'rgba(255,255,255,0.08)', border: active ? 'none' : '1.5px solid rgba(255,255,255,0.2)' }}>
              {active && <Check className="w-2.5 h-2.5 text-white" />}
            </span>
            <p className="font-medium text-xs md:text-sm" style={{ color: active ? '#d4a0ff' : 'rgba(255,255,255,0.8)' }}>{o.label}</p>
          </button>
        );
      })}
    </div>
  );
}

function ScaleInput({ value, onChange, min = 1, max = 5, labels }: {
  value: number; onChange: (v: number) => void; min?: number; max?: number; labels?: [string, string];
}) {
  const steps = Array.from({ length: max - min + 1 }, (_, i) => i + min);
  return (
    <div>
      <div className="flex gap-2 justify-between">
        {steps.map(n => {
          const active = value === n;
          return (
            <button key={n} onClick={() => onChange(n)}
              className="flex-1 rounded-xl py-3 font-bold text-sm transition-all duration-150"
              style={{
                background: active ? `linear-gradient(135deg, ${BRAND.magenta}, ${BRAND.purple})` : 'rgba(255,255,255,0.06)',
                color: active ? '#fff' : 'rgba(255,255,255,0.6)',
                border: active ? 'none' : '1.5px solid rgba(255,255,255,0.10)',
              }}>
              {n}
            </button>
          );
        })}
      </div>
      {labels && (
        <div className="flex justify-between mt-1.5">
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{labels[0]}</span>
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{labels[1]}</span>
        </div>
      )}
    </div>
  );
}

function TextInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all"
      style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)', caretColor: BRAND.magenta }}
      onFocus={e => (e.target.style.borderColor = BRAND.magenta)}
      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')}
    />
  );
}

function NavButtons({ onBack, onNext, canNext, step, total, isLast }: {
  onBack?: () => void; onNext: () => void; canNext: boolean; step: number; total: number; isLast?: boolean;
}) {
  return (
    <div className="flex items-center justify-between mt-8">
      <button onClick={onBack} disabled={!onBack}
        className="flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.05)' }}>
        <ChevronLeft className="w-4 h-4" /> Indietro
      </button>
      <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{step}/{total}</span>
      <button onClick={onNext} disabled={!canNext}
        className="flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
        style={{ background: canNext ? `linear-gradient(135deg, ${BRAND.magenta}, ${BRAND.purple})` : 'rgba(255,255,255,0.1)', color: '#fff', boxShadow: canNext ? '0 4px 16px rgba(255,0,122,0.3)' : 'none' }}>
        {isLast ? 'Vedi risultati' : 'Avanti'} <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = ((step - 1) / total) * 100;
  return (
    <div className="mb-6">
      <div className="h-1 w-full rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div className="h-1 rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${BRAND.magenta}, ${BRAND.purple})` }} />
      </div>
    </div>
  );
}

function StepTitle({ number, title, subtitle }: { number: number; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: BRAND.magenta }}>Step {number}</p>
      <h3 className="text-xl md:text-2xl font-bold text-white">{title}</h3>
      {subtitle && <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.55)' }}>{subtitle}</p>}
    </div>
  );
}

/* ─── Step components ──────────────────────────────────────── */

function Step1({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={1} title="La tua azienda" subtitle="Alcune informazioni di base per contestualizzare l'analisi." />
      <div className="space-y-5">
        <Card>
          <Label text="Come si chiama la tua azienda?" />
          <TextInput value={s.nomeAzienda} onChange={v => u({ nomeAzienda: v })} placeholder="Es. Acme Srl" />
        </Card>
        <Card>
          <Label text="Quante persone lavorano in azienda?" hint="Include dipendenti, collaboratori e co-fondatori." />
          <SingleChoice columns={2} value={s.dimensioneAzienda} onChange={v => u({ dimensioneAzienda: v })} options={[
            { value: '1', label: 'Solo io' },
            { value: '2-5', label: '2 – 5 persone' },
            { value: '6-20', label: '6 – 20 persone' },
            { value: '21-50', label: '21 – 50 persone' },
            { value: '51-200', label: '51 – 200 persone' },
            { value: '200+', label: 'Oltre 200 persone' },
          ]} />
        </Card>
        <Card>
          <Label text="In quale fascia di fatturato annuo siete?" />
          <SingleChoice columns={2} value={s.fatturatoFascia} onChange={v => u({ fatturatoFascia: v })} options={[
            { value: '<250k', label: 'Meno di 250k €' },
            { value: '250k-1M', label: '250k – 1M €' },
            { value: '1M-5M', label: '1M – 5M €' },
            { value: '5M-20M', label: '5M – 20M €' },
            { value: '20M+', label: 'Oltre 20M €' },
          ]} />
        </Card>
        <Card>
          <Label text="In che fase si trova l'azienda?" />
          <SingleChoice columns={2} value={s.faseBusiness} onChange={v => u({ faseBusiness: v })} options={[
            { value: 'startup', label: '🚀 Startup', hint: 'Fase early-stage, ancora in validazione' },
            { value: 'crescita', label: '📈 Crescita', hint: 'Prodotto validato, si scala' },
            { value: 'consolidata', label: '🏢 PMI consolidata', hint: 'Business stabile, si ottimizza' },
            { value: 'espansione', label: '🌍 Espansione', hint: 'Nuovi mercati o linee di prodotto' },
          ]} />
        </Card>
      </div>
      <NavButtons step={1} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={!!s.dimensioneAzienda && !!s.fatturatoFascia && !!s.faseBusiness} />
    </div>
  );
}

function Step2({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={2} title="Modello di business" subtitle="Come generate principalmente ricavi?" />
      <div className="space-y-5">
        <Card>
          <Label text="Qual è il vostro modello principale?" />
          <SingleChoice columns={1} value={s.modelloPrincipale} onChange={v => u({ modelloPrincipale: v })} options={[
            { value: 'b2b', label: '🏭 B2B — Vendo ad altre aziende', hint: 'Ciclo di vendita lungo, relazione diretta' },
            { value: 'b2c', label: '👤 B2C — Vendo a privati/consumatori', hint: 'Volume più alto, decisioni rapide' },
            { value: 'ibrido', label: '🔄 Ibrido — Sia B2B che B2C', hint: 'Approcci e funnel diversi in parallelo' },
          ]} />
        </Card>
        <Card>
          <Label text="Come si struttura principalmente la vendita?" />
          <SingleChoice columns={2} value={s.modelloTipoVendita} onChange={v => u({ modelloTipoVendita: v })} options={[
            { value: 'ricorrente', label: '🔁 Ricorrente / Abbonamento' },
            { value: 'progetto', label: '📋 Progetto / Consulenza' },
            { value: 'prodotto', label: '📦 Prodotto singolo' },
            { value: 'marketplace', label: '🛒 E-commerce / Marketplace' },
          ]} />
        </Card>
      </div>
      <NavButtons step={2} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={!!s.modelloPrincipale && !!s.modelloTipoVendita} />
    </div>
  );
}

function Step3({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={3} title="Come trovi i clienti" subtitle="Seleziona tutti i canali da cui arrivano contatti e clienti oggi." />
      <Card>
        <MultiChoice columns={2} value={s.canaliAcquisizione} onChange={v => u({ canaliAcquisizione: v })} options={[
          { value: 'passaparola', label: '💬 Passaparola / Referral' },
          { value: 'linkedin', label: '💼 LinkedIn (organic/outreach)' },
          { value: 'google_ads', label: '🔍 Google Ads (SEM)' },
          { value: 'seo_organico', label: '🌿 SEO / ricerca organica' },
          { value: 'email_marketing', label: '📧 Email marketing / Newsletter' },
          { value: 'social_organico', label: '📱 Social media organico' },
          { value: 'eventi', label: '🎪 Fiere / Eventi fisici' },
          { value: 'cold_outreach', label: '📞 Cold calling / email fredda' },
          { value: 'partnership', label: '🤝 Partnership / Co-marketing' },
          { value: 'agenti', label: '🧑‍💼 Agenti / Reti commerciali' },
          { value: 'influencer', label: '🎤 Influencer / PR' },
          { value: 'altro', label: '➕ Altro' },
        ]} />
      </Card>
      <NavButtons step={3} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={s.canaliAcquisizione.length > 0} />
    </div>
  );
}

function Step4({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={4} title="CRM & Dati" subtitle="Come organizzi e gestisci i tuoi contatti e opportunità." />
      <div className="space-y-5">
        <Card>
          <Label text="Quale strumento usi come CRM principale?" />
          <SingleChoice columns={2} value={s.crmUtilizzato} onChange={v => u({ crmUtilizzato: v })} options={[
            { value: 'hubspot', label: 'HubSpot' },
            { value: 'salesforce', label: 'Salesforce' },
            { value: 'pipedrive', label: 'Pipedrive' },
            { value: 'zoho', label: 'Zoho CRM' },
            { value: 'microsoft_dynamics', label: 'Microsoft Dynamics' },
            { value: 'excel_fogli', label: '📄 Excel / Fogli Google' },
            { value: 'nessuno', label: '🚫 Nessuno' },
            { value: 'altro', label: '🔧 Altro' },
          ]} />
        </Card>
        {s.crmUtilizzato && s.crmUtilizzato !== 'nessuno' && (
          <>
            <Card>
              <Label text="Il team sales usa concretamente il CRM?" />
              <SingleChoice columns={1} value={s.salesUsaCrm} onChange={v => u({ salesUsaCrm: v })} options={[
                { value: 'si', label: '✅ Sì, lo usano sistematicamente' },
                { value: 'parzialmente', label: '⚠️ Parzialmente, non tutti o non costantemente' },
                { value: 'no', label: '❌ No, quasi per nulla' },
              ]} />
            </Card>
            <Card>
              <Label text="Il sito web è integrato con il CRM?" hint="I form del sito creano contatti automaticamente nel CRM." />
              <SingleChoice columns={2} value={s.sitoIntegratoCrm} onChange={v => u({ sitoIntegratoCrm: v })} options={[
                { value: 'si', label: '✅ Sì, integrato' },
                { value: 'no', label: '❌ No' },
              ]} />
            </Card>
          </>
        )}
        <Card>
          <Label text="Quanto sono completi e affidabili i dati nel database?" hint="1 = dati scarsi e obsoleti, 5 = dati completi e aggiornati" />
          <ScaleInput value={s.qualitaDatabase} onChange={v => u({ qualitaDatabase: v })} labels={['Dati scarsi', 'Dati ottimi']} />
        </Card>
        <Card>
          <Label text="Quali problemi hai con il database?" hint="Seleziona tutti quelli rilevanti." />
          <MultiChoice columns={2} value={s.problemiDatabase} onChange={v => u({ problemiDatabase: v })} options={[
            { value: 'duplicati', label: '👥 Dati duplicati' },
            { value: 'incompleti', label: '🕳️ Dati incompleti' },
            { value: 'obsoleti', label: '⏰ Dati obsoleti' },
            { value: 'non_segmentato', label: '🔀 Non segmentato' },
            { value: 'nessuno', label: '✅ Nessun problema' },
          ]} />
        </Card>
      </div>
      <NavButtons step={4} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={!!s.crmUtilizzato && s.qualitaDatabase > 0} />
    </div>
  );
}

function Step5({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={5} title="Team & Budget" subtitle="Chi gestisce il marketing e quanto viene investito." />
      <div className="space-y-5">
        <Card>
          <Label text="Chi gestisce il marketing in azienda?" />
          <SingleChoice columns={1} value={s.teamMarketingInterno} onChange={v => u({ teamMarketingInterno: v })} options={[
            { value: 'solo_imprenditore', label: '🙋 Gestisco tutto io (imprenditore/fondatore)' },
            { value: 'team_interno', label: '👥 Team interno dedicato' },
            { value: 'agenzia', label: '🏢 Agenzia / consulente esterno' },
            { value: 'mix', label: '🔀 Mix interno + esterno' },
            { value: 'nessuno', label: '🚫 Nessuno in modo strutturato' },
          ]} />
        </Card>
        <Card>
          <Label text="Quanto investi mediamente al mese nel marketing?" hint="Include advertising, strumenti, agenzie, freelance, eventi." />
          <SingleChoice columns={2} value={s.budgetMensile} onChange={v => u({ budgetMensile: v })} options={[
            { value: '<500', label: 'Meno di 500 €' },
            { value: '500-2k', label: '500 – 2.000 €' },
            { value: '2k-5k', label: '2.000 – 5.000 €' },
            { value: '5k-15k', label: '5.000 – 15.000 €' },
            { value: '15k-50k', label: '15.000 – 50.000 €' },
            { value: '>50k', label: 'Oltre 50.000 €' },
          ]} />
        </Card>
        <Card>
          <Label text="Quanti nuovi contatti/lead generi mediamente al mese?" hint="Nuovi potenziali clienti che entrano nel funnel." />
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <input type="number" min={0} value={s.leadMensiliNonNoto ? '' : (s.leadMensili || '')}
                onChange={e => u({ leadMensili: parseInt(e.target.value) || 0, leadMensiliNonNoto: false })}
                disabled={s.leadMensiliNonNoto}
                placeholder="Es. 50"
                className="flex-1 rounded-xl px-4 py-3 text-sm text-white outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)' }}
              />
            </div>
            <button onClick={() => u({ leadMensiliNonNoto: !s.leadMensiliNonNoto, leadMensili: 0 })}
              className="flex items-center gap-2 text-xs transition-colors"
              style={{ color: s.leadMensiliNonNoto ? BRAND.magenta : 'rgba(255,255,255,0.45)' }}>
              <span className="w-4 h-4 rounded flex items-center justify-center"
                style={{ background: s.leadMensiliNonNoto ? BRAND.magenta : 'rgba(255,255,255,0.08)', border: s.leadMensiliNonNoto ? 'none' : '1.5px solid rgba(255,255,255,0.2)' }}>
                {s.leadMensiliNonNoto && <Check className="w-2.5 h-2.5 text-white" />}
              </span>
              Non conosco questo dato al momento
            </button>
          </div>
        </Card>
      </div>
      <NavButtons step={5} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={!!s.teamMarketingInterno && !!s.budgetMensile && (s.leadMensiliNonNoto || s.leadMensili >= 0)} />
    </div>
  );
}

function Step6({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={6} title="Funnel & Conversioni" subtitle="Come è strutturato il percorso dal lead alla vendita." />
      <div className="space-y-5">
        <Card>
          <Label text="Avete un funnel marketing strutturato?" hint="Un percorso definito dal primo contatto alla proposta commerciale." />
          <SingleChoice columns={1} value={s.funnelStrutturato} onChange={v => u({ funnelStrutturato: v })} options={[
            { value: 'si', label: '✅ Sì, definito e documentato' },
            { value: 'parziale', label: '⚠️ Parzialmente, ma non ottimizzato' },
            { value: 'no', label: '❌ No, ancora informale' },
          ]} />
        </Card>
        <Card>
          <Label text="Monitorate le conversioni di funnel?" hint="Lead → Opportunità → Cliente" />
          <div>
            <button onClick={() => u({ convFunnelNonMonitorato: !s.convFunnelNonMonitorato })}
              className="flex items-center gap-2 text-sm mb-4"
              style={{ color: s.convFunnelNonMonitorato ? BRAND.magenta : 'rgba(255,255,255,0.65)' }}>
              <span className="w-4 h-4 rounded flex items-center justify-center"
                style={{ background: s.convFunnelNonMonitorato ? BRAND.magenta : 'rgba(255,255,255,0.08)', border: s.convFunnelNonMonitorato ? 'none' : '1.5px solid rgba(255,255,255,0.2)' }}>
                {s.convFunnelNonMonitorato && <Check className="w-2.5 h-2.5 text-white" />}
              </span>
              Non monitoriamo ancora questi dati
            </button>
            {!s.convFunnelNonMonitorato && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs mb-1.5" style={{ color: 'rgba(255,255,255,0.55)' }}>Lead → Opportunità (%)</p>
                  <input type="number" min={0} max={100} value={s.convLeadOpportunita || ''} onChange={e => u({ convLeadOpportunita: parseFloat(e.target.value) || 0 })}
                    placeholder="Es. 30" className="w-full rounded-xl px-3 py-2.5 text-sm text-white outline-none"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)' }} />
                </div>
                <div>
                  <p className="text-xs mb-1.5" style={{ color: 'rgba(255,255,255,0.55)' }}>Opportunità → Cliente (%)</p>
                  <input type="number" min={0} max={100} value={s.convOpportunitaCliente || ''} onChange={e => u({ convOpportunitaCliente: parseFloat(e.target.value) || 0 })}
                    placeholder="Es. 20" className="w-full rounded-xl px-3 py-2.5 text-sm text-white outline-none"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)' }} />
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
      <NavButtons step={6} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={!!s.funnelStrutturato} />
    </div>
  );
}

function Step7({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={7} title="Contenuti & Advertising" subtitle="Come comunicate e promuovete la vostra offerta." />
      <div className="space-y-5">
        <Card>
          <Label text="Con che frequenza pubblicate contenuti?" hint="Articoli, post, video, newsletter…" />
          <SingleChoice columns={2} value={s.frequenzaContenuti} onChange={v => u({ frequenzaContenuti: v })} options={[
            { value: 'mai', label: '🚫 Mai o quasi mai' },
            { value: 'raramente', label: '🐌 Raramente (1-2/mese)' },
            { value: 'mensile', label: '📅 Mensile' },
            { value: 'bisettimanale', label: '📆 1-2 volte a settimana' },
            { value: 'settimanale', label: '✏️ Ogni settimana' },
            { value: 'plurisettimanale', label: '🔥 Più volte a settimana' },
          ]} />
        </Card>
        <Card>
          <Label text="Quali canali usate per distribuire contenuti?" />
          <MultiChoice columns={2} value={s.canaliContenuti} onChange={v => u({ canaliContenuti: v })} options={[
            { value: 'linkedin', label: '💼 LinkedIn' },
            { value: 'instagram', label: '📸 Instagram' },
            { value: 'blog', label: '✍️ Blog / Articoli' },
            { value: 'newsletter', label: '📧 Newsletter' },
            { value: 'youtube', label: '▶️ YouTube / Video' },
            { value: 'podcast', label: '🎙️ Podcast' },
            { value: 'tiktok', label: '🎵 TikTok' },
            { value: 'webinar', label: '🖥️ Webinar / Live' },
          ]} />
        </Card>
        <Card>
          <Label text="Investite in pubblicità a pagamento?" />
          <SingleChoice columns={1} value={s.investimentoAdv} onChange={v => u({ investimentoAdv: v })} options={[
            { value: 'no', label: '❌ No, solo canali organici' },
            { value: 'si_non_ottimizzato', label: '⚠️ Sì, ma senza ottimizzazione strutturata' },
            { value: 'si_ottimizzato', label: '✅ Sì, con tracking, test e ottimizzazione' },
          ]} />
        </Card>
        {s.investimentoAdv !== 'no' && s.investimentoAdv && (
          <Card>
            <Label text="Quali piattaforme di advertising usate?" />
            <MultiChoice columns={2} value={s.piattaformeAdv} onChange={v => u({ piattaformeAdv: v })} options={[
              { value: 'google_search', label: '🔍 Google Search' },
              { value: 'google_display', label: '🖼️ Google Display / YouTube' },
              { value: 'linkedin_ads', label: '💼 LinkedIn Ads' },
              { value: 'meta_ads', label: '📘 Meta Ads (FB/IG)' },
              { value: 'retargeting', label: '🔁 Retargeting' },
              { value: 'altro', label: '➕ Altro' },
            ]} />
          </Card>
        )}
      </div>
      <NavButtons step={7} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={!!s.frequenzaContenuti && !!s.investimentoAdv} />
    </div>
  );
}

function Step8({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={8} title="Sales & Allineamento" subtitle="Processi commerciali e collaborazione tra marketing e vendite." />
      <div className="space-y-5">
        <Card>
          <Label text="Il team sales segue processi standardizzati?" hint="Script, sequenze, pipeline definite." />
          <SingleChoice columns={1} value={s.salesProcessiStandard} onChange={v => u({ salesProcessiStandard: v })} options={[
            { value: 'si', label: '✅ Sì, processi definiti e seguiti' },
            { value: 'parzialmente', label: '⚠️ Parzialmente, dipende dal commerciale' },
            { value: 'no', label: '❌ No, ognuno fa a modo suo' },
          ]} />
        </Card>
        <Card>
          <Label text="Assegnate un punteggio ai lead in base al loro potenziale?" hint="Lead scoring: priorità su chi è più pronto all'acquisto." />
          <SingleChoice columns={2} value={s.leadScoring} onChange={v => u({ leadScoring: v })} options={[
            { value: 'si', label: '✅ Sì' },
            { value: 'no', label: '❌ No' },
          ]} />
        </Card>
        <Card>
          <Label text="Con che frequenza si incontrano sales e marketing?" hint="Per allineare obiettivi, risultati e feedback sui lead." />
          <SingleChoice columns={2} value={s.meetingSalesMktg} onChange={v => u({ meetingSalesMktg: v })} options={[
            { value: 'mai', label: '🚫 Mai' },
            { value: 'trimestrale', label: '📅 Trimestrale' },
            { value: 'mensile', label: '🗓️ Mensile' },
            { value: 'bisettimanale', label: '📆 Bisettimanale' },
            { value: 'settimanale', label: '🔄 Settimanale' },
          ]} />
        </Card>
        <Card>
          <Label text="Quante automazioni di marketing/CRM avete attive?" hint="Workflow email, notifiche automatiche, assegnazioni, ecc." />
          <SingleChoice columns={2} value={s.numeroAutomazioni} onChange={v => u({ numeroAutomazioni: v })} options={[
            { value: '0', label: '🚫 Nessuna' },
            { value: '1-2', label: '1 – 2 automazioni' },
            { value: '3-5', label: '3 – 5 automazioni' },
            { value: '5+', label: '5+ automazioni' },
          ]} />
        </Card>
        <Card>
          <Label text="Le automazioni sono personalizzate sul comportamento dell'utente?" hint="Es. email diverse in base alle pagine visitate o alle azioni." />
          <SingleChoice columns={2} value={s.automazioniPersonalizzate} onChange={v => u({ automazioniPersonalizzate: v })} options={[
            { value: 'si', label: '✅ Sì, personalizzate' },
            { value: 'no', label: '❌ No, comunicazioni generiche' },
          ]} />
        </Card>
      </div>
      <NavButtons step={8} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={!!s.salesProcessiStandard && !!s.leadScoring && !!s.meetingSalesMktg && !!s.numeroAutomazioni} />
    </div>
  );
}

function Step9({ s, u, onNext, onBack }: StepProps) {
  const KPI_OPTIONS = [
    { value: 'lead_mensili', label: '📊 Lead mensili' },
    { value: 'cac', label: '💰 CAC (costo acquisizione cliente)' },
    { value: 'ltv', label: '♻️ LTV (lifetime value)' },
    { value: 'conv_lead_opp', label: '🔄 Conv. Lead → Opportunità' },
    { value: 'conv_opp_cliente', label: '🎯 Conv. Opportunità → Cliente' },
    { value: 'traffico_sito', label: '🌐 Traffico sito web' },
    { value: 'email_open', label: '📧 Open rate email' },
    { value: 'roi_adv', label: '📣 ROI advertising' },
    { value: 'churn', label: '🔴 Churn rate' },
    { value: 'nps', label: '⭐ NPS (Net Promoter Score)' },
  ];
  return (
    <div>
      <StepTitle number={9} title="KPI & Misurazione" subtitle="Quali metriche guidano le vostre decisioni di marketing." />
      <div className="space-y-5">
        <Card>
          <Label text="Quanto siete strutturati nella misurazione dei risultati?" hint="1 = non misuriamo nulla, 5 = dashboard e report regolari" />
          <ScaleInput value={s.maturitaMisurazione} onChange={v => u({ maturitaMisurazione: v })} labels={['Nessuna misurazione', 'Dashboard avanzata']} />
        </Card>
        <Card>
          <Label text="Quali KPI di marketing tracciate regolarmente?" hint="Seleziona tutti quelli che monitorate." />
          <MultiChoice columns={2} value={s.kpiTracciati} onChange={v => u({ kpiTracciati: v })} options={KPI_OPTIONS} />
        </Card>
        <Card>
          <Label text="Avete obiettivi di marketing definiti per quest'anno?" />
          <SingleChoice columns={2} value={s.haObiettivi} onChange={v => u({ haObiettivi: v })} options={[
            { value: 'si', label: '✅ Sì, chiari e condivisi' },
            { value: 'no', label: '❌ No, non ancora' },
          ]} />
        </Card>
      </div>
      <NavButtons step={9} total={TOTAL_STEPS} onBack={onBack} onNext={onNext}
        canNext={s.maturitaMisurazione > 0 && !!s.haObiettivi} />
    </div>
  );
}

function Step10({ s, u, onNext, onBack }: StepProps) {
  return (
    <div>
      <StepTitle number={10} title="Obiettivi & Sfide" subtitle="Qual è il risultato più importante che vuoi ottenere con il marketing." />
      <div className="space-y-5">
        <Card>
          <Label text="Qual è il tuo obiettivo marketing principale nei prossimi 6 mesi?" />
          <SingleChoice columns={2} value={s.obiettivoPrincipale} onChange={v => u({ obiettivoPrincipale: v })} options={[
            { value: 'aumentare_lead', label: '📈 Aumentare il volume di lead' },
            { value: 'qualita_lead', label: '🎯 Migliorare la qualità dei lead' },
            { value: 'awareness', label: '📣 Aumentare notorietà e brand' },
            { value: 'allineare_sales', label: '🤝 Allineare Sales & Marketing' },
            { value: 'strutturare_funnel', label: '⚙️ Strutturare il funnel' },
            { value: 'misurare_roi', label: '📊 Misurare il ROI del marketing' },
            { value: 'upsell', label: '🔼 Aumentare upsell / retention' },
            { value: 'internazionalizzare', label: '🌍 Espandersi su nuovi mercati' },
          ]} />
        </Card>
        <Card>
          <Label text="Qual è la tua principale sfida attuale?" />
          <SingleChoice columns={2} value={s.sfidaPrincipale} onChange={v => u({ sfidaPrincipale: v })} options={[
            { value: 'budget_limitato', label: '💸 Budget limitato' },
            { value: 'mancanza_risorse', label: '👥 Mancanza di risorse' },
            { value: 'lead_scarsi', label: '🔍 Lead scarsi o poco qualificati' },
            { value: 'smarketing', label: '🔀 Sales e marketing non allineati' },
            { value: 'dati_scarsi', label: '📉 Dati e analytics insufficienti' },
            { value: 'concorrenza', label: '⚔️ Forte concorrenza' },
            { value: 'brand_debole', label: '🌫️ Brand poco riconoscibile' },
            { value: 'strumenti', label: '🔧 Strumenti inadeguati' },
          ]} />
        </Card>
        <Card>
          <Label text="Quali ostacoli frenano la crescita dell'azienda?" hint="Seleziona tutti quelli rilevanti." />
          <MultiChoice columns={2} value={s.ostacoliCrescita} onChange={v => u({ ostacoliCrescita: v })} options={[
            { value: 'cicli_lunghi', label: '⏳ Cicli di vendita troppo lunghi' },
            { value: 'churn', label: '📉 Alto tasso di abbandono clienti' },
            { value: 'posizionamento', label: '🎯 Posizionamento poco chiaro' },
            { value: 'team_piccolo', label: '🙋 Team troppo piccolo' },
            { value: 'tecnologia', label: '🖥️ Tecnologia obsoleta' },
            { value: 'prezzo', label: '💰 Sensibilità al prezzo' },
          ]} />
        </Card>
      </div>
      <NavButtons step={10} total={TOTAL_STEPS} onBack={onBack} onNext={onNext} isLast
        canNext={!!s.obiettivoPrincipale && !!s.sfidaPrincipale} />
    </div>
  );
}

/* ─── Results page ─────────────────────────────────────────── */

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
        <div className="h-2 rounded-full transition-all duration-700"
          style={{ width: `${score * 10}%`, background: `linear-gradient(90deg, ${color}, ${BRAND.purple})` }} />
      </div>
      <span className="text-sm font-bold w-8 text-right" style={{ color }}>{score.toFixed(1)}</span>
    </div>
  );
}

function ResultsPage({ state, onReset }: { state: AssessmentState; onReset: () => void }) {
  const result = computeResult(state);
  const azienda = state.nomeAzienda ? state.nomeAzienda : 'La tua azienda';
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl p-6 text-center"
        style={{ background: 'linear-gradient(135deg, rgba(255,0,122,0.12), rgba(157,0,255,0.12))', border: '1px solid rgba(255,0,122,0.2)' }}>
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Assessment completato</p>
        <p className="text-lg font-semibold text-white mb-1">{azienda}</p>
        <p className="text-6xl font-black my-3" style={{ color: result.levelColor }}>{result.overall.toFixed(1)}<span className="text-2xl" style={{ color: 'rgba(255,255,255,0.3)' }}>/10</span></p>
        <span className="inline-block rounded-full px-4 py-1.5 text-sm font-bold"
          style={{ background: `${result.levelColor}22`, color: result.levelColor, border: `1.5px solid ${result.levelColor}44` }}>
          {result.level}
        </span>
        <p className="text-sm mt-4 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>{result.situazione}</p>
      </div>

      {/* Area scores */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>Punteggi per area</p>
        <div className="space-y-2">
          {result.areas.map(area => (
            <div key={area.id}>
              <button
                onClick={() => setExpanded(expanded === area.id ? null : area.id)}
                className="w-full rounded-xl p-4 text-left transition-all duration-150"
                style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${expanded === area.id ? 'rgba(255,0,122,0.25)' : 'rgba(255,255,255,0.07)'}` }}>
                <div className="flex items-center gap-2 mb-2">
                  <span>{area.emoji}</span>
                  <span className="font-semibold text-sm text-white flex-1">{area.title}</span>
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{expanded === area.id ? '▲' : '▼'}</span>
                </div>
                <ScoreBar score={area.score} color={result.levelColor} />
              </button>
              {expanded === area.id && (
                <div className="rounded-xl mt-1 p-4 space-y-2"
                  style={{ background: 'rgba(255,0,122,0.05)', border: '1px solid rgba(255,0,122,0.15)' }}>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>{area.description}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide mt-2 mb-1" style={{ color: BRAND.magenta }}>Suggerimenti</p>
                  {area.suggerimenti.map((s, i) => (
                    <p key={i} className="text-xs flex gap-2" style={{ color: 'rgba(255,255,255,0.75)' }}>
                      <ArrowRight className="w-3 h-3 mt-0.5 shrink-0" style={{ color: BRAND.magenta }} />{s}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Next steps */}
      <div className="rounded-2xl p-5" style={{ background: 'rgba(157,0,255,0.08)', border: '1px solid rgba(157,0,255,0.2)' }}>
        <p className="font-bold text-sm text-white mb-3">🎯 Prossimi 3 passi consigliati</p>
        <div className="space-y-2">
          {result.nextSteps.slice(0, 3).map((step, i) => (
            <div key={i} className="flex gap-3 items-start">
              <span className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: BRAND.purple, color: '#fff' }}>{i + 1}</span>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-2xl p-5 text-center" style={{ background: 'rgba(255,0,122,0.08)', border: '1px solid rgba(255,0,122,0.2)' }}>
        <p className="font-semibold text-white mb-1">Vuoi un piano d'azione personalizzato?</p>
        <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>Parliamo dei tuoi risultati e costruiamo insieme la strategia giusta.</p>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="rounded-full px-6 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 active:scale-95"
          style={{ background: `linear-gradient(135deg, ${BRAND.magenta}, ${BRAND.purple})`, boxShadow: '0 4px 20px rgba(255,0,122,0.35)' }}>
          Contatta Jessica →
        </button>
      </div>

      {/* Reset */}
      <button onClick={onReset}
        className="flex items-center gap-1.5 mx-auto text-xs transition-colors hover:text-white"
        style={{ color: 'rgba(255,255,255,0.35)' }}>
        <RotateCcw className="w-3 h-3" /> Ricomincia l'assessment
      </button>
    </div>
  );
}

/* ─── Main Wizard ──────────────────────────────────────────── */

type StepProps = {
  s: AssessmentState;
  u: (partial: Partial<AssessmentState>) => void;
  onNext: () => void;
  onBack?: () => void;
};

function IntroPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="text-center py-4">
      <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: BRAND.magenta }}>Tool gratuito</p>
      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
        S‑Marketing &<br />Growth Assessment
      </h3>
      <p className="text-sm mb-6 max-w-sm mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
        Un'analisi diagnostica per valutare l'efficacia del tuo motore di marketing. Scopri i tuoi punti di forza, individua i margini di crescita e ottieni un piano d'azione chiaro.
      </p>
      <div className="grid grid-cols-1 gap-3 mb-6 text-left max-w-xs mx-auto">
        {['~10 minuti per completarlo', '7 aree di analisi valutate', 'Risultati e suggerimenti immediati'].map(item => (
          <div key={item} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
            <Check className="w-4 h-4 shrink-0" style={{ color: BRAND.magenta }} />
            {item}
          </div>
        ))}
      </div>
      <button onClick={onStart}
        className="rounded-full px-8 py-3 font-bold text-white text-sm transition-all hover:scale-105 active:scale-95"
        style={{ background: `linear-gradient(135deg, ${BRAND.magenta}, ${BRAND.orange})`, boxShadow: '0 4px 20px rgba(255,0,122,0.4)' }}>
        Inizia l'Assessment →
      </button>
    </div>
  );
}

export function AssessmentWizard() {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<AssessmentState>(initialState);
  const update = (partial: Partial<AssessmentState>) => setState(prev => ({ ...prev, ...partial }));
  const goNext = () => setStep(s => s + 1);
  const goBack = () => setStep(s => s - 1);

  const props: StepProps = { s: state, u: update, onNext: goNext, onBack: step > 1 ? goBack : undefined };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-3xl overflow-hidden"
        style={{ border: '1px solid rgba(255,0,122,0.18)', boxShadow: '0 0 60px rgba(255,0,122,0.07), 0 20px 60px rgba(0,0,0,0.4)', background: '#0d0d0f' }}>
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${BRAND.magenta}, ${BRAND.orange}, ${BRAND.purple})` }} />
        <div className="p-5 md:p-7">
          {step === 0 && <IntroPage onStart={() => setStep(1)} />}
          {step > 0 && step <= TOTAL_STEPS && <ProgressBar step={step} total={TOTAL_STEPS} />}
          {step === 1 && <Step1 {...props} />}
          {step === 2 && <Step2 {...props} />}
          {step === 3 && <Step3 {...props} />}
          {step === 4 && <Step4 {...props} />}
          {step === 5 && <Step5 {...props} />}
          {step === 6 && <Step6 {...props} />}
          {step === 7 && <Step7 {...props} />}
          {step === 8 && <Step8 {...props} />}
          {step === 9 && <Step9 {...props} />}
          {step === 10 && <Step10 {...props} onNext={() => setStep(11)} />}
          {step === 11 && <ResultsPage state={state} onReset={() => { setState(initialState); setStep(0); }} />}
        </div>
      </div>
    </div>
  );
}
