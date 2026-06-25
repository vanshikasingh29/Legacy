'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

function InputOTP({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center gap-2', className)} {...props} />;
}

function InputOTPGroup({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center', className)} {...props}>{children}</div>;
}

function InputOTPSlot({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input type="text" maxLength={1} className={cn('h-10 w-10 border rounded text-center', className)} {...props} />;
}

function InputOTPSeparator({ ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props}>-</div>;
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
