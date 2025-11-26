'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateDietPlanAction } from '@/app/actions';
import { DietPlanInputSchema, type DietPlanOutput } from '@/ai/schemas/diet-plan-schemas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Loader2, UtensilsCrossed } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

const healthGoals = [
  { id: 'weight_loss', label: 'Weight Loss' },
  { id: 'weight_gain', label: 'Weight Gain' },
  { id: 'muscle_gain', label: 'Muscle Gain' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'athlete_endurance', label: 'Athlete: Endurance' },
  { id: 'athlete_performance', label: 'Athlete: Performance' },
  { id: 'immunity_boost', label: 'Immunity Boosting' },
  { id: 'skin_glow', label: 'Improve Skin (Glow)' },
  { id: 'hair_growth', label: 'Improve Hair Growth' },
] as const;

const medicalConditions = [
  { id: 'pcos', label: 'PCOS' },
  { id: 'diabetes', label: 'Diabetes' },
  { id: 'hypertension', label: 'Hypertension' },
  { id: 'obesity', label: 'Obesity' },
  { id: 'thyroid', label: 'Thyroid/Hormonal Imbalance' },
  { id: 'skin_acne', label: 'Skin Health (Acne)' },
  { id: 'liver_detox', label: 'Liver Detox' },
  { id: 'gut_health_ibs', label: 'IBS/Gut Health (Low-FODMAP)' },
  { id: 'anti_inflammatory', label: 'Anti-Inflammatory' },
] as const;


