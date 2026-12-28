import { Path, Svg } from 'react-native-svg';

import { GrupaId } from '@/date/tipuri';
import { culori } from '@/tema';

export type Fata = 'fata' | 'spate';

/** Regiuni desenate pe silueta stilizată. Grupele fără corespondent anatomic
 *  (cardio, mobilitate, încălzire) nu apar aici și se aleg din listă. */
type Regiune = { grupa: GrupaId; cai: string[] };

const SCHELET = [
  // cap
  'M100 10 C113 10 122 21 122 34 C122 49 113 60 100 60 C87 60 78 49 78 34 C78 21 87 10 100 10 Z',
  // gât
  'M89 56 L111 56 L113 74 L87 74 Z',
  // mâini
  'M34 204 C30 214 30 226 36 232 C42 236 50 232 50 222 C50 214 48 208 46 204 Z',
  'M166 204 C170 214 170 226 164 232 C158 236 150 232 150 222 C150 214 152 208 154 204 Z',
  // labe
  'M80 378 C76 388 76 400 84 404 C92 406 96 400 95 390 L94 378 Z',
  'M120 378 C124 388 124 400 116 404 C108 406 104 400 105 390 L106 378 Z',
];

const FATA: Regiune[] = [
  {
    grupa: 'umeri',
    cai: [
      'M79 72 C66 73 56 82 52 95 C50 104 55 112 63 111 C71 110 77 100 79 90 Z',
      'M121 72 C134 73 144 82 148 95 C150 104 145 112 137 111 C129 110 123 100 121 90 Z',
    ],
  },
  {
    grupa: 'piept',
    cai: [
      'M79 73 L99 78 L99 125 L81 119 C72 110 72 88 79 73 Z',
      'M121 73 L101 78 L101 125 L119 119 C128 110 128 88 121 73 Z',
    ],
  },
  {
    grupa: 'biceps',
    cai: [
      'M53 99 C46 112 42 129 44 147 C46 157 57 159 61 149 C65 133 65 114 63 105 Z',
      'M147 99 C154 112 158 129 156 147 C154 157 143 159 139 149 C135 133 135 114 137 105 Z',
    ],
  },
  {
    grupa: 'abdomen',
    cai: ['M82 123 L118 123 L116 196 C111 206 89 206 84 196 Z'],
  },
  {
    grupa: 'antebrate',
    cai: [
      'M45 151 C38 167 34 187 34 203 C34 212 45 214 49 204 C55 188 59 168 59 155 Z',
      'M155 151 C162 167 166 187 166 203 C166 212 155 214 151 204 C145 188 141 168 141 155 Z',
    ],
  },
  {
    grupa: 'cvadricepsi',
    cai: [
      'M83 200 C75 221 73 257 77 293 C79 305 92 305 94 293 C98 259 99 223 99 202 Z',
      'M117 200 C125 221 127 257 123 293 C121 305 108 305 106 293 C102 259 101 223 101 202 Z',
    ],
  },
  {
    grupa: 'gambe',
    cai: [
      'M78 300 C74 322 76 354 82 379 C84 389 94 389 94 379 C96 351 96 322 94 300 Z',
      'M122 300 C126 322 124 354 118 379 C116 389 106 389 106 379 C104 351 104 322 106 300 Z',
    ],
  },
];

const SPATE: Regiune[] = [
  {
    grupa: 'trapez',
    cai: ['M83 63 L117 63 L133 92 L119 113 L100 105 L81 113 L67 92 Z'],
  },
  {
    grupa: 'umeri',
    cai: [
      'M79 72 C66 73 56 82 52 95 C50 104 55 112 63 111 C71 110 77 100 79 90 Z',
      'M121 72 C134 73 144 82 148 95 C150 104 145 112 137 111 C129 110 123 100 121 90 Z',
    ],
  },
  {
    grupa: 'spate',
    cai: [
      'M71 109 C60 119 58 141 64 163 C70 175 87 173 93 161 L95 111 Z',
      'M129 109 C140 119 142 141 136 163 C130 175 113 173 107 161 L105 111 Z',
    ],
  },
  {
    grupa: 'triceps',
    cai: [
      'M53 99 C46 112 42 129 44 147 C46 157 57 159 61 149 C65 133 65 114 63 105 Z',
      'M147 99 C154 112 158 129 156 147 C154 157 143 159 139 149 C135 133 135 114 137 105 Z',
    ],
  },
  {
    grupa: 'antebrate',
    cai: [
      'M45 151 C38 167 34 187 34 203 C34 212 45 214 49 204 C55 188 59 168 59 155 Z',
      'M155 151 C162 167 166 187 166 203 C166 212 155 214 151 204 C145 188 141 168 141 155 Z',
    ],
  },
  {
    grupa: 'lombari',
    cai: ['M85 161 L115 161 L113 195 C109 203 91 203 87 195 Z'],
  },
  {
    grupa: 'fesieri',
    cai: [
      'M79 195 C70 206 70 229 81 239 C89 245 99 241 100 231 L100 197 Z',
      'M121 195 C130 206 130 229 119 239 C111 245 101 241 100 231 L100 197 Z',
    ],
  },
  {
    grupa: 'femurali',
    cai: [
      'M80 239 C75 259 75 283 79 300 C81 310 92 310 94 300 C98 280 99 258 99 241 Z',
      'M120 239 C125 259 125 283 121 300 C119 310 108 310 106 300 C102 280 101 258 101 241 Z',
    ],
  },
  {
    grupa: 'gambe',
    cai: [
      'M78 300 C74 322 76 354 82 379 C84 389 94 389 94 379 C96 351 96 322 94 300 Z',
      'M122 300 C126 322 124 354 118 379 C116 389 106 389 106 379 C104 351 104 322 106 300 Z',
    ],
  },
];

export const GRUPE_PE_FATA: Record<Fata, GrupaId[]> = {
  fata: FATA.map((r) => r.grupa),
  spate: [...new Set(SPATE.map((r) => r.grupa))],
};

export function Corp({
  fata,
  selectata,
  intensitate,
  onApasa,
  latime = 200,
  inaltime = 420,
}: {
  fata: Fata;
  selectata: GrupaId | null;
  /** 0..1 pe grupă — colorează proporțional cu volumul antrenat. */
  intensitate?: Partial<Record<GrupaId, number>>;
  onApasa: (grupa: GrupaId) => void;
  latime?: number;
  inaltime?: number;
}) {
  const regiuni = fata === 'fata' ? FATA : SPATE;

  return (
    <Svg width={latime} height={inaltime} viewBox="0 0 200 420">
      {SCHELET.map((d, i) => (
        <Path key={`s${i}`} d={d} fill={culori.camp} stroke={culori.margine} strokeWidth={1} />
      ))}

      {regiuni.map((r) =>
        r.cai.map((d, i) => {
          const activ = selectata === r.grupa;
          const nivel = intensitate?.[r.grupa] ?? 0;
          return (
            <Path
              key={`${r.grupa}-${i}`}
              d={d}
              fill={activ ? culori.accent : culori.cardRidicat}
              fillOpacity={activ ? 1 : 0.35 + nivel * 0.65}
              stroke={activ ? culori.accent : culori.marginePuternica}
              strokeWidth={activ ? 1.5 : 1}
              onPress={() => onApasa(r.grupa)}
            />
          );
        }),
      )}
    </Svg>
  );
}
