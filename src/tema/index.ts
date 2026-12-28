export const culori = {
  fundal: '#101113',
  card: '#1C1E21',
  cardRidicat: '#24272B',
  camp: '#2A2D31',
  margine: '#2A2D31',
  marginePuternica: '#3A3E44',

  accent: '#B8F525',
  accentStins: '#2C3A10',
  peAccent: '#101113',

  text: '#FFFFFF',
  textSecundar: '#9A9FA5',
  textTertiar: '#6B7076',

  succes: '#B8F525',
  avertisment: '#F5A623',
  eroare: '#FF5A5A',

  bara: '#2F3338',
  suprapunere: 'rgba(16,17,19,0.72)',
} as const;

export const raze = {
  mic: 10,
  mediu: 14,
  mare: 20,
  foarteMare: 28,
  pastila: 999,
} as const;

export const spatii = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 20,
  xxl: 28,
} as const;

export const text = {
  titluMare: { fontSize: 30, fontWeight: '800', color: culori.text, letterSpacing: -0.5 },
  titlu: { fontSize: 22, fontWeight: '800', color: culori.text, letterSpacing: -0.3 },
  sectiune: { fontSize: 18, fontWeight: '800', color: culori.text, letterSpacing: -0.2 },
  corpTare: { fontSize: 15, fontWeight: '700', color: culori.text },
  corp: { fontSize: 15, fontWeight: '500', color: culori.text },
  mic: { fontSize: 13, fontWeight: '500', color: culori.textSecundar },
  micTare: { fontSize: 13, fontWeight: '700', color: culori.text },
  eticheta: { fontSize: 11, fontWeight: '700', color: culori.textSecundar, letterSpacing: 0.3 },
} as const;

export const umbra = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 12,
  elevation: 4,
} as const;
