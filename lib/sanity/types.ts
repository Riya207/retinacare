import type { PortableTextBlock } from "next-sanity";

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  excerpt: string;
  author: string;
  image: SanityImage;
  category: string;
  readTime: string;
  publishedAt: string;
  content?: PortableTextBlock[];
}

export interface PricingPackage {
  _id: string;
  name: string;
  slug: {
    current: string;
  };
  description?: string;
  price: number;
  priceLabel: string;
  isPopular: boolean;
  features: string[];
  order: number;
}

export interface Addon {
  _id: string;
  name: string;
  description?: string;
  isIncluded: boolean;
  order: number;
}

export interface Feature {
  _id: string;
  title: string;
  description: string;
  iconName: string;
  order: number;
}

export interface Equipment {
  _id: string;
  title: string;
  description?: string;
  image: SanityImage;
  features: string[];
  isHighlighted: boolean;
  highlightText?: string;
  order: number;
}

export interface ContactSubmission {
  _id: string;
  name: string;
  email: string;
  phone: string;
  service?: string;
  surgeryDate?: string;
  message?: string;
  submittedAt: string;
  status: "new" | "contacted" | "in-progress" | "resolved";
  notes?: string;
}
