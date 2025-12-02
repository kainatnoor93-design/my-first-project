'use client';
import { useDietPlanStore } from '@/hooks/use-diet-plan-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { MessageSquareText, ShoppingBasket, ShoppingCart, Truck } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Separator } from '../ui/separator';

export function GroceryListCard() {
  const { dietPlan, clearDietPlan } = useDietPlanStore();
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const groceryList = useMemo(() => {
    if (!dietPlan) return [];
    
    const ingredients = new Set<string>();
    dietPlan.plan.forEach(dailyPlan => {
      const meals = [dailyPlan.meals.breakfast, dailyPlan.meals.lunch, dailyPlan.meals.dinner, ...dailyPlan.meals.snacks];
      meals.forEach(meal => {
        // A simple heuristic to extract ingredients from the meal description.
        // This could be improved by having the AI return a structured ingredient list.
        const potentialIngredients = meal.description.split(/, | and /);
        potentialIngredients.forEach(ing => {
          const cleanedIngredient = ing.replace(/with |a side of |some |fresh |cooked |diced |chopped /gi, '').trim().toLowerCase();
          if (cleanedIngredient) {
            ingredients.add(cleanedIngredient.charAt(0).toUpperCase() + cleanedIngredient.slice(1));
          }
        });
      });
    });
    return Array.from(ingredients).sort();
  }, [dietPlan]);

  const handleToggleItem = (item: string) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(item)) {
        newSet.delete(item);
      } else {
        newSet.add(item);
      }
      return newSet;
    });
  };
  
  const handleSendWhatsApp = () => {
    const whatsAppNumber = "923353264979"; // Replace with a target number
    const listTitle = "My Grocery List from WellPath:";
    const uncheckedItems = groceryList.filter(item => !checkedItems.has(item));
    const message = `${listTitle}\n\n${uncheckedItems.join('\n')}`;
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;
    window.open(url, '_blank');
  };

  if (!dietPlan) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBasket className="text-primary"/>
            Smart Grocery List
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground">
          <p className="mb-4">Generate a diet plan to see your grocery list here.</p>
          <Button asChild variant="outline">
            <Link href="/tools">Go to Diet Planner</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
           <ShoppingBasket className="text-primary"/>
           Smart Grocery List
        </CardTitle>
        <CardDescription>Generated from your 7-day meal plan.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        {groceryList.length > 0 ? (
          <ScrollArea className="flex-grow pr-4 -mr-4">
            <div className="space-y-3">
              {groceryList.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Checkbox 
                    id={`item-${index}`} 
                    checked={checkedItems.has(item)}
                    onCheckedChange={() => handleToggleItem(item)}
                  />
                  <label
                    htmlFor={`item-${index}`}
                    className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${checkedItems.has(item) ? 'line-through text-muted-foreground' : ''}`}
                  >
                    {item}
                  </label>
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="text-center text-muted-foreground flex-grow flex items-center justify-center">
            Could not automatically generate a list.
          </div>
        )}
        
        <Separator className="my-4" />
        
        <div className="space-y-2">
            <Button onClick={handleSendWhatsApp} className="w-full">
                <MessageSquareText className="mr-2"/>
                Export to WhatsApp
            </Button>
            <Button variant="secondary" className="w-full" disabled>
                <Truck className="mr-2"/>
                Order Groceries (Coming Soon)
            </Button>
            <Button variant="link" size="sm" className="w-full text-destructive" onClick={clearDietPlan}>
                Clear Plan & List
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
