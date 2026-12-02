// This file serves as a unified data layer for the entire website.
// All components should import data access functions from here.

// Re-export Project-related functions and types
export {
  getAllProjects,
  getFeaturedProjects,
} from './projects';
export type { Project } from './types';

// Re-export Service/Pricing/Process-related functions and types
export {
  getAllServices,
  getServiceById,
  getServicesByPillar,
  getAllPricingTiers,
  getPricingTierById,
  getAllProcessSteps,
} from './services';
export type { Service, PricingTier, ProcessStep } from './types';