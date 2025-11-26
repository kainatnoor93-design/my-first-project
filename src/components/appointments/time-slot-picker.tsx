'use client';

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface TimeSlotPickerProps {
  date: Date;
  bookedTimes: string[];
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
}

// Generate time slots from 9 AM to 5 PM, in 30-minute intervals
const timeSlots = Array.from({ length: 17 }, (_, i) => {
  const hour = 9 + Math.floor(i / 2);
  const minute = (i % 2) * 30;
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
});

export function TimeSlotPicker({ date, bookedTimes, selectedTime, onTimeSelect }: TimeSlotPickerProps) {
  
  const isPast = new Date(date).setHours(0,0,0,0) < new Date().setHours(0,0,0,0);

  if (isPast) {
    return <p className="text-sm text-muted-foreground text-center py-4">Cannot book appointments for past dates.</p>
  }

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-center">Available Slots for {format(date, 'MMMM d, yyyy')}</h4>
      <ToggleGroup
        type="single"
        value={selectedTime ?? undefined}
        onValueChange={(value) => {
          if (value) onTimeSelect(value);
        }}
        className="grid grid-cols-3 sm:grid-cols-4 gap-2"
      >
        {timeSlots.map(slot => {
          const isBooked = bookedTimes.includes(slot);
          const [hour, minute] = slot.split(':').map(Number);
          const slotDate = new Date(date);
          slotDate.setHours(hour, minute);
          const isSlotInPast = slotDate < new Date();

          const isDisabled = isBooked || isSlotInPast;
          
          return (
            <ToggleGroupItem
              key={slot}
              value={slot}
              disabled={isDisabled}
              aria-label={slot}
              className={cn(
                  "border",
                  isDisabled && "bg-muted text-muted-foreground cursor-not-allowed",
                  isBooked && "line-through"
              )}
            >
              {slot}
            </ToggleGroupItem>
          )
        })}
      </ToggleGroup>
    </div>
  );
}
