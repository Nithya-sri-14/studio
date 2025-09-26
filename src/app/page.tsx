import BmiCalculator from '@/components/bmi-calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 md:p-8">
      <BmiCalculator />
    </main>
  );
}
