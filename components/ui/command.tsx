'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

function Command({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col rounded-lg border bg-popover', className)} {...props}>{children}</div>;
}

function CommandInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn('flex h-11 w-full bg-transparent px-4 py-2 text-sm outline-none', className)} {...props} />;
}

function CommandList({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('max-h-[300px] overflow-y-auto', className)} {...props}>{children}</div>;
}

function CommandEmpty({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="py-6 text-center text-sm" {...props}>{children || 'No results found.'}</div>;
}

function CommandGroup({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('overflow-hidden p-1', className)} {...props}>{children}</div>;
}

function CommandItem({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none', className)} {...props}>{children}</div>;
}

function CommandSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('-mx-1 h-px bg-border', className)} {...props} />;
}

function CommandShortcut({ children, className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('ml-auto text-xs tracking-widest text-muted-foreground', className)} {...props}>{children}</span>;
}

export { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandSeparator, CommandShortcut };
