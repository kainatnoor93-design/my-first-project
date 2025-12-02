import { MedicationInfoTool } from "@/components/tools/medication-info-tool";
import { InteractionCheckerTool } from "@/components/tools/interaction-checker-tool";
import { BmiCalculatorTool } from "@/components/tools/bmi-calculator-tool";
import { DietPlannerTool } from "@/components/tools/diet-planner-tool";
import { SymptomCheckerTool } from "@/components/tools/symptom-checker-tool";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bot } from "lucide-react";
import { RecipeFinderTool } from "@/components/tools/recipe-finder-tool";
import { MedicalLibrary } from "@/components/tools/medical-library";

export default function ToolsPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
       <header>
        <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary"/>
            AI Health Tools
        </h1>
        <p className="text-muted-foreground">Powered by generative AI to provide helpful insights.</p>
      </header>

      <Tabs defaultValue="info" className="w-full">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="info">Medication Information</TabsTrigger>
          <TabsTrigger value="interactions">Interaction Checker</TabsTrigger>
          <TabsTrigger value="symptom-checker">Symptom Checker</TabsTrigger>
          <TabsTrigger value="medical-library">Medical Library</TabsTrigger>
          <TabsTrigger value="bmi">BMI Calculator</TabsTrigger>
          <TabsTrigger value="diet">Diet Planner</TabsTrigger>
          <TabsTrigger value="recipe-finder">Recipe Finder</TabsTrigger>
        </TabsList>
        <TabsContent value="info">
          <MedicationInfoTool />
        </TabsContent>
        <TabsContent value="interactions">
            <InteractionCheckerTool />
        </TabsContent>
         <TabsContent value="symptom-checker">
            <SymptomCheckerTool />
        </TabsContent>
         <TabsContent value="medical-library">
            <MedicalLibrary />
        </TabsContent>
        <TabsContent value="bmi">
            <BmiCalculatorTool />
        </TabsContent>
        <TabsContent value="diet">
            <DietPlannerTool />
        </TabsContent>
        <TabsContent value="recipe-finder">
            <RecipeFinderTool />
        </TabsContent>
      </Tabs>
    </div>
  );
}
