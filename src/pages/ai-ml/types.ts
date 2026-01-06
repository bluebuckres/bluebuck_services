export interface AIML_Service_ServiceItem {
  title: string;
  items: string[];
}

export interface AIML_Service_UseCase {
  id: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface AIML_Service_PricingItem {
  title: string;
  price: string;
  timeline?: string; // Optional because 'Retained AI Team' has monthly price structure
  deliverable: string;
}

export interface AIML_Service_FAQItem {
  question: string;
  answer: string; // Added answer logic for interactivity
}

export interface AIML_Service_TechCategory {
  title: string;
  items: string[];
}
