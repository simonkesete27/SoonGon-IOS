import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { User } from '@/api/entities';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotificationBanner() {
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);
  const [dismissedIds, setDismissedIds] = useState([]);

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    if (user) {
      loadNotifications();
      const interval = setInterval(loadNotifications, 30000); // Check every 30 seconds
      return () => clearInterval(interval);
    }
  }, [user]);

  const loadUser = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (e) {
      // User not logged in
    }
  };

  const loadNotifications = async () => {
    if (!user) return;
    
    try {
      const unreadNotifications = await base44.entities.Notification.filter(
        { 
          user_email: user.email,
          is_read: false 
        },
        '-created_date',
        5
      );
      
      setNotifications(unreadNotifications);
    } catch (error) {
      // Entity might not exist yet or other error
      console.log('Could not load notifications:', error.message);
    }
  };

  const dismissNotification = async (notificationId) => {
    setDismissedIds([...dismissedIds, notificationId]);
    try {
      await base44.entities.Notification.update(notificationId, { is_read: true });
      loadNotifications();
    } catch (error) {
      console.error('Failed to dismiss notification:', error);
    }
  };

  const visibleNotifications = notifications.filter(n => !dismissedIds.includes(n.id));

  if (!user || visibleNotifications.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 space-y-3 max-w-md w-full px-4">
      <AnimatePresence>
        {visibleNotifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-2xl shadow-2xl border-2 p-4 ${
              notification.type === 'expired' || notification.type === 'expiring_soon'
                ? 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-300'
                : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                notification.type === 'expired' || notification.type === 'expiring_soon'
                  ? 'bg-orange-500'
                  : 'bg-blue-500'
              }`}>
                {notification.emoji ? (
                  <span className="text-xl">{notification.emoji}</span>
                ) : (
                  <AlertTriangle className="w-5 h-5 text-white" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1">{notification.title}</h3>
                <p className="text-sm text-gray-700">{notification.message}</p>
                
                {notification.days_left !== undefined && (
                  <div className="flex items-center gap-2 mt-2">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-xs font-semibold text-orange-600">
                      {notification.days_left === 0 ? 'Expires TODAY!' : 
                       notification.days_left === 1 ? 'Expires TOMORROW!' :
                       `${notification.days_left} days left`}
                    </span>
                  </div>
                )}
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => dismissNotification(notification.id)}
                className="flex-shrink-0 hover:bg-white/50"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}