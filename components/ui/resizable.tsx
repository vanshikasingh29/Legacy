'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

function ResizablePanelGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex h-full w-full', className)} {...props} />;
}

function ResizablePanel({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props}>{children}</div>;
}

function ResizableHandle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('w-px bg-border', className)} {...props} />;
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
