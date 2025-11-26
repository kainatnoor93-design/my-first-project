'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getMedicationInfoAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MedicationInformationOutput } from '@/ai/flows/medication-information';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Loader2, Pill } from 'lucide-react';
import placeholderImage from '@/lib/placeholder-images.json'

const formSchema = z.object({
  medicationName: z.string().min(2, 'Please enter a medication name.'),
});

export function MedicationInfoTool() {
  const [result, setResult] = useState<MedicationInformationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medicationName: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await getMedicationInfoAction(values);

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
        <CardTitle>Medication Information</CardTitle>
        <CardDescription>Enter a medication name to get detailed information.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="medicationName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Medication Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Aspirin" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Information
            </Button>
          </form>
        </Form>

        {error && <p className="mt-4 text-destructive">{error}</p>}

        {result && (
          <div className="mt-6 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                  <div className='relative w-24 h-24'>
                    <Image
                      src={result.drugImage || placeholderImage.placeholderImages[0].imageUrl}
                      alt={form.getValues('medicationName')}
                      layout="fill"
                      objectFit='contain'
                      className="rounded-lg"
                      data-ai-hint="medication pill"
                    />
                  </div>
                  <CardTitle className="text-2xl font-bold font-headline">{form.getValues('medicationName')}</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible defaultValue="dosage" className="w-full">
                    <AccordionItem value="dosage">
                        <AccordionTrigger>Dosage Instructions</AccordionTrigger>
                        <AccordionContent className="prose prose-sm max-w-none">
                        {result.dosageInstructions || "No information available."}
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="side-effects">
                        <AccordionTrigger>Possible Side Effects</AccordionTrigger>
                        <AccordionContent className="prose prose-sm max-w-none">
                        {result.sideEffects || "No information available."}
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="contraindications">
                        <AccordionTrigger>Contraindications</AccordionTrigger>
                        <AccordionContent className="prose prose-sm max-w-none">
                        {result.contraindications || "No information available."}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
