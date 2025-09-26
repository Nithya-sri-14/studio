'use server';

import type { BmiCategory, BmiResultData, BmiActionState } from '@/lib/types';

export async function getBmiClassification(data: {
  weight: number;
  height: number;
}): Promise<BmiActionState> {
  const { weight, height } = data;

  if (!weight || !height || weight <= 0 || height <= 0) {
    return { error: 'Invalid input. Please enter positive numbers for weight and height.' };
  }
  
  if (height > 3) {
      return { error: 'Please enter height in meters (e.g., 1.75).' };
  }

  const bmi = parseFloat((weight / (height * height)).toFixed(1));

  let category: BmiCategory;
  let reasoning: string;

  if (bmi < 18.5) {
    category = 'Underweight';
    const diff = 18.5 - bmi;
    if (diff > 2) {
      reasoning = 'Your BMI is in the underweight category. It is significantly below the normal weight range.';
    } else {
      reasoning = 'Your BMI is considered underweight, but you are very close to the normal weight range.';
    }
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal Weight';
    if (bmi < 20) {
      reasoning = 'Your BMI is in the healthy normal weight range, towards the lower end.';
    } else if (bmi > 23) {
      reasoning = 'Your BMI is perfectly within the healthy normal weight range, towards the higher end.';
    } else {
      reasoning = 'Congratulations! Your BMI is right in the middle of the healthy normal weight range.';
    }
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    const diff = bmi - 24.9;
    if (diff < 1.5) {
      reasoning = 'Your BMI is just over the threshold into the overweight category. A small change could bring you into the normal range.';
    } else {
      reasoning = 'Your BMI falls into the overweight category, indicating a higher than ideal weight for your height.';
    }
  } else {
    category = 'Obesity';
    if (bmi < 32) {
      reasoning = 'Your BMI is in the obesity category. It is recommended to consult a healthcare provider.';
    } else {
      reasoning = 'Your BMI is significantly into the obesity range, which can pose health risks. Seeking advice from a healthcare professional is strongly advised.';
    }
  }

  const result: BmiResultData = {
    bmi,
    category,
    reasoning,
  };

  return { result };
}
