'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useHealth } from '@/hooks/use-health-store';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useState } from 'react';
import { TrendingUp, Weight } from 'lucide-react';

export function WeightGoalCard() {
  const { currentWeight, targetWeight, setCurrentWeight, setTargetWeight, isInitialized } = useHealth();
  const [newCurrent, setNewCurrent] = useState(currentWeight.toString());
  const [newTarget, setNewTarget] = useState(targetWeight.toString());

  const progress =
    targetWeight > 0 && currentWeight > 0
      ? Math.min(
          100,
          currentWeight > targetWeight
            ? ((currentWeight - targetWeight) / (currentWeight - targetWeight + (targetWeight - 0))) * 0 // Placeholder logic for now
            : (currentWeight / targetWeight) * 100
        )
      : 0;

  const weightToLose = currentWeight > targetWeight ? currentWeight - targetWeight : 0;
  
  if (!isInitialized) {
      return null
  }

  const handleSave = () => {
    const current = parseFloat(newCurrent);
    const target = parseFloat(newTarget);
    if (!isNaN(current)) setCurrentWeight(current);
    if (!isNaN(target)) setTargetWeight(target);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <TrendingUp className="text-primary"/>
            Weight Goal
        </CardTitle>
        <CardDescription>Track your progress towards your target weight.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-baseline">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Current</p>
              <p className="text-2xl font-bold">{currentWeight} kg</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Target</p>
              <p className="text-2xl font-bold">{targetWeight} kg</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">To Lose</p>
              <p className="text-2xl font-bold">{weightToLose.toFixed(1)} kg</p>
            </div>
          </div>
          <Progress value={progress} />
          <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="w-full">Set Weights</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Update Your Weight</DialogTitle>
                </DialogHeader>
                <div className='space-y-4 py-4'>
                    <div className='grid grid-cols-4 items-center gap-4'>
                        <Label htmlFor="current" className="text-right">Current (kg)</Label>
                        <Input id="current" value={newCurrent} onChange={(e) => setNewCurrent(e.target.value)} className="col-span-3" type="number"/>
                    </div>
                     <div className='grid grid-cols-4 items-center gap-4'>
                        <Label htmlFor="target" className="text-right">Target (kg)</Label>
                        <Input id="target" value={newTarget} onChange={(e) => setNewTarget(e.target.value)} className="col-span-3" type="number"/>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button onClick={handleSave}>Save Changes</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}
