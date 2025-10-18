// Plan limit checker utility

const PLAN_LIMITS = {
  free: {
    maxItems: 10,
    allowAIScanning: false,
    allowVoiceInput: false,
    allowMultipleStorageLocations: false,
    allowRecipeSuggestions: false,
  },
  trial: {
    maxItems: Infinity,
    allowAIScanning: true,
    allowVoiceInput: true,
    allowMultipleStorageLocations: true,
    allowRecipeSuggestions: true,
  },
  monthly: {
    maxItems: Infinity,
    allowAIScanning: true,
    allowVoiceInput: true,
    allowMultipleStorageLocations: true,
    allowRecipeSuggestions: true,
  },
  quarterly: {
    maxItems: Infinity,
    allowAIScanning: true,
    allowVoiceInput: true,
    allowMultipleStorageLocations: true,
    allowRecipeSuggestions: true,
  },
  annual: {
    maxItems: Infinity,
    allowAIScanning: true,
    allowVoiceInput: true,
    allowMultipleStorageLocations: true,
    allowRecipeSuggestions: true,
  },
};

const OWNER_EMAIL = 'simonkesete27@gmail.com';

export function getPlanLimits(plan) {
  return PLAN_LIMITS[plan] || PLAN_LIMITS.free;
}

export function canAddMoreItems(currentItemCount, plan, userEmail = null) {
  // Owner has no limits
  if (userEmail === OWNER_EMAIL) return true;
  
  const limits = getPlanLimits(plan);
  return currentItemCount < limits.maxItems;
}

export function hasFeatureAccess(feature, plan, userEmail = null) {
  // Owner has access to everything
  if (userEmail === OWNER_EMAIL) return true;
  
  const limits = getPlanLimits(plan);
  return limits[feature] || false;
}

export function getItemsRemaining(currentItemCount, plan, userEmail = null) {
  // Owner has no limits
  if (userEmail === OWNER_EMAIL) return Infinity;
  
  const limits = getPlanLimits(plan);
  if (limits.maxItems === Infinity) return Infinity;
  return Math.max(0, limits.maxItems - currentItemCount);
}