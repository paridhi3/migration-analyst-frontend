import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getComplexityColor = (complexity: string) => {
  switch (complexity) {
    case 'Low':
      return 'text-green-500';
    case 'Medium':
      return 'text-yellow-500';
    case 'High':
      return 'text-orange-500';
    case 'Very High':
      return 'text-red-500';
    default:
      return 'text-muted-foreground'; // Default color if not found
  }
};

export type SelectOption = {
  value: string;
  label: string;
};
