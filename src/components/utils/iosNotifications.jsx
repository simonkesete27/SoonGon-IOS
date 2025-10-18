
// This function will be called from native iOS code via JavaScript bridge
// When Firebase gets the device token, it should call this function
window.setFirebaseDeviceToken = async function(token) {
  console.log('Received Firebase device token:', token);
  
  try {
    // Save the device token to the user's profile
    const { User } = await import('@/api/entities');
    await User.updateMyUserData({
      firebase_device_token: token,
      notification_permission_granted: true,
      notification_preferences: {
        enabled: true,
        days_before_expiry: 3,
        email_notifications: true
      }
    });
    
    console.log('✅ Firebase device token saved successfully!');
    
    // Show success message to user
    alert('🎉 Push notifications enabled! You\'ll get alerts when your food is about to expire.');
    
  } catch (error) {
    console.error('Failed to save Firebase device token:', error);
  }
};

// For backwards compatibility, keep the old APNs function too
window.setIOSDeviceToken = window.setFirebaseDeviceToken;

// Initialize on app load
if (window.webkit && window.webkit.messageHandlers) {
  console.log('Running in iOS native app - waiting for Firebase device token...');
}
