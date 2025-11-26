'use client';
import { useState } from 'react';
import { useMedicationStore } from '@/hooks/use-medication-store';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AddMedicationForm } from './add-medication-form';
import type { Medication } from '@/lib/types';
import { Pill, PlusCircle, Trash2, Edit, Calendar, AlertTriangle } from 'lucide-react';

export function MedicationList() {
  const { medications, deleteMedication, isInitialized } = useMedicationStore();
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedMed, setSelectedMed] = useState<Medication | null>(null);

  const handleEdit = (med: Medication) => {
    setSelectedMed(med);
    setEditDialogOpen(true);
  };
  
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this medication? This will also remove its history.')) {
      deleteMedication(id);
    }
  }

  if (!isInitialized) {
    return <p>Loading medications...</p>;
  }

  return (
    <div className="space-y-4">
      <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogTrigger asChild>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Add New Medication
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Medication</DialogTitle>
          </DialogHeader>
          <AddMedicationForm setDialogOpen={setAddDialogOpen} />
        </DialogContent>
      </Dialog>
      
      {selectedMed && (
        <Dialog open={isEditDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit Medication</DialogTitle>
            </DialogHeader>
            <AddMedicationForm
              setDialogOpen={setEditDialogOpen}
              medicationToEdit={selectedMed}
            />
          </DialogContent>
        </Dialog>
      )}

      {medications.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {medications.map((med) => (
            <li key={med.id} className="border p-4 rounded-lg shadow-sm bg-card hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Pill className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{med.name}</h3>
                    <p className="text-sm text-muted-foreground">{med.dosage}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(med)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(med.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {med.schedule.frequency === 'daily' ? 'Daily' : 'Specific days'}, {med.schedule.times.join(', ')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Pill className="h-4 w-4 text-muted-foreground" />
                  <span>{med.inventory} doses left</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                  <span>Refill alert at {med.refillThreshold} doses</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">No medications added yet.</p>
          <p className="text-sm text-muted-foreground">Click "Add New Medication" to get started.</p>
        </div>
      )}
    </div>
  );
}
