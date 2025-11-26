'use client';

import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkInteractionsAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { OverTheCounterInteractionCheckOutputSchema, OverTheCounterInteractionCheckInputSchema, type OverTheCounterInteractionCheckOutput } from '@/ai/schemas/otc-interaction-check-schemas';
import { Loader2, PlusCircle, Trash2, FlaskConical } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = OverTheCounterInteractionCheckInputSchema.extend({
  medications: z.array(
    z.object({
      name: z.string().min(2, 'Name is required.'),
    })
  ).min(2, 'At least two medications are required to check for interactions.'),
});

export function InteractionCheckerTool() {
  const [result, setResult] = useState<OverTheCounterInteractionCheckOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medications: [{ name: '' }, { name: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "medications",
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const medicationNames = { medications: values.medications.map(m => m.name) };
    const response = await checkInteractionsAction(medicationNames);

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
        <CardTitle>Interaction Checker</CardTitle>
        <CardDescription>Enter multiple medications (including over-the-counter) to check for potential interactions.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              {fields.map((field, index) => (
                <FormField
                  key={field.id}
                  control={form.control}
                  name={`medications.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={index !== 0 ? "sr-only" : ""}>Medication {index + 1}</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder={`e.g., Tylenol`} {...field} />
                        </FormControl>
                        {fields.length > 2 && (
                          <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Button type="button" variant="outline" size="sm" onClick={() => append({ name: "" })}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Medication
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Check Interactions
              </Button>
            </div>
          </form>
        </Form>

        {error && <p className="mt-4 text-destructive">{error}</p>}

        {result && (
          <div className="mt-6 space-y-4">
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FlaskConical className="h-5 w-5 text-primary"/>
                    Interaction Report
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-60 w-full rounded-md border p-4 bg-background">
                  <div className="prose prose-sm max-w-none dark:prose-invert">
                    {result.interactionReport
                      .split('\n')
                      .map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
