import type { AssessmentState, AssessmentResult, AreaScore } from './assessmentTypes';

function clamp(v: number, min = 0, max = 10): number {
  return Math.min(max, Math.max(min, v));
}

function avg(...values: (number | null | undefined)[]): number {
  const valid = values.filter((v): v is number => v !== null && v !== undefined && !isNaN(v));
  return valid.length === 0 ? 0 : valid.reduce((s, v) => s + v, 0) / valid.length;
}

function scoreCrm(s: AssessmentState): { score: number; suggerimenti: string[] } {
  const crmMap: Record<string, number> = {
    hubspot: 9, salesforce: 10, pipedrive: 8, zoho: 7, microsoft_dynamics: 8,
    altro: 6, excel_fogli: 2, nessuno: 0,
  };
  const base = crmMap[s.crmUtilizzato] ?? 5;
  const salesMap: Record<string, number> = { si: 10, parzialmente: 5, no: 0 };
  const sitoScore = s.sitoIntegratoCrm === 'si' ? 10 : 2;
  const anzMap: Record<string, number> = { '3+': 10, '1-2': 7, '<1': 4, nessuno: 0 };
  const qualScore = s.qualitaDatabase ? (s.qualitaDatabase - 1) * 2.5 : 0;
  const penalty = Math.min(s.problemiDatabase.length * 1.5, 5);
  const raw = avg(base, salesMap[s.salesUsaCrm] ?? 3, sitoScore, anzMap[s.crmAnzianita] ?? 3, qualScore) - penalty;
  const score = clamp(raw);
  const suggerimenti = score < 5
    ? ['Adotta un CRM dedicato per tracciare ogni opportunità', 'Forma il team sales all\'utilizzo quotidiano del CRM', 'Integra il sito web con il CRM per catturare i lead automaticamente']
    : ['Pulisci e deduplicato il database regolarmente', 'Attiva il lead scoring automatico nel CRM', 'Sfrutta i report del CRM per le decisioni strategiche'];
  return { score, suggerimenti };
}

function scoreCanali(s: AssessmentState): { score: number; suggerimenti: string[] } {
  const count = s.canaliAcquisizione.length;
  const channelScore = Math.min(count * 1.8, 10);
  let leadScore = 0;
  if (!s.leadMensiliNonNoto && s.leadMensili > 0) leadScore = Math.min(s.leadMensili / 4, 10);
  const premiumChannels = ['linkedin', 'google_ads', 'seo_organico', 'email_marketing', 'referral'];
  const premiumBonus = s.canaliAcquisizione.some(c => premiumChannels.includes(c)) ? 1 : 0;
  const score = clamp(avg(channelScore, leadScore) + premiumBonus);
  const suggerimenti = score < 5
    ? ['Definisci i 2-3 canali principali e presidiali con costanza', 'Avvia una strategia SEO per generare lead organici', 'Implementa un programma referral tra i clienti esistenti']
    : ['Analizza il CAC per canale e ottimizza il budget', 'Testa nuovi canali in modo incrementale', 'Automatizza il nurturing dei lead per ciascun canale'];
  return { score, suggerimenti };
}

function scoreContenuti(s: AssessmentState): { score: number; suggerimenti: string[] } {
  const freqMap: Record<string, number> = {
    plurisettimanale: 10, settimanale: 8, bisettimanale: 6, mensile: 4, raramente: 1, mai: 0,
  };
  const freqScore = freqMap[s.frequenzaContenuti] ?? 0;
  const channelScore = Math.min(s.canaliContenuti.length * 2.5, 10);
  const score = clamp(avg(freqScore, channelScore));
  const suggerimenti = score < 5
    ? ['Crea un piano editoriale mensile con almeno 2 contenuti/settimana', 'Parti da LinkedIn per costruire autorevolezza nel tuo settore', 'Produci un caso studio ogni trimestre']
    : ['Diversifica i formati (video, podcast, infografiche)', 'Ottimizza i contenuti esistenti per la SEO', 'Ricicla i contenuti high-performing su più canali'];
  return { score, suggerimenti };
}

