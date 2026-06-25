'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

function Calendar({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('p-3', className)} {...props}>
      <div className="text-center text-sm text-muted-foreground">
        Calendar component placeholder
      </div>
    </div>
  );
}
Calendar.displayName = 'Calendar';

export { Calendar };
