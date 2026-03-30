import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Validate CNIC format (13-15 digits with optional dashes)
export function isValidCNIC(cnic: string): boolean {
  const cnicRegex = /^\d{5}-?\d{7}-?\d{1}$/;
  return cnicRegex.test(cnic);
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Mask CNIC for public display
export function maskCNIC(cnic: string): string {
  const cleaned = cnic.replace(/-/g, '');
  if (cleaned.length === 13) {
    return `XXXXX-XXXX${cleaned.slice(9, 12)}-${cleaned.slice(12)}`;
  }
  return 'XXXXX-XXXXXXXX-X';
}

// Generate unique certificate ID
export function generateCertificateId(): string {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).substring(2, 11).toUpperCase();
  return `CERT-${year}-${random}`;
}

// Format date for display
export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
