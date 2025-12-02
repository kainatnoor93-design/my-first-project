import { cn } from '@/lib/utils';
import { HeartPulse } from 'lucide-react';
import React from 'react';

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <div className="flex items-center gap-2" >
     <HeartPulse
        className={cn("text-primary h-6 w-6", props.className)}
        {...props}
        />
    <span className="font-bold text-lg font-headline">WellPath</span>
  </div>
);