function scoreAdvertising(s: AssessmentState): { score: number; suggerimenti: string[] } {
  if (s.investimentoAdv === 'no') {
    return {
      score: 0,
      suggerimenti: ['Inizia con un budget piccolo su Google Ads o LinkedIn', 'Testa le campagne retargeting sugli utenti del sito', 'Misura il CPL (costo per lead) fin dal primo giorno'],
    };
  }
  const advMap: Record<string, number> = { si_ottimizzato: 10, si_non_ottimizzato: 4 };
  const platScore = Math.min(s.piattaformeAdv.length * 2.5, 10);
  const score = clamp(avg(advMap[s.investimentoAdv] ?? 4, platScore));
  const suggerimenti = score < 7
    ? ['Imposta il tracciamento delle conversioni su ogni campagna', 'Ottimizza le landing page per ridurre il costo per lead', 'Fai A/B test sui copy degli annunci ogni mese']
    : ['Sperimenta con campagne ABM (Account-Based Marketing)', 'Integra la spesa advertising con il CRM per misurare il ROI reale', 'Esplora LinkedIn Ads per il B2B se non già attivo'];
  return { score, suggerimenti };
}

function scoreSales(s: AssessmentState): { score: number; suggerimenti: string[] } {
  const procMap: Record<string, number> = { si: 10, parzialmente: 5, no: 0 };
  const lsMap: Record<string, number> = { si: 10, no: 0 };
  const meetMap: Record<string, number> = { settimanale: 10, bisettimanale: 8, mensile: 6, trimestrale: 3, mai: 0 };
  const score = clamp(avg(procMap[s.salesProcessiStandard] ?? 3, lsMap[s.leadScoring] ?? 0, meetMap[s.meetingSalesMktg] ?? 2));
  const suggerimenti = score < 5
    ? ['Definisci un processo di vendita standard e documentalo', 'Introduci un sistema di lead scoring anche semplice', 'Organizza una riunione mensile Sales-Marketing sui risultati']
    : ['Automatizza il passaggio MQL→SQL con regole nel CRM', 'Condividi i dati di win/loss analysis tra sales e marketing', 'Definisci SLA condivisi tra marketing e sales'];
  return { score, suggerimenti };
}

function scoreAutomazioni(s: AssessmentState): { score: number; suggerimenti: string[] } {
  const funnelMap: Record<string, number> = { si: 10, parziale: 5, no: 0 };
  const autoMap: Record<string, number> = { '5+': 10, '3-5': 7, '1-2': 4, '0': 0 };
  const persMap: Record<string, number> = { si: 10, no: 0 };
  const score = clamp(avg(funnelMap[s.funnelStrutturato] ?? 0, autoMap[s.numeroAutomazioni] ?? 0, persMap[s.automazioniPersonalizzate] ?? 0));
  const suggerimenti = score < 5
    ? ['Mappa il funnel end-to-end dal primo contatto alla vendita', 'Implementa almeno un workflow di nurturing automatico', 'Automatizza le email di follow-up post-demo o post-richiesta']
    : ['Personalizza i flussi automatici in base al comportamento del lead', 'Mappa i trigger comportamentali per passaggi di stadio nel CRM', 'Integra automazioni post-vendita per retention e upsell'];
  return { score, suggerimenti };
}

function scoreAnalytics(s: AssessmentState): { score: number; suggerimenti: string[] } {
  const matScore = s.maturitaMisurazione ? (s.maturitaMisurazione - 1) * 2.5 : 0;
  const kpiScore = Math.min(s.kpiTracciati.length * 1.5, 10);
  const objMap: Record<string, number> = { si: 10, no: 0 };
  const score = clamp(avg(matScore, kpiScore, objMap[s.haObiettivi] ?? 0));
  const suggerimenti = score < 5
    ? ['Definisci 3-5 KPI chiave e inizia a misurarli ogni settimana', 'Imposta Google Analytics 4 e il monitoraggio eventi sul sito', 'Crea un dashboard semplice per monitorare lead e conversioni']
    : ['Costruisci un report mensile condiviso con il team', 'Traccia il Customer Acquisition Cost per ogni canale', 'Misura il LTV (lifetime value) per prioritizzare i segmenti migliori'];
  return { score, suggerimenti };
}

