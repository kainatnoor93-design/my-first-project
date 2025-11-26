import { MedicationList } from "@/components/medications/medication-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PackagePlus } from "lucide-react";

export default function MedicationsPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
       <header>
        <h1 className="text-3xl font-bold text-foreground font-headline">Manage Medications</h1>
        <p className="text-muted-foreground">Add, edit, or remove your medications here.</p>
      </header>
      <Card>
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
            <PackagePlus className="text-primary"/>
             Your Medication List
            </CardTitle>
            <CardDescription>
                Click on a medication to edit or click the button to add a new one.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <MedicationList />
        </CardContent>
      </Card>
    </div>
  )
}
