'use client';

import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { findRecipeAction } from '@/app/actions';
import { RecipeFinderInputSchema, type RecipeFinderOutput } from '@/ai/schemas/recipe-finder-schemas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Loader2, PlusCircle, Trash2, ChefHat, Clock, Users, Flame } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = RecipeFinderInputSchema.extend({
  ingredients: z.array(
    z.object({
      name: z.string().min(2, 'Ingredient name is required.'),
    })
  ).min(1, 'At least one ingredient is required.'),
});

export function RecipeFinderTool() {
  const [result, setResult] = useState<RecipeFinderOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: [{ name: '' }],
      mealType: 'main_course',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "ingredients",
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const recipeInput = { 
        ingredients: values.ingredients.map(i => i.name),
        mealType: values.mealType
    };
    const response = await findRecipeAction(recipeInput);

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
        <CardTitle>AI Recipe Finder</CardTitle>
        <CardDescription>
          Tell the AI what ingredients you have, and it will create a recipe for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!result ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <div>
                 <FormLabel>Ingredients</FormLabel>
                 <div className="space-y-2 mt-2">
                    {fields.map((field, index) => (
                        <FormField
                        key={field.id}
                        control={form.control}
                        name={`ingredients.${index}.name`}
                        render={({ field }) => (
                            <FormItem>
                            <div className="flex gap-2">
                                <FormControl>
                                <Input placeholder={`e.g., Chicken breast, tomatoes...`} {...field} />
                                </FormControl>
                                {fields.length > 1 && (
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
                 <Button type="button" variant="outline" size="sm" onClick={() => append({ name: "" })} className="mt-2">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Ingredient
                </Button>
              </div>

               <FormField
                control={form.control}
                name="mealType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Meal Type</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="What kind of meal?" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="main_course">Main Course</SelectItem>
                        <SelectItem value="breakfast">Breakfast</SelectItem>
                        <SelectItem value="snack">Snack</SelectItem>
                        <SelectItem value="dessert">Dessert</SelectItem>
                        <SelectItem value="smoothie">Smoothie</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button type="submit" disabled={isLoading} className="w-full" size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Finding a recipe...
                  </>
                ) : (
                    <>
                    <ChefHat className="mr-2 h-4 w-4" />
                    Find Recipe
                  </>
                )}
              </Button>
            </form>
          </Form>
        ) : (
            <div className="space-y-6">
                <Card className="bg-secondary/30">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 text-2xl font-headline">
                            <ChefHat className="h-8 w-8 text-primary"/>
                            {result.title}
                        </CardTitle>
                        <CardDescription>{result.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5"><Clock className="h-4 w-4"/> Prep: <strong>{result.prepTime}</strong></div>
                            <div className="flex items-center gap-1.5"><Flame className="h-4 w-4"/> Cook: <strong>{result.cookTime}</strong></div>
                            <div className="flex items-center gap-1.5"><Users className="h-4 w-4"/> Servings: <strong>{result.servings}</strong></div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                        <h3 className="text-lg font-semibold mb-2">Ingredients</h3>
                        <ul className="space-y-1.5 text-sm list-disc pl-5">
                            {result.ingredients.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div className="md:col-span-2">
                        <h3 className="text-lg font-semibold mb-2">Instructions</h3>
                        <ol className="space-y-3 list-decimal pl-5">
                            {result.instructions.map((step, i) => (
                                <li key={i} className="prose prose-sm dark:prose-invert max-w-none">
                                   <p>{step}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>

                {result.notes && (
                    <>
                        <Separator />
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Chef's Notes</h3>
                            <p className="text-sm text-muted-foreground italic">"{result.notes}"</p>
                        </div>
                    </>
                )}

                <Button onClick={() => setResult(null)} variant="outline">
                    Find Another Recipe
                </Button>
            </div>
        )}

        {error && <p className="mt-4 text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