export function computeResult(s: AssessmentState): AssessmentResult {
  const crm = scoreCrm(s);
  const canali = scoreCanali(s);
  const contenuti = scoreContenuti(s);
  const advertising = scoreAdvertising(s);
  const sales = scoreSales(s);
  const automazioni = scoreAutomazioni(s);
  const analytics = scoreAnalytics(s);

  const areas: AreaScore[] = [
    { id: 'crm', title: 'CRM & Dati', emoji: '🗄️', score: crm.score, description: 'Qualità del CRM, adozione del team sales e affidabilità del database.', suggerimenti: crm.suggerimenti },
    { id: 'canali', title: 'Canali & Acquisizione', emoji: '📡', score: canali.score, description: 'Diversità dei canali di acquisizione clienti e volume di lead generati.', suggerimenti: canali.suggerimenti },
    { id: 'contenuti', title: 'Contenuti & Authority', emoji: '✍️', score: contenuti.score, description: 'Frequenza e distribuzione dei contenuti per attrarre e nutrire i contatti.', suggerimenti: contenuti.suggerimenti },
    { id: 'advertising', title: 'Advertising', emoji: '📣', score: advertising.score, description: 'Investimento in paid media e livello di ottimizzazione delle campagne.', suggerimenti: advertising.suggerimenti },
    { id: 'sales', title: 'Sales & Allineamento', emoji: '🤝', score: sales.score, description: 'Processi di vendita standardizzati e allineamento tra marketing e sales.', suggerimenti: sales.suggerimenti },
    { id: 'automazioni', title: 'Automazioni & Funnel', emoji: '⚙️', score: automazioni.score, description: 'Struttura del funnel e numero di processi automatizzati attivi.', suggerimenti: automazioni.suggerimenti },
    { id: 'analytics', title: 'Analytics & Misurazione', emoji: '📊', score: analytics.score, description: 'KPI monitorati e maturità nella misurazione delle performance marketing.', suggerimenti: analytics.suggerimenti },
  ];

  const overall = clamp(avg(...areas.map(a => a.score)));

  let level: string;
  let levelColor: string;
  if (overall < 3) { level = 'Nascente'; levelColor = '#94a3b8'; }
  else if (overall < 5) { level = 'In Costruzione'; levelColor = '#FF5E00'; }
  else if (overall < 7) { level = 'Strutturato'; levelColor = '#FF007A'; }
  else if (overall < 9) { level = 'Avanzato'; levelColor = '#9D00FF'; }
  else { level = 'Leader'; levelColor = '#10b981'; }

  let situazione: string;
  if (overall < 4) {
    situazione = "L'azienda ha avviato le prime attività strutturate e dispone di una base operativa su cui costruire, con ampi margini di crescita nelle aree fondamentali.";
  } else if (overall < 6.5) {
    situazione = "L'azienda dispone di una base solida, con diversi processi già avviati e funzionanti. Ci sono margini di ottimizzazione mirati nelle aree più deboli.";
  } else {
    situazione = "L'azienda mostra un livello di maturità elevato, con processi ben strutturati sulla maggior parte delle aree. Il focus può spostarsi sull'ottimizzazione avanzata.";
  }

  const weakAreas = [...areas].sort((a, b) => a.score - b.score).slice(0, 3);
  const nextSteps = weakAreas.flatMap(a => a.suggerimenti.slice(0, 1));

  return { overall, level, levelColor, situazione, areas, nextSteps };
}
