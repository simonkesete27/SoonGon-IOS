// Performance monitoring and optimization utilities

class PerformanceMonitor {
  constructor() {
    this.metrics = {
      pageLoads: 0,
      apiCalls: 0,
      errors: 0,
      lastCleanup: Date.now()
    };
  }

  // Track page load
  trackPageLoad() {
    this.metrics.pageLoads++;
  }

  // Track API call
  trackAPICall() {
    this.metrics.apiCalls++;
  }

  // Track error
  trackError(error) {
    this.metrics.errors++;
    console.error('Tracked error:', error);
  }

  // Get metrics
  getMetrics() {
    return { ...this.metrics };
  }

  // Reset metrics
  reset() {
    this.metrics = {
      pageLoads: 0,
      apiCalls: 0,
      errors: 0,
      lastCleanup: Date.now()
    };
  }
}

export const performanceMonitor = new PerformanceMonitor();

// Memory cleanup utility
export function performMemoryCleanup() {
  try {
    // Clear old localStorage items
    if (typeof window !== 'undefined' && window.localStorage) {
      const now = Date.now();
      const keysToRemove = [];
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('temp_')) {
          keysToRemove.push(key);
        }
      }
      
      keysToRemove.forEach(key => localStorage.removeItem(key));
    }

    // Force browser to release memory (hint only)
    if (typeof window !== 'undefined' && window.gc) {
      window.gc();
    }

    console.log('✅ Memory cleanup completed');
  } catch (error) {
    console.error('Memory cleanup error:', error);
  }
}

// Debounce utility for performance
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle utility for performance
export function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}