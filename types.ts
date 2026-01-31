// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Service type
export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    description?: string;
    icon?: string;
    features?: string;
    image?: {
      url: string;
      imgix_url: string;
    };
  };
}

// Team Member type
export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    role?: string;
    bio?: string;
    email?: string;
    linkedin_url?: string;
    twitter_url?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
  };
}

// Customer type
export interface Customer extends CosmicObject {
  type: 'customers';
  metadata: {
    company_name?: string;
    industry?: string;
    testimonial?: string;
    contact_name?: string;
    contact_role?: string;
    website_url?: string;
    logo?: {
      url: string;
      imgix_url: string;
    };
  };
}

// API Response type
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}