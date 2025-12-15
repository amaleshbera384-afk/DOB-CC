export interface AgeStats {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  hours: number;
  minutes: number;
  nextBirthdayDays: number;
  dayOfWeekBorn: string;
}

export interface AiInsights {
  historicalEvents: string[];
  generationFact: string;
  personalityTrait: string;
  famousSharers: string[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export const ZODIAC_SIGNS = [
  "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini",
  "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"
];