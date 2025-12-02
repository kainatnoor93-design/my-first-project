'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { medicalLibraryData } from "@/lib/medical-library";
import { Badge } from "../ui/badge";
import { AlertTriangle, BookOpenCheck, List, Utensils, Waves } from "lucide-react";

export function MedicalLibrary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <BookOpenCheck className="h-6 w-6 text-primary"/>
            Medical Information Library
        </CardTitle>
        <CardDescription>
          Browse common health conditions for educational information. This is not medical advice.
        </CardDescription>
      </CardHeader>
      <CardContent>
         <Card className="border-amber-500/50 bg-amber-500/10 mb-6">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400 text-base">
                    <AlertTriangle className="h-5 w-5"/>
                    Important Disclaimer
                </CardTitle>
            </CardHeader>
            <CardContent className="text-amber-800/90 dark:text-amber-300/90 prose prose-sm max-w-none">
                <p>The information provided here is for general educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
            </CardContent>
        </Card>
        <Accordion type="single" collapsible className="w-full">
          {medicalLibraryData.map((item) => (
            <AccordionItem value={item.id} key={item.id}>
              <AccordionTrigger className="text-lg">{item.title}</AccordionTrigger>
              <AccordionContent className="space-y-6">
                
                <div className="prose prose-sm dark:prose-invert max-w-none">
                    <h4 className="flex items-center gap-2"><Waves /> Symptoms & Causes</h4>
                    <p><strong>Common Symptoms:</strong> {item.symptoms.join(', ')}.</p>
                    <p><strong>Primary Causes:</strong> {item.causes.join(', ')}.</p>
                </div>

                <div className="prose prose-sm dark:prose-invert max-w-none">
                   <h4 className="flex items-center gap-2"><Utensils /> Diet Recommendations</h4>
                   <p>{item.diet.summary}</p>
                   <div className="grid grid-cols-2 gap-4">
                        <div>
                            <h5>Foods to Add</h5>
                            <ul>
                                {item.diet.foodsToAdd.map(food => <li key={food}>{food}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h5>Foods to Avoid</h5>
                             <ul>
                                {item.diet.foodsToAvoid.map(food => <li key={food}>{food}</li>)}
                            </ul>
                        </div>
                   </div>
                </div>

                 <div className="prose prose-sm dark:prose-invert max-w-none">
                    <h4 className="flex items-center gap-2"><List /> Over-the-Counter Medicines</h4>
                    <p>{item.medicines.disclaimer}</p>
                    <div className="flex flex-wrap gap-2">
                        {item.medicines.list.map(med => <Badge key={med} variant="secondary">{med}</Badge>)}
                    </div>
                </div>

                <div className="prose prose-sm dark:prose-invert max-w-none">
                    <h4 className="font-semibold text-destructive flex items-center gap-2"><AlertTriangle /> When to See a Doctor</h4>
                    <p>{item.whenToSeeDoctor}</p>
                </div>

              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
