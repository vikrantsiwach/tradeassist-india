export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  popular?: boolean;
  features: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface ContactMethod {
  icon: string;
  label: string;
  href: string;
  type: 'email' | 'whatsapp' | 'telegram';
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  content: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  readTime: number;
  image?: string;
  featured?: boolean;
}

export interface BlogCategory {
  name: string;
  slug: string;
  description: string;
  count: number;
}
