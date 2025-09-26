'use client';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Triangle } from 'lucide-react';

interface BmiChartProps {
  bmi: number;
}

const bmiCategories = [
  { name: 'Underweight', max: 18.5, color: 'bg-blue-400', width: '28.3%' },
  { name: 'Normal', max: 25, color: 'bg-green-400', width: '21.7%' },
  { name: 'Overweight', max: 30, color: 'bg-yellow-400', width: '16.7%' },
  { name: 'Obesity', max: 40, color: 'bg-red-400', width: '33.3%' },
];

const MIN_BMI = 10;
const MAX_BMI = 40;

export function BmiChart({ bmi }: BmiChartProps) {
  const [markerPosition, setMarkerPosition] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const clampedBmi = Math.max(MIN_BMI, Math.min(MAX_BMI, bmi));
    const position = ((clampedBmi - MIN_BMI) / (MAX_BMI - MIN_BMI)) * 100;
    
    const timer = setTimeout(() => {
      setMarkerPosition(position);
    }, 100);

    return () => clearTimeout(timer);
  }, [bmi]);
  
  return (
    <div className="w-full space-y-2">
      <div className="relative h-10 w-full">
        {/* BMI Marker */}
        <div
          className="absolute z-10 -top-5 transition-all duration-1000 ease-out flex flex-col items-center"
          style={{
            left: `${markerPosition}%`,
            transform: 'translateX(-50%)',
            opacity: isMounted ? 1 : 0,
          }}
        >
          <span className="text-xs font-bold text-accent-foreground bg-accent px-2 py-0.5 rounded-full shadow-lg">
            {bmi.toFixed(1)}
          </span>
          <Triangle className="h-3 w-3 text-accent fill-accent -mt-1" />
        </div>

        {/* Categories Bar */}
        <div className="flex h-3 w-full rounded-full overflow-hidden shadow-inner">
          {bmiCategories.map((cat) => (
            <div key={cat.name} className={cn('h-full', cat.color)} style={{ width: cat.width }} />
          ))}
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between text-xs text-muted-foreground px-1">
        <span>{MIN_BMI}</span>
        <span className="hidden sm:inline">18.5</span>
        <span className="hidden sm:inline">25</span>
        <span className="hidden sm:inline">30</span>
        <span>{MAX_BMI}</span>
      </div>
    </div>
  );
}
