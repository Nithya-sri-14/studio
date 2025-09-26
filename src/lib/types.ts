export type BmiCategory = 'Underweight' | 'Normal Weight' | 'Overweight' | 'Obesity';

export interface BmiResultData {
  bmi: number;
  category: BmiCategory;
  reasoning: string;
}

export interface BmiActionState {
  result?: BmiResultData;
  error?: string;
}
