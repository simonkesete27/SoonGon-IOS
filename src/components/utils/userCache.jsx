// Enhanced user cache with automatic cleanup and performance optimization
let userCache = null;
let cacheTimestamp = null;
const CACHE_DURATION = 60000; // 1 minute cache
const CLEANUP_INTERVAL = 600000; // 10 minutes cleanup interval

// Automatic cache cleanup every 10 minutes
let cleanupInterval = null;

function startAutomaticCleanup() {
  if (cleanupInterval) return; // Already running
  
  cleanupInterval = setInterval(() => {
    console.log('🧹 Performing automatic cache cleanup...');
    clearUserCache();
    
    // Clear other caches if needed
    if (typeof window !== 'undefined') {
      // Force garbage collection hint (not guaranteed but helps)
      if (window.gc) {
        window.gc();
      }
    }
  }, CLEANUP_INTERVAL);
}

// Start cleanup when module loads
startAutomaticCleanup();

export function getCachedUser() {
  if (userCache && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_DURATION)) {
    return userCache;
  }
  return null;
}

export function setCachedUser(user) {
  userCache = user;
  cacheTimestamp = Date.now();
}

export function clearUserCache() {
  userCache = null;
  cacheTimestamp = null;
}

export function stopAutomaticCleanup() {
  if (cleanupInterval) {
    clearInterval(cleanupInterval);
    cleanupInterval = null;
  }
}

// Helper to load user with rate limit protection and retry logic
export async function loadUserSafely(UserEntity, maxRetries = 2) {
  // Check cache first
  const cached = getCachedUser();
  if (cached) {
    return cached;
  }

  let attempts = 0;
  
  while (attempts < maxRetries) {
    try {
      const user = await UserEntity.me();
      setCachedUser(user);
      return user;
    } catch (error) {
      attempts++;
      
      // Handle 429 rate limit error
      if (error.response?.status === 429) {
        console.warn(`Rate limit hit (attempt ${attempts}/${maxRetries}), using cached data if available`);
        
        // Return cached user even if expired, rather than failing
        if (userCache) {
          return userCache;
        }
        
        // Wait before retry with exponential backoff
        if (attempts < maxRetries) {
          const waitTime = Math.min(1000 * Math.pow(2, attempts), 5000);
          await new Promise(resolve => setTimeout(resolve, waitTime));
          continue;
        }
        
        throw new Error('Too many requests. Please wait a moment and try again.');
      }
      
      // For other errors, throw immediately
      throw error;
    }
  }
}