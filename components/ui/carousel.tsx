'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

type CarouselApi = {
  scrollPrev: () => void;
  scrollNext: () => void;
};

const CarouselContext = React.createContext<CarouselApi | null>(null);

function useCarousel() {
  return React.useContext(CarouselContext);
}

function Carousel({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('relative', className)} {...props}>{children}</div>;
}

function CarouselContent({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex', className)} {...props}>{children}</div>;
}

function CarouselItem({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('min-w-0 shrink-0 grow-0 basis-full', className)} {...props}>{children}</div>;
}

function CarouselPrevious({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={className} {...props}>Previous</button>;
}

function CarouselNext({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={className} {...props}>Next</button>;
}

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselContext, useCarousel };
