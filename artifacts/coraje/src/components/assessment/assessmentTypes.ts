export interface AssessmentState {
  nomeAzienda: string;
  dimensioneAzienda: string;
  settore: string;
  fatturatoFascia: string;
  faseBusiness: string;

  modelloPrincipale: string;
  modelloTipoVendita: string;

  canaliAcquisizione: string[];

  crmUtilizzato: string;
  salesUsaCrm: string;
  sitoIntegratoCrm: string;
  crmAnzianita: string;
  qualitaDatabase: number;
  problemiDatabase: string[];

  teamMarketingInterno: string;
  budgetMensile: string;
  leadMensili: number;
  leadMensiliNonNoto: boolean;

  funnelStrutturato: string;
  convFunnelNonMonitorato: boolean;
  convLeadOpportunita: number;
  convOpportunitaCliente: number;

  frequenzaContenuti: string;
  canaliContenuti: string[];
  investimentoAdv: string;
  piattaformeAdv: string[];

  salesProcessiStandard: string;
  leadScoring: string;
  meetingSalesMktg: string;
  numeroAutomazioni: string;
  automazioniPersonalizzate: string;

  maturitaMisurazione: number;
  kpiTracciati: string[];
  haObiettivi: string;

  obiettivoPrincipale: string;
  sfidaPrincipale: string;
  ostacoliCrescita: string[];
}

export interface AreaScore {
  id: string;
  title: string;
  emoji: string;
  score: number;
  description: string;
  suggerimenti: string[];
}

export interface AssessmentResult {
  overall: number;
  level: string;
  levelColor: string;
  situazione: string;
  areas: AreaScore[];
  nextSteps: string[];
}

export const initialState: AssessmentState = {
  nomeAzienda: '',
  dimensioneAzienda: '',
  settore: '',
  fatturatoFascia: '',
  faseBusiness: '',
  modelloPrincipale: '',
  modelloTipoVendita: '',
  canaliAcquisizione: [],
  crmUtilizzato: '',
  salesUsaCrm: '',
  sitoIntegratoCrm: '',
  crmAnzianita: '',
  qualitaDatabase: 0,
  problemiDatabase: [],
  teamMarketingInterno: '',
  budgetMensile: '',
  leadMensili: 0,
  leadMensiliNonNoto: false,
  funnelStrutturato: '',
  convFunnelNonMonitorato: false,
  convLeadOpportunita: 0,
  convOpportunitaCliente: 0,
  frequenzaContenuti: '',
  canaliContenuti: [],
  investimentoAdv: '',
  piattaformeAdv: [],
  salesProcessiStandard: '',
  leadScoring: '',
  meetingSalesMktg: '',
  numeroAutomazioni: '',
  automazioniPersonalizzate: '',
  maturitaMisurazione: 0,
  kpiTracciati: [],
  haObiettivi: '',
  obiettivoPrincipale: '',
  sfidaPrincipale: '',
  ostacoliCrescita: [],
};
