'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkSymptomAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { SymptomCheckerInputSchema, type SymptomCheckerOutput } from '@/ai/schemas/symptom-checker-schemas';
import { Loader2, Sparkles, AlertTriangle } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = SymptomCheckerInputSchema;

export function SymptomCheckerTool() {
  const [result, setResult] = useState<SymptomCheckerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await checkSymptomAction(values);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Symptom Checker</CardTitle>
        <CardDescription>Describe your symptoms to get potential insights. This tool is not a substitute for professional medical advice.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="symptoms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe your symptoms</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I have a throbbing headache in my temples, and I feel nauseous."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Analyze Symptoms
            </Button>
          </form>
        </Form>

        {error && <p className="mt-4 text-destructive">{error}</p>}

        {result && (
          <div className="mt-6 space-y-4">
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary"/>
                    AI Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="prose prose-sm max-w-none dark:prose-invert">
                    <p><strong>Potential Conditions:</strong> {result.potentialConditions.join(', ')}</p>
                    <p><strong>Analysis:</strong> {result.analysis}</p>
                 </div>
              </CardContent>
            </Card>

             <Card className="border-destructive/50 bg-destructive/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                    <AlertTriangle className="h-5 w-5"/>
                    Disclaimer
                </CardTitle>
              </CardHeader>
              <CardContent className="text-destructive-foreground prose prose-sm max-w-none">
                 <p>{result.disclaimer}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
