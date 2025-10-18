import { useEffect } from 'react';
import { FoodItem } from '@/api/entities';
import { User } from '@/api/entities';
import { differenceInDays, parseISO } from 'date-fns';

// Detect if running in native mobile app
const isNativeMobileApp = () => {
  // Check if running in mobile app container (not browser)
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  const isStandalone = window.navigator.standalone === true;
  const isInAppBrowser = /FBAN|FBAV|Instagram/.test(userAgent);
  
  return isStandalone || isInAppBrowser || !('Notification' in window);
};

// Fun notification messages based on days until expiration
const getNotificationMessage = (itemName, daysLeft) => {
  if (daysLeft === 0) {
    return {
      title: `⏰ ${itemName} expires TODAY!`,
      body: `Time to use your ${itemName}! Cook something delicious before it's too late! 👨‍🍳`,
      icon: '⚠️'
    };
  } else if (daysLeft === 1) {
    return {
      title: `⏳ ${itemName} expires TOMORROW!`,
      body: `Your ${itemName} needs attention! Use it in tomorrow's meal! 🍽️`,
      icon: '⏰'
    };
  } else if (daysLeft === 2) {
    return {
      title: `📅 ${itemName} expires in 2 days!`,
      body: `Don't forget about your ${itemName}! Plan a recipe soon! 🥘`,
      icon: '📅'
    };
  } else if (daysLeft === 3) {
    return {
      title: `🔔 ${itemName} expires in 3 days!`,
      body: `Your ${itemName} is getting close! Add it to your meal plan! 🗓️`,
      icon: '🔔'
    };
  } else {
    return {
      title: `⏰ ${itemName} expires in ${daysLeft} days!`,
      body: `Hey! Your ${itemName} needs to be used soon. Let's save it! 💚`,
      icon: '⏰'
    };
  }
};

// Creative emojis based on food category
const getCategoryEmoji = (category) => {
  const emojiMap = {
    'fruits': '🍎',
    'vegetables': '🥕',
    'dairy': '🥛',
    'meat': '🥩',
    'fish': '🐟',
    'bakery': '🍞',
    'pantry': '🥫',
    'snacks': '🍪',
    'beverages': '🥤',
    'frozen': '❄️',
    'condiments': '🍯',
    'herbs': '🌿',
    'other': '🍽️'
  };
  return emojiMap[category?.toLowerCase()] || '🍽️';
};

export default function NotificationService() {
  useEffect(() => {
    // For native mobile apps, we'll rely on email notifications
    // Web notifications won't work in TestFlight/native apps
    if (isNativeMobileApp()) {
      console.log('Running in native mobile app - using email notifications instead');
      return;
    }

    checkAndSendNotifications();
    
    // Check every hour
    const interval = setInterval(() => {
      checkAndSendNotifications();
    }, 3600000); // 1 hour

    return () => clearInterval(interval);
  }, []);

  const checkAndSendNotifications = async () => {
    try {
      // Check if we have notification permission
      if (!('Notification' in window) || Notification.permission !== 'granted') {
        return;
      }

      const user = await User.me();
      
      // Check if user has notifications enabled
      if (!user.notification_preferences?.enabled) {
        return;
      }

      const daysBeforeExpiry = user.notification_preferences?.days_before_expiry || 3;

      // Get user's food items
      const items = await FoodItem.filter({ 
        created_by: user.email,
        is_consumed: false 
      });

      const today = new Date();
      const notifiedToday = getNotifiedItemsToday();

      // Check each item
      items.forEach(item => {
        const expirationDate = parseISO(item.expiration_date);
        const daysUntilExpiration = differenceInDays(expirationDate, today);

        // Send notification if item is within the alert window
        if (daysUntilExpiration >= 0 && daysUntilExpiration <= daysBeforeExpiry) {
          // Check if we already notified about this item today
          if (!notifiedToday.includes(item.id)) {
            sendExpirationNotification(item, daysUntilExpiration);
            markItemAsNotified(item.id);
          }
        }
      });
    } catch (error) {
      console.error('Notification check failed:', error);
    }
  };

  const sendExpirationNotification = (item, daysLeft) => {
    const message = getNotificationMessage(item.name, daysLeft);
    const categoryEmoji = getCategoryEmoji(item.category);

    // Create notification with vibrant options
    const notification = new Notification(message.title, {
      body: message.body,
      icon: '/icon-192x192.png', // App icon
      badge: '/badge-72x72.png',
      tag: `expiry-${item.id}`, // Prevents duplicate notifications
      requireInteraction: daysLeft === 0, // Keep notification visible if it expires today
      vibrate: [200, 100, 200], // Vibration pattern (mobile)
      data: {
        itemId: item.id,
        itemName: item.name,
        daysLeft: daysLeft,
        url: '/dashboard' // Where to navigate when clicked
      },
      // Visual enhancements
      silent: false,
      timestamp: Date.now(),
    });

    // Handle notification click
    notification.onclick = function(event) {
      event.preventDefault();
      window.focus();
      window.location.href = '/dashboard';
      notification.close();
    };

    // Auto-close after 10 seconds (except for today's expiring items)
    if (daysLeft > 0) {
      setTimeout(() => {
        notification.close();
      }, 10000);
    }
  };

  // Track which items we've notified about today (prevent spam)
  const getNotifiedItemsToday = () => {
    const stored = localStorage.getItem('notified_items_date');
    const today = new Date().toDateString();
    
    if (stored !== today) {
      localStorage.setItem('notified_items_date', today);
      localStorage.setItem('notified_items', JSON.stringify([]));
      return [];
    }
    
    const items = localStorage.getItem('notified_items');
    return items ? JSON.parse(items) : [];
  };

  const markItemAsNotified = (itemId) => {
    const notified = getNotifiedItemsToday();
    notified.push(itemId);
    localStorage.setItem('notified_items', JSON.stringify(notified));
  };

  return null; // This component doesn't render anything
}