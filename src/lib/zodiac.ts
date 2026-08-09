/** Cálculo do signo solar a partir da data de nascimento (birth_date). */
export type SunSign = {
  key: string;
  name: string;
  symbol: string;
};

const SIGNS: Array<{ until: [number, number] } & SunSign> = [
  { until: [1, 19], key: "capricorn", name: "Capricórnio", symbol: "♑" },
  { until: [2, 18], key: "aquarius", name: "Aquário", symbol: "♒" },
  { until: [3, 20], key: "pisces", name: "Peixes", symbol: "♓" },
  { until: [4, 19], key: "aries", name: "Áries", symbol: "♈" },
  { until: [5, 20], key: "taurus", name: "Touro", symbol: "♉" },
  { until: [6, 20], key: "gemini", name: "Gêmeos", symbol: "♊" },
  { until: [7, 22], key: "cancer", name: "Câncer", symbol: "♋" },
  { until: [8, 22], key: "leo", name: "Leão", symbol: "♌" },
  { until: [9, 22], key: "virgo", name: "Virgem", symbol: "♍" },
  { until: [10, 22], key: "libra", name: "Libra", symbol: "♎" },
  { until: [11, 21], key: "scorpio", name: "Escorpião", symbol: "♏" },
  { until: [12, 21], key: "sagittarius", name: "Sagitário", symbol: "♐" },
  { until: [12, 31], key: "capricorn", name: "Capricórnio", symbol: "♑" },
];

/** birthDate no formato ISO `YYYY-MM-DD`. */
export function getSunSign(birthDate: string | undefined): SunSign | null {
  if (!birthDate) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
  if (!match) return null;
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  for (const sign of SIGNS) {
    const [m, d] = sign.until;
    if (month < m || (month === m && day <= d)) {
      return { key: sign.key, name: sign.name, symbol: sign.symbol };
    }
  }
  return null;
}
