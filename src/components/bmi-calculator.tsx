'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';
import { getBmiClassification } from '@/app/actions';
import type { BmiResultData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BmiResult } from './bmi-result';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  weight: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Weight must be a positive number',
  }),
  height: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Height must be a positive number',
  }),
});

export default function BmiCalculator() {
  const [result, setResult] = useState<BmiResultData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weight: '',
      height: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await getBmiClassification({
      weight: parseFloat(values.weight),
      height: parseFloat(values.height),
    });

    if (response.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error,
      });
      setResult(null);
    } else if (response.result) {
      setResult(response.result);
    }
    setIsLoading(false);
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-8">
      <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline font-bold">BMI Snapshot</CardTitle>
          <CardDescription>Enter your weight and height to see your BMI snapshot.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight (kg)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 70" {...field} type="number" step="0.1" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="height"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Height (m)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 1.75" {...field} type="number" step="0.01" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Calculating...' : 'Calculate BMI'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {result && (
        <BmiResult data={result} />
      )}
    </div>
  );
}
