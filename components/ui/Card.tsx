import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps {
  className?: string;
  children?: React.ReactNode;
}

export const Card = ({ className, children }: CardProps) => (
  <div className={cn("rounded-xl border border-slate-200 bg-white text-slate-950 shadow-sm", className)}>
    {children}
  </div>
);

export const CardHeader = ({ className, children }: CardProps) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)}>
    {children}
  </div>
);

export const CardTitle = ({ className, children }: CardProps) => (
  <h3 className={cn("font-semibold leading-none tracking-tight", className)}>
    {children}
  </h3>
);

export const CardContent = ({ className, children }: CardProps) => (
  <div className={cn("p-6 pt-0", className)}>
    {children}
  </div>
);