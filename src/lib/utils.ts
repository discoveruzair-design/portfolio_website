import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { projects } from './data';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function splitTextForAnimation(text: string): string[] {
  return text.split(' ');
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
