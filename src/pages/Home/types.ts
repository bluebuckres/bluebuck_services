import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  subFeatures: { title: string; tags: string[] }[];
  quote: string;
  techTags: string[];
}

export interface TechStackItem {
  id: string;
  category: string;
  details: string;
}

export interface ProcessStep {
  title: string;
  duration: string;
  items: string[];
  gradient: string;
}