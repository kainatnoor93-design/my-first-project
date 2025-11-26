
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateDietPlanAction } from '@/app/actions';
import { DietPlanInputSchema, type DietPlanOutput } from '@/ai/schemas/diet-plan-schemas';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Stethoscope, Loader2, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const healthGoals = [
    { id: 'weight_loss', label: 'Weight Loss' },
    { id: 'muscle_gain', label: 'Muscle Gain' },
    { id: 'maintenance', label: 'Weight Maintenance' },
    { id: 'improve_health', label: 'Improve Overall Health' },
] as const;

const medicalConditions = [
    { id: 'pcos', label: 'PCOS' },
    { id: 'diabetes', label: 'Diabetes' },
    { id: 'hypertension', label: 'Hypertension' },
    { id: 'obesity', label: 'Obesity' },
] as const;


export default function DietPlannerPage() {
    const [plan, setPlan] = useState<DietPlanOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    const form = useForm<z.infer<typeof DietPlanInputSchema>>({
        resolver: zodResolver(DietPlanInputSchema),
        defaultValues: {
            age: undefined,
            gender: 'female',
            weight: undefined,
            height: undefined,
            unit: 'metric',
            activityLevel: 'lightly_active',
            healthGoals: [],
            allergies: [],
            medicalConditions: [],
            dietaryPreference: 'anything',
        },
    });

    const unit = form.watch('unit');

    async function onSubmit(values: z.infer<typeof DietPlanInputSchema>) {
        setIsLoading(true);
        setError(null);
        setPlan(null);

        const response = await generateDietPlanAction(values);

        if (response.success && response.data) {
            setPlan(response.data);
        } else {
            setError(response.error || 'An unknown error occurred.');
        }
        setIsLoading(false);
    }
    
    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header>
                <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
                    <Stethoscope className="h-8 w-8 text-primary" />
                    AI Diet Planner
                </h1>
                <p className="text-muted-foreground">Generate a personalized meal plan based on your needs.</p>
            </header>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                     <Card>
                        <CardHeader>
                            <CardTitle>Your Details</CardTitle>
                            <CardDescription>Provide your information to generate a plan.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                     <FormField
                                        control={form.control}
                                        name="unit"
                                        render={({ field }) => (
                                          <FormItem>
                                            <FormLabel>Unit System</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                              <FormControl>
                                                <SelectTrigger>
                                                  <SelectValue placeholder="Select a unit system" />
                                                </SelectTrigger>
                                              </FormControl>
                                              <SelectContent>
                                                <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                                                <SelectItem value="imperial">Imperial (lbs, ft)</SelectItem>
                                              </SelectContent>
                                            </Select>
                                            <FormMessage />
                                          </FormItem>
                                        )}
                                      />
                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField control={form.control} name="age" render={({ field }) => ( <FormItem> <FormLabel>Age</FormLabel> <FormControl> <Input type="number" placeholder="e.g., 30" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10))} /> </FormControl> <FormMessage /> </FormItem>)} />
                                        <FormField control={form.control} name="gender" render={({ field }) => ( <FormItem> <FormLabel>Gender</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger> <SelectValue /> </SelectTrigger> </FormControl> <SelectContent> <SelectItem value="male">Male</SelectItem> <SelectItem value="female">Female</SelectItem> <SelectItem value="other">Other</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField control={form.control} name="weight" render={({ field }) => ( <FormItem> <FormLabel>Weight ({unit === 'metric' ? 'kg' : 'lbs'})</FormLabel> <FormControl> <Input type="number" placeholder={unit === 'metric' ? 'e.g., 70' : 'e.g., 154'} {...field} onChange={e => field.onChange(parseInt(e.target.value, 10))} /> </FormControl> <FormMessage /> </FormItem>)} />
                                        <FormField control={form.control} name="height" render={({ field }) => ( <FormItem> <FormLabel>Height ({unit === 'metric' ? 'cm' : 'ft'})</FormLabel> <FormControl> <Input type="number" placeholder={unit === 'metric' ? 'e.g., 175' : 'e.g., 5.9'} {...field} onChange={e => field.onChange(parseInt(e.target.value, 10))} /> </FormControl> <FormMessage /> </FormItem>)} />
                                    </div>
                                     <FormField control={form.control} name="activityLevel" render={({ field }) => ( <FormItem> <FormLabel>Activity Level</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger><SelectValue /></SelectTrigger> </FormControl> <SelectContent> <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem> <SelectItem value="lightly_active">Lightly active (light exercise/sports 1-3 days/week)</SelectItem> <SelectItem value="moderately_active">Moderately active (moderate exercise/sports 3-5 days/week)</SelectItem> <SelectItem value="very_active">Very active (hard exercise/sports 6-7 days a week)</SelectItem> <SelectItem value="extra_active">Extra active (very hard exercise & physical job)</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )} />
                                     <FormField control={form.control} name="dietaryPreference" render={({ field }) => ( <FormItem> <FormLabel>Dietary Preference</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger><SelectValue /></SelectTrigger> </FormControl> <SelectContent> <SelectItem value="anything">Anything</SelectItem> <SelectItem value="vegetarian">Vegetarian</SelectItem> <SelectItem value="vegan">Vegan</SelectItem> <SelectItem value="pescatarian">Pescatarian</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )} />
                                     
                                     <FormField
                                        control={form.control}
                                        name="healthGoals"
                                        render={() => (
                                            <FormItem>
                                                <div className="mb-4">
                                                    <FormLabel>Health Goals</FormLabel>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2">
                                                {healthGoals.map((item) => (
                                                    <FormField
                                                        key={item.id}
                                                        control={form.control}
                                                        name="healthGoals"
                                                        render={({ field }) => (
                                                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                                                            <FormControl>
                                                                <Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => { return checked ? field.onChange([...field.value, item.id]) : field.onChange( field.value?.filter( (value) => value !== item.id ) ) }} />
                                                            </FormControl>
                                                            <FormLabel className="font-normal text-sm">{item.label}</FormLabel>
                                                        </FormItem>
                                                        )}
                                                    />
                                                ))}
                                                </div>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="medicalConditions"
                                        render={() => (
                                            <FormItem>
                                                <div className="mb-4">
                                                    <FormLabel>Medical Conditions (optional)</FormLabel>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {medicalConditions.map((item) => (
                                                        <FormField
                                                            key={item.id}
                                                            control={form.control}
                                                            name="medicalConditions"
                                                            render={({ field }) => (
                                                            <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                                                                <FormControl>
                                                                    <Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => { return checked ? field.onChange([...field.value, item.id]) : field.onChange( field.value?.filter( (value) => value !== item.id ) ) }} />
                                                                </FormControl>
                                                                <FormLabel className="font-normal text-sm">{item.label}</FormLabel>
                                                            </FormItem>
                                                            )}
                                                        />
                                                    ))}
                                                </div>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField control={form.control} name="allergies" render={({ field }) => ( <FormItem> <FormLabel>Allergies (optional, comma-separated)</FormLabel> <FormControl> <Input placeholder="e.g., peanuts, shellfish" {...field} onChange={e => field.onChange(e.target.value.split(',').map(s => s.trim()))} /> </FormControl> <FormMessage /> </FormItem> )} />


                                    <Button type="submit" disabled={isLoading} className="w-full">
                                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Generate Diet Plan
                                    </Button>
                                </form>
                             </Form>
                        </CardContent>
                     </Card>
                </div>

                <div className="lg:col-span-2">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center h-full gap-4 p-8 rounded-lg border-2 border-dashed">
                             <Loader2 className="h-16 w-16 animate-spin text-primary"/>
                             <h3 className="text-xl font-semibold">Generating your plan...</h3>
                             <p className="text-muted-foreground">The AI is creating a personalized diet just for you. This might take a moment.</p>
                        </div>
                    )}
                     {error && <p className="mt-4 text-destructive">{error}</p>}

                     {plan && (
                         <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Your Personalized Diet Plan</CardTitle>
                                    <CardDescription>Here is your AI-generated 7-day meal plan.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                                        <div className="p-4 bg-secondary rounded-lg">
                                            <p className="text-sm text-muted-foreground">Daily Calorie Goal</p>
                                            <p className="text-2xl font-bold">{plan.dailyCalorieGoal.toLocaleString()}</p>
                                        </div>
                                        <div className="p-4 bg-secondary/70 rounded-lg">
                                            <p className="text-sm text-muted-foreground">Protein</p>
                                            <p className="text-2xl font-bold">{plan.macronutrientDistribution.protein}g</p>
                                        </div>
                                        <div className="p-4 bg-secondary/70 rounded-lg">
                                            <p className="text-sm text-muted-foreground">Carbs</p>
                                            <p className="text-2xl font-bold">{plan.macronutrientDistribution.carbs}g</p>
                                        </div>
                                        <div className="p-4 bg-secondary/70 rounded-lg">
                                            <p className="text-sm text-muted-foreground">Fats</p>
                                            <p className="text-2xl font-bold">{plan.macronutrientDistribution.fats}g</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg text-blue-800 dark:text-blue-200">
                                        <div className="flex items-start gap-3">
                                            <Info className="h-5 w-5 mt-0.5 shrink-0" />
                                            <div>
                                                <h4 className="font-semibold">Disclaimer & Notes</h4>
                                                <p className="text-sm">{plan.notes}</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                             
                             <Accordion type="single" collapsible defaultValue="day-0">
                                {plan.mealPlan.map((day, index) => (
                                    <AccordionItem value={`day-${index}`} key={day.dayOfWeek}>
                                        <AccordionTrigger className="text-lg font-semibold capitalize">
                                            <div className="flex items-center justify-between w-full pr-4">
                                                <span>{day.dayOfWeek}</span>
                                                <Badge>{day.dailyTotals.calories.toLocaleString()} kcal</Badge>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="p-2">
                                            <div className="grid gap-4 md:grid-cols-3">
                                                <MealCard meal={day.breakfast} title="Breakfast" />
                                                <MealCard meal={day.lunch} title="Lunch" />
                                                <MealCard meal={day.dinner} title="Dinner" />
                                                {day.snacks.length > 0 && day.snacks.map((snack, i) => <MealCard meal={snack} title={`Snack ${i+1}`} key={i} />)}
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                             </Accordion>
                         </div>
                     )}

                     {!plan && !isLoading && (
                         <div className="flex flex-col items-center justify-center h-full gap-4 p-8 rounded-lg border-2 border-dashed">
                             <Stethoscope className="h-16 w-16 text-muted-foreground"/>
                             <h3 className="text-xl font-semibold">Your Diet Plan Awaits</h3>
                             <p className="text-muted-foreground text-center">Fill out the form to generate your personalized plan.</p>
                        </div>
                     )}
                </div>
            </div>
        </div>
    )
}

function MealCard({ meal, title }: { meal: { name: string, calories: number, description: string }, title: string }) {
    return (
        <Card>
            <CardHeader className="p-4">
                <CardTitle className="text-base flex justify-between items-center">
                    {title}
                    <Badge variant="secondary">{meal.calories} kcal</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <h4 className="font-semibold">{meal.name}</h4>
                <p className="text-sm text-muted-foreground">{meal.description}</p>
            </CardContent>
        </Card>
    );
}

    

    