export function DietPlannerTool() {
  const [result, setResult] = useState<DietPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof DietPlanInputSchema>>({
    resolver: zodResolver(DietPlanInputSchema),
    defaultValues: {
      age: 25,
      weight: 70,
      height: 175,
      gender: 'male',
      activityLevel: 'moderately_active',
      healthGoals: ['maintenance'],
      medicalConditions: [],
      dietaryPreference: 'none',
      specialConsideration: 'none',
      allergies: '',
    },
  });

  async function onSubmit(values: z.infer<typeof DietPlanInputSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await generateDietPlanAction(values);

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
        <CardTitle>AI Diet Planner</CardTitle>
        <CardDescription>
          Get a personalized 7-day meal plan from our AI nutritionist based on your profile and goals.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!result && (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div>
                 <h3 className="text-lg font-medium mb-4">Your Profile</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 25" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Weight (kg)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 70" {...field} />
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
                        <FormLabel>Height (cm)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 175" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                        control={form.control}
                        name="gender"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Gender</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
              </div>
              
              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Lifestyle & Preferences</h3>
                 <FormField
                    control={form.control}
                    name="activityLevel"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Activity Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select your activity level" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                                <SelectItem value="lightly_active">Lightly Active (light exercise/sports 1-3 days/week)</SelectItem>
                                <SelectItem value="moderately_active">Moderately Active (moderate exercise/sports 3-5 days/week)</SelectItem>
                                <SelectItem value="very_active">Very Active (hard exercise/sports 6-7 days a week)</SelectItem>
                                <SelectItem value="extra_active">Extra Active (very hard exercise/physical job)</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <FormField
                      control={form.control}
                      name="dietaryPreference"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Dietary Preferences</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                              <SelectTrigger>
                                  <SelectValue placeholder="Select a diet type" />
                              </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                  <SelectItem value="none">None</SelectItem>
                                  <SelectItem value="keto">Keto</SelectItem>
                                  <SelectItem value="vegan">Vegan</SelectItem>
                                  <SelectItem value="vegetarian">Vegetarian</SelectItem>
                              </SelectContent>
                          </Select>
                          <FormMessage />
                          </FormItem>
                      )}
                  />
                  <FormField
                      control={form.control}
                      name="specialConsideration"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Special Considerations</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                              <SelectTrigger>
                                  <SelectValue placeholder="Select any special needs" />
                              </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                  <SelectItem value="none">None</SelectItem>
                                  <SelectItem value="pregnancy">Pregnancy</SelectItem>
                                  <SelectItem value="breastfeeding">Breastfeeding</SelectItem>
                                  <SelectItem value="child">Child Nutrition</SelectItem>
                                  <SelectItem value="senior">Senior Nutrition</SelectItem>
                              </SelectContent>
                          </Select>
                          <FormMessage />
                          </FormItem>
                      )}
                  />
                </div>
              </div>

                <Separator />
                
                <FormField
                    control={form.control}
                    name="healthGoals"
                    render={() => (
                        <FormItem>
                        <div className="mb-4">
                            <FormLabel className="text-lg font-medium">Health & Wellness Goals</FormLabel>
                            <FormDescription>Select all that apply. The AI will tailor your plan to these goals.</FormDescription>
                        </div>
                        <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
                        {healthGoals.map((item) => (
                            <FormField
                            key={item.id}
                            control={form.control}
                            name="healthGoals"
                            render={({ field }) => {
                                return (
                                <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                    <FormControl>
                                    <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...(field.value || []), item.id])
                                            : field.onChange(
                                                (field.value || [])?.filter(
                                                (value) => value !== item.id
                                                )
                                            )
                                        }}
                                    />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                    {item.label}
                                    </FormLabel>
                                </FormItem>
                                )
                            }}
                            />
                        ))}
                        </div>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <Separator />
                
                <FormField
                    control={form.control}
                    name="medicalConditions"
                    render={() => (
                        <FormItem>
                        <div className="mb-4">
                            <FormLabel className="text-lg font-medium">Medical & Health Conditions</FormLabel>
                            <FormDescription>Select any existing conditions to help the AI create a safe and effective plan.</FormDescription>
                        </div>
                         <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
                        {medicalConditions.map((item) => (
                            <FormField
                            key={item.id}
                            control={form.control}
                            name="medicalConditions"
                            render={({ field }) => {
                                return (
                                <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                    <FormControl>
                                    <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...(field.value || []), item.id])
                                            : field.onChange(
                                                (field.value || [])?.filter(
                                                (value) => value !== item.id
                                                )
                                            )
                                        }}
                                    />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                    {item.label}
                                    </FormLabel>
                                </FormItem>
                                )
                            }}
                            />
                        ))}
                         </div>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                
                <Separator />

                <FormField
                  control={form.control}
                  name="allergies"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-medium">Allergies</FormLabel>
                      <FormDescription>List any food allergies, separated by commas (e.g., peanuts, shellfish).</FormDescription>
                      <FormControl>
                        <Input placeholder="e.g., peanuts, shellfish" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Your Personal Plan...
                  </>
                ) : (
                  <>
                    <UtensilsCrossed className="mr-2 h-4 w-4" />
                    Generate Diet Plan
                  </>
                )}
              </Button>
            </form>
          </Form>
        )}

        {error && <p className="mt-4 text-destructive">{error}</p>}

        {result && (
          <div className="mt-6 space-y-6">
            <Card className="bg-accent/20 border-accent">
                <CardHeader>
                    <CardTitle>Plan Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-accent-foreground">{result.summary}</p>
                </CardContent>
            </Card>

            <Accordion type="single" collapsible defaultValue="Day 1" className="w-full">
              {result.plan.map((dailyPlan, index) => (
                <AccordionItem value={`Day ${index + 1}`} key={index}>
                  <AccordionTrigger className='text-lg font-bold font-headline'>
                    {dailyPlan.day}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                        <div className="text-right space-x-2">
                             <Badge variant="secondary">Calories: {dailyPlan.dailyTotals.calories} kcal</Badge>
                             <Badge variant="secondary">Protein: {dailyPlan.dailyTotals.protein}g</Badge>
                             <Badge variant="secondary">Carbs: {dailyPlan.dailyTotals.carbs}g</Badge>
                             <Badge variant="secondary">Fat: {dailyPlan.dailyTotals.fat}g</Badge>
                        </div>
                      <MealCard title="Breakfast" meal={dailyPlan.meals.breakfast} />
                      <MealCard title="Lunch" meal={dailyPlan.meals.lunch} />
                      <MealCard title="Dinner" meal={dailyPlan.meals.dinner} />
                      {dailyPlan.meals.snacks.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2">Snacks</h4>
                          <div className="grid gap-2">
                            {dailyPlan.meals.snacks.map((snack, i) => (
                              <MealCard title={`Snack ${i + 1}`} meal={snack} key={i} />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <Button onClick={() => setResult(null)} variant="outline">
              Start Over
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MealCard({ meal, title }: { meal: DietPlanOutput['plan'][0]['meals']['breakfast'], title: string }) {
    return (
        <Card className="bg-background/50">
            <CardHeader>
                <CardTitle className="text-base">{title}: {meal.name}</CardTitle>
                <CardDescription>{meal.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex gap-2 flex-wrap">
                    <Badge>Calories: {meal.calories} kcal</Badge>
                    <Badge>Protein: {meal.protein}g</Badge>
                    <Badge>Carbs: {meal.carbs}g</Badge>
                    <Badge>Fat: {meal.fat}g</Badge>
                </div>
            </CardContent>
        </Card>
    )
}
