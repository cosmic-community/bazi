export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    name?: string;
    short_description?: string;
    full_description?: string;
    icon?: string;
    image?: {
      url: string;
      imgix_url: string;
    };
    display_order?: number;
  };
}

export interface PricingTier extends CosmicObject {
  type: 'pricing-tiers';
  metadata: {
    plan_name?: string;
    price?: number;
    currency?: string;
    billing_period?: string;
    description?: string;
    features_list?: string;
    highlighted?: boolean;
    cta_text?: string;
    display_order?: number;
  };
}

export interface DocumentationPage extends CosmicObject {
  type: 'documentation-pages';
  metadata: {
    page_title?: string;
    category?: string;
    summary?: string;
    content?: string;
    display_order?: number;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    customer_name?: string;
    role?: string;
    company?: string;
    quote?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    rating?: number;
    featured?: boolean;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}