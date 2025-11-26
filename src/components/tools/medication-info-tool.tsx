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
import { type MedicationInformationOutput, MedicationInformationInputSchema } from '@/ai/schemas/medication-information-schemas';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Loader2, Pill, AlertTriangle } from 'lucide-react';
import placeholderImage from '@/lib/placeholder-images.json'
import { Separator } from '../ui/separator';

const formSchema = MedicationInformationInputSchema;

const medicationCategories = [
  {
    title: "Painkillers (Analgesics)",
    examples: "Paracetamol, Ibuprofen",
    usedFor: "Fever, headache, muscle pain",
    cause: "Flu, viral infection, inflammation",
    warning: "Overuse can damage liver/kidneys.",
    advice: "If symptoms persist, consult your doctor."
  },
  {
    title: "Antibiotics",
    examples: "Amoxicillin, Azithromycin",
    usedFor: "Bacterial infections",
    cause: "Bacteria (not viruses)",
    warning: "Do NOT take without prescription.",
    advice: "Wrong antibiotics can cause resistance."
  },
  {
    title: "Antacids & Gastric Medicines",
    examples: "Omeprazole, Ranitidine, Gaviscon",
    usedFor: "Acidity, GERD, stomach pain",
    cause: "Spicy food, stress, gastritis",
    warning: "Long-term use without doctor advice is harmful.",
    advice: "If stomach pain lasts >3 days, see a doctor."
  },
  {
    title: "Allergy Medicines (Antihistamines)",
    examples: "Cetirizine, Loratadine",
    usedFor: "Sneezing, rashes, allergies",
    cause: "Dust, pollen, food allergy",
    warning: "Can cause drowsiness.",
    advice: "Severe allergies need urgent medical care."
  },
  {
    title: "Diabetes Medicines",
    examples: "Metformin, Insulin",
    usedFor: "Controlling blood sugar",
    cause: "Type 1 or Type 2 diabetes",
    warning: "Never change dose yourself.",
    advice: "Monitor sugar and contact your doctor."
  },
  {
    title: "Blood Pressure Medicines",
    examples: "Amlodipine, Losartan, Lisinopril",
    usedFor: "High blood pressure",
    cause: "Stress, genetics, unhealthy diet",
    warning: "Abrupt stopping can be dangerous.",
    advice: "Regularly check BP."
  },
  {
    title: "Cold & Flu Medicines",
    examples: "Panadol Cold Flu, Decongestants",
    usedFor: "Blocked nose, fever, sore throat",
    cause: "Viral infection",
    warning: "Not recommended for heart patients without doctor advice.",
    advice: "If high fever stays >48 hours, see a doctor."
  },
  {
    title: "Skin & Acne Medicines",
    examples: "Benzoyl peroxide, Clindamycin gel",
    usedFor: "Acne, pimples",
    cause: "Hormonal imbalance, oil, diet",
    warning: "Overuse can burn skin.",
    advice: "Severe acne needs dermatologist."
  },
]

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
        <CardDescription>Enter a medication name to get detailed information, or browse common categories below.</CardDescription>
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
                      fill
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

        <Separator className="my-8" />
        
        <div className="space-y-4">
             <div className="space-y-2">
                <h3 className="text-xl font-semibold">Common Medication Categories</h3>
                <Card className="border-destructive/50 bg-destructive/10 text-destructive-foreground p-4">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 mt-1 text-destructive"/>
                        <div>
                             <h4 className="font-semibold text-destructive">Disclaimer</h4>
                            <p className="text-sm">This information is for basic awareness only. Do NOT use any medicine without consulting a doctor. AI tools can help you understand symptoms, but only a qualified doctor can diagnose and prescribe the correct treatment.</p>
                        </div>
                    </div>
                </Card>
            </div>
            <Accordion type="single" collapsible className="w-full">
                {medicationCategories.map((category, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger>{category.title}</AccordionTrigger>
                        <AccordionContent>
                            <div className="prose prose-sm max-w-none dark:prose-invert">
                                <p><strong>Examples:</strong> {category.examples}</p>
                                <p><strong>Used for:</strong> {category.usedFor}</p>
                                <p><strong>Cause:</strong> {category.cause}</p>
                                <p><strong>Warning:</strong> {category.warning}</p>
                                <p>➡ <strong>{category.advice}</strong></p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>

      </CardContent>
    </Card>
  );
}
