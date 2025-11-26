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
import { Loader2, Sparkles, AlertTriangle, Pill, Leaf } from 'lucide-react';
import { Separator } from '../ui/separator';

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
        {!result ? (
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
                {isLoading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing Symptoms...
                    </>
                ) : "Analyze Symptoms"
                }
              </Button>
            </form>
          </Form>
        ) : (
          <div className="mt-6 space-y-6">
            {result.isSerious ? (
               <Card className="border-destructive bg-destructive/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-destructive">
                            <AlertTriangle className="h-6 w-6"/>
                            Potentially Serious Symptoms Detected
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="text-destructive-foreground/90 space-y-2">
                        <p>{result.analysis}</p>
                        <p className="font-bold">{result.disclaimer}</p>
                    </CardContent>
                </Card>
            ) : (
                <>
                    <Card className="bg-secondary/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary"/>
                                AI Analysis
                            </CardTitle>
                            <CardDescription>{result.analysis}</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <p className="text-sm"><strong>Possible Cause Category:</strong> {result.possibleCause}</p>
                        </CardContent>
                    </Card>
                    
                    <Separator />
                    
                    <div className="space-y-2">
                         <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Pill />
                            Over-the-Counter Suggestions
                        </h3>
                        <p className="text-sm text-muted-foreground prose prose-sm max-w-none dark:prose-invert">
                            {result.overTheCounterMedication}
                        </p>
                    </div>

                     <div className="space-y-2">
                         <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Leaf />
                            Natural & Dietary Remedies
                        </h3>
                        <p className="text-sm text-muted-foreground prose prose-sm max-w-none dark:prose-invert">
                            {result.naturalRemedies}
                        </p>
                    </div>

                    <Card className="border-amber-500/50 bg-amber-500/10">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400 text-base">
                                <AlertTriangle className="h-5 w-5"/>
                                Important Disclaimer
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-amber-800/90 dark:text-amber-300/90 prose prose-sm max-w-none">
                            <p>{result.disclaimer}</p>
                        </CardContent>
                    </Card>
                </>
            )}
             <Button onClick={() => setResult(null)} variant="outline">
              Check Different Symptoms
            </Button>
          </div>
        )}
        
        {error && <p className="mt-4 text-destructive">{error}</p>}

      </CardContent>
    </Card>
  );
}
