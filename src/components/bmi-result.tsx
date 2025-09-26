import type { BmiResultData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BmiChart } from './bmi-chart';

interface BmiResultProps {
  data: BmiResultData;
}

export function BmiResult({ data }: BmiResultProps) {
  const { bmi, category, reasoning } = data;

  const getCategoryColor = () => {
    switch (category) {
      case 'Underweight':
        return 'text-blue-500';
      case 'Normal Weight':
        return 'text-green-500';
      case 'Overweight':
        return 'text-yellow-500';
      case 'Obesity':
        return 'text-red-500';
      default:
        return 'text-foreground';
    }
  };

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-xl animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardDescription className="text-center">Your Result</CardDescription>
        <CardTitle className="text-center text-5xl font-bold font-headline">{bmi.toFixed(1)}</CardTitle>
        <p className={`text-center font-semibold ${getCategoryColor()}`}>{category}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <BmiChart bmi={bmi} />
        <div className="text-center bg-background/50 p-4 rounded-lg border">
            <p className="text-sm text-muted-foreground font-semibold">AI Snapshot</p>
            <p className="text-foreground">{reasoning}</p>
        </div>
      </CardContent>
    </Card>
  );
}
