
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { FoodItem } from "@/api/entities";
import { User } from "@/api/entities";
import { base44 } from "@/api/base44Client"; // Added base44 import
import { createPageUrl } from "@/utils";
import { useNavigate } from "react-router-dom";
import { differenceInDays, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import { Plus, Crown, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import EnhancedCategoryTabs from "../components/dashboard/EnhancedCategoryTabs";
import SearchBar from "../components/dashboard/SearchBar";
import ItemCard from "../components/dashboard/ItemCard";
import RecipeSuggestions from "../components/dashboard/RecipeSuggestions";
import PlanSelector from "../components/subscription/PlanSelector";
import EditItemDialog from "../components/dashboard/EditItemDialog";
import { t } from "../components/utils/translations";
import { getPlanLimits, canAddMoreItems, getItemsRemaining } from "../components/utils/planLimits";
import { loadUserSafely, clearUserCache } from "../components/utils/userCache";
import { performanceMonitor, performMemoryCleanup } from "../components/utils/performanceMonitor";
import { motion } from "framer-motion"; // Added for guest preview banner animation
import NotificationBanner from "../components/notifications/NotificationBanner"; // New import

const OWNER_EMAIL = 'simonkesete27@gmail.com';

const exampleFoods = [
  { emoji: "🍎", name: "Fresh Apple", description: "Add healthy fruits", category: "fruits", storage: "refrigerator", gradient: "from-red-400 to-pink-500", days: 7 },
  { emoji: "🥛", name: "Milk", description: "Track dairy products", category: "dairy", storage: "refrigerator", gradient: "from-blue-400 to-cyan-500", days: 5 },
  { emoji: "🍞", name: "Bread", description: "Monitor bakery items", category: "bakery", storage: "pantry", gradient: "from-yellow-400 to-orange-500", days: 3 },
  { emoji: "🥕", name: "Carrots", description: "Keep veggies fresh", category: "vegetables", storage: "refrigerator", gradient: "from-orange-400 to-red-500", days: 10 },
  { emoji: "🧀", name: "Cheese", description: "Dairy essentials", category: "dairy", storage: "refrigerator", gradient: "from-yellow-300 to-amber-500", days: 14 },
  { emoji: "🍌", name: "Bananas", description: "Fresh tropical fruit", category: "fruits", storage: "counter", gradient: "from-yellow-400 to-green-500", days: 5 }
];

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [storageFilter, setStorageFilter] = useState("");
  const [user, setUser] = useState(null);
  const [showPlanSelector, setShowPlanSelector] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Performance monitoring
  useEffect(() => {
    performanceMonitor.trackPageLoad();
    
    // Cleanup on unmount
    return () => {
      performMemoryCleanup();
    };
  }, []);

  // Get plan limits
  const planLimits = useMemo(() => {
    if (!user || !user.subscription_plan) return getPlanLimits('free');
    return getPlanLimits(user.subscription_plan);
  }, [user]);

  const activeItemsCount = useMemo(() => {
    if (!user) return 0; // Guests have no active items
    return items.filter(item => !item.is_consumed).length;
  }, [items, user]);

  const canAddMore = useMemo(() => {
    if (!user) return false; // Guests cannot add items
    return canAddMoreItems(activeItemsCount, user.subscription_plan || 'free', user.email);
  }, [user, activeItemsCount]);

  const itemsRemaining = useMemo(() => {
    if (!user) return 0; // Guests have 0 items remaining to add (as they can't add any)
    return getItemsRemaining(activeItemsCount, user.subscription_plan || 'free', user.email);
  }, [user, activeItemsCount]);

  // Memoize filtered items to prevent unnecessary recalculations
  const filteredItems = useMemo(() => {
    if (!user) return []; // Guests don't have real filtered items

    let filtered = items.filter(item => !item.is_consumed);

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.brand?.toLowerCase().includes(searchLower)
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(item => item.category === categoryFilter);
    }

    if (storageFilter) {
      filtered = filtered.filter(item => item.storage_location === storageFilter);
    }

    if (activeCategory !== "all") {
      const today = new Date();
      switch (activeCategory) {
        case "expiring":
          filtered = filtered.filter(item => {
            const days = differenceInDays(parseISO(item.expiration_date), today);
            return days <= 7 && days >= 0;
          });
          break;
        case "scanned":
          filtered = filtered.filter(item => item.source === "photo");
          break;
        case "fresh":
          filtered = filtered.filter(item => {
            const days = differenceInDays(parseISO(item.expiration_date), today);
            return days > 7;
          });
          break;
      }
    }

    return filtered;
  }, [items, activeCategory, searchTerm, categoryFilter, storageFilter, user]);

  // Memoize item counts
  const itemCounts = useMemo(() => {
    if (!user) return { all: 0, expiring: 0, scanned: 0, fresh: 0 }; // For guest mode

    const today = new Date();
    const activeItems = items.filter(item => !item.is_consumed);

    return {
      all: activeItems.length,
      expiring: activeItems.filter(item => {
        const days = differenceInDays(parseISO(item.expiration_date), today);
        return days <= 7 && days >= 0;
      }).length,
      scanned: activeItems.filter(item => item.source === "photo").length,
      fresh: activeItems.filter(item => {
        const days = differenceInDays(parseISO(item.expiration_date), today);
        return days > 7;
      }).length,
    };
  }, [items, user]);

  // Memoize expiring items for recipes
  const expiringItems = useMemo(() => {
    if (!user) return []; // For guest mode

    const today = new Date();
    return items.filter(item => {
      if (item.is_consumed) return false;
      const days = differenceInDays(parseISO(item.expiration_date), today);
      return days <= 5 && days >= 0;
    });
  }, [items, user]);

  // `loadItems` now accepts the user object directly, to ensure it uses the most current user data
  const loadItems = useCallback(async (loggedInUser) => {
    if (!loggedInUser) return;
    
    try {
      performanceMonitor.trackAPICall(); // Track API call
      let fetchedItems;
      if (loggedInUser.email === OWNER_EMAIL) {
        fetchedItems = await FoodItem.list("-created_date");
      } else {
        fetchedItems = await FoodItem.filter({ created_by: loggedInUser.email }, "-created_date");
      }
      setItems(fetchedItems);
      setError(null); // Clear item loading error if successful
    } catch (error) {
      console.error("Failed to load items:", error);
      performanceMonitor.trackError(error); // Track error
      setError("Failed to load your food items. Please try refreshing."); // Set error for item loading
    }
  }, []); // Dependencies for loadItems are minimal as user is passed as an argument

  // Add function to check and create notifications
  const checkAndCreateNotifications = useCallback(async (loggedInUser) => {
    if (!loggedInUser) return;
    
    try {
      const today = new Date();
      // Ensure notification_preferences and days_before_expiry exist, default to 3
      const daysBeforeExpiry = loggedInUser.notification_preferences?.days_before_expiry ?? 3;
      
      // Get expiring items
      const expiringItems = items.filter(item => {
        if (item.is_consumed) return false;
        const expirationDate = parseISO(item.expiration_date);
        const daysUntilExpiration = differenceInDays(expirationDate, today);
        return daysUntilExpiration >= 0 && daysUntilExpiration <= daysBeforeExpiry;
      });

      // Create notifications for each expiring item
      for (const item of expiringItems) {
        const expirationDate = parseISO(item.expiration_date);
        const daysLeft = differenceInDays(expirationDate, today);
        
        // Check if notification already exists for this item today
        try {
          const existingNotifications = await base44.entities.Notification.filter({
            user_email: loggedInUser.email,
            item_id: item.id,
            created_date: { $gte: today.toISOString().split('T')[0] } // Check for notifications created today
          });

          if (existingNotifications.length === 0) {
            // Create new notification
            const categoryEmojis = {
              'fruits': '🍎', 'vegetables': '🥕', 'dairy': '🥛', 'meat': '🥩',
              'fish': '🐟', 'bakery': '🍞', 'pantry': '🥫', 'snacks': '🍪',
              'beverages': '🥤', 'frozen': '❄️', 'condiments': '🍯', 'herbs': '🌿'
            };
            const emoji = categoryEmojis[item.category] || '🍽️';

            let title, message;
            if (daysLeft === 0) {
              title = `⏰ ${item.name} expires TODAY!`;
              message = `${emoji} Your ${item.name} needs to be used now! Don't let it go to waste!`;
            } else if (daysLeft === 1) {
              title = `⏳ ${item.name} expires TOMORROW!`;
              message = `${emoji} Time to plan a meal with your ${item.name}!`;
            } else {
              title = `🔔 ${item.name} expires in ${daysLeft} days!`;
              message = `${emoji} Your ${item.name} is getting close! Add it to your meal plan!`;
            }

            await base44.entities.Notification.create({
              user_email: loggedInUser.email,
              title,
              message,
              type: daysLeft === 0 ? 'expired' : 'expiring_soon',
              item_id: item.id,
              item_name: item.name,
              days_left: daysLeft,
              emoji,
              is_read: false
            });
          }
        } catch (err) {
          // Notification entity might not exist yet or there's an issue with base44 setup
          // Log it but don't block the app.
          console.log('Could not create notification (likely entity not found or schema issue):', err.message);
        }
      }
    } catch (error) {
      console.error('Failed to check notifications:', error);
    }
  }, [items]); // Add items to dependency array

  const loadUser = async () => {
    try {
      const currentUser = await loadUserSafely(User);
      setUser(currentUser);

      if (currentUser && currentUser.has_completed_setup && currentUser.has_completed_permissions) {
        await loadItems(currentUser);
        setError(null); // Clear any previous errors if user is successfully loaded
      } else if (currentUser && (!currentUser.has_completed_setup || !currentUser.has_completed_permissions)) {
        // User is logged in but setup/permissions are incomplete, redirect
        if (!currentUser.has_completed_setup) {
          navigate(createPageUrl('UserSetup'));
        } else if (!currentUser.has_completed_permissions) {
          navigate(createPageUrl('PermissionsSetup'));
        }
        setError(null); // Clear error since we are redirecting
        // No need to load items in this case, redirection will happen
      } else {
        // Fallback for unexpected currentUser state if not caught by loadUserSafely error
        setUser(null);
        setItems([]);
        setError(null); // No error for a clean preview mode
      }
    } catch (e) {
      // User not logged in or other auth error - show preview mode
      console.error("Authentication check failed:", e);
      if (e.message && (e.message.includes('not authenticated') || e.message.includes('Unauthorized'))) {
        console.log("User not logged in - showing preview mode");
        setUser(null); // Explicitly set user to null
        setItems([]); // Clear any potentially stale items, show no items for guest
        setError(null); // No error for preview mode
      } else if (e.message && e.message.includes('Too many requests')) {
        setError('Loading... please wait a moment.');
        setTimeout(() => {
          // Instead of force reloading, just update the error message or prompt manual retry
          setError('Still too many requests. Please try again in a few moments or contact support.');
        }, 3000);
      } else {
        // Other unexpected errors
        setError('Failed to load user data. Please try again. If the problem persists, contact support.');
        setUser(null); // Ensure user is null on general error
        setItems([]); // Clear items
      }
    }
  };

  useEffect(() => {
    // Check authentication first
    loadUser();
  }, []);

  // Add new useEffect to check notifications when items load and user is available
  useEffect(() => {
    if (user && items.length > 0) {
      checkAndCreateNotifications(user);
    }
  }, [items, user, checkAndCreateNotifications]); // Include checkAndCreateNotifications as dependency

  // Cleanup effect should only run for logged-in users
  useEffect(() => {
    if (!user || items.length === 0) return;

    const cleanup = async () => {
      const today = new Date();
      const itemsToDelete = items.filter(item => {
        const daysSinceExpiration = differenceInDays(today, parseISO(item.expiration_date));
        return daysSinceExpiration > 3 && !item.is_consumed;
      });

      if (itemsToDelete.length > 0) {
        for (const item of itemsToDelete) {
          if (user.email === OWNER_EMAIL || item.created_by === user.email) {
            try {
              performanceMonitor.trackAPICall(); // Track API call
              await FoodItem.delete(item.id);
            } catch (error) {
              console.error("Failed to delete expired item:", error);
              performanceMonitor.trackError(error); // Track error
              setError(`Failed to delete an expired item: ${item.name}.`); // Set error for deletion
            }
          }
        }
        loadItems(user); // Pass the current user to reload items
      }
    };

    cleanup();
  }, [items, user, loadItems]);

  const handleSelectPlan = async (plan) => {
    if (!user) {
      // This case should ideally not be reached if upgrade button is hidden or wrapped
      handleFeatureClick(() => {}); // Trigger login prompt
      return;
    }
    try {
      performanceMonitor.trackAPICall(); // Track API call
      await User.updateMyUserData({ subscription_plan: plan });
      setShowPlanSelector(false);
      const updatedUser = user ? { ...user, subscription_plan: plan } : null;
      setUser(updatedUser);
      if (updatedUser) {
        loadItems(updatedUser);
      }
      setError(null); // Clear error on successful plan update
    } catch (error) {
      console.error("Failed to update plan:", error);
      performanceMonitor.trackError(error);
      setError("Failed to update your subscription plan."); // Set error for plan update
    }
  };

  const handleFeatureClick = (action) => {
    if (!user) {
      if (confirm("🔒 Sign in to use this feature!\n\nCreate a free account to start tracking your food and saving money. Ready to get started?")) {
        navigate(createPageUrl('Auth'));
      }
      return;
    }
    action();
  };

  const handleMarkConsumed = (item) => handleFeatureClick(async () => {
    try {
      performanceMonitor.trackAPICall(); // Track API call
      await FoodItem.update(item.id, { is_consumed: !item.is_consumed });
      loadItems(user); // Pass the current user to reload items
      setError(null); // Clear error on successful update
    } catch (error) {
      console.error("Failed to mark item as consumed:", error);
      performanceMonitor.trackError(error);
      setError(`Failed to update item: ${item.name}.`); // Set error for item update
    }
  });

  const handleEdit = (item) => handleFeatureClick(() => {
    setEditingItem(item);
    setShowEditDialog(true);
  });

  const handleSaveEdit = (itemId, updatedData) => handleFeatureClick(async () => {
    try {
      performanceMonitor.trackAPICall(); // Track API call
      await FoodItem.update(itemId, updatedData);
      setShowEditDialog(false);
      setEditingItem(null);
      loadItems(user); // Pass the current user to reload items
      setError(null); // Clear error on successful save
    } catch (error) {
      console.error("Failed to save item edit:", error);
      performanceMonitor.trackError(error);
      setError(`Failed to save changes for item: ${updatedData.name || 'unknown'}.`); // Set error for item save
    }
  });

  const handleDelete = (item) => handleFeatureClick(async () => {
    if (confirm(t('dashboard.deleteConfirmation'))) {
      try {
        performanceMonitor.trackAPICall(); // Track API call
        await FoodItem.delete(item.id);
        loadItems(user); // Pass the current user to reload items
        setError(null); // Clear error on successful delete
      } catch (error) {
        console.error("Failed to delete item:", error);
        performanceMonitor.trackError(error);
        setError(`Failed to delete item: ${item.name}.`); // Set error for item delete
      }
    }
  });

  const clearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("");
    setStorageFilter("");
  };

  const handleExampleClick = (example) => handleFeatureClick(() => {
    const today = new Date();
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + example.days);

    const exampleData = {
      name: example.name,
      category: example.category,
      storage_location: example.storage,
      expiration_date: expirationDate.toISOString().split('T')[0],
      purchase_date: today.toISOString().split('T')[0],
      quantity: 1,
      source: "manual",
    };

    setEditingItem(exampleData);
    setShowEditDialog(true);
  });

  const handleSaveNewItem = (itemId, itemData) => handleFeatureClick(async () => { // itemId is not used here but kept for consistency with handleSaveEdit signature
    try {
      performanceMonitor.trackAPICall(); // Track API call
      await FoodItem.create(itemData);
      setShowEditDialog(false);
      setEditingItem(null);
      loadItems(user); // Pass the current user to reload items
      setError(null); // Clear error on successful new item creation
    } catch (error) {
      console.error("Failed to create new item:", error);
      performanceMonitor.trackError(error);
      setError(`Failed to create new item: ${itemData.name || 'unknown'}.`); // Set error for new item creation
    }
  });

  // NO LOADING SCREEN - Render immediately
  // If user is null, we are in preview mode.
  // If user is defined but items are not loaded yet, we're waiting for items.
  // We avoid returning null here to show the skeleton or guest content.

  if (showPlanSelector) {
    return (
      <div className="min-h-screen p-8 pb-20 md:pb-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <PlanSelector onSelectPlan={handleSelectPlan} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-3 md:p-6 pb-20 md:pb-6 bg-white">
      <NotificationBanner /> {/* Added NotificationBanner component */}
      
      <div className="max-w-7xl mx-auto">
        {error && ( // Display error message at the top of the main dashboard view
          <Alert className="mb-4 md:mb-8 bg-red-50 border-red-300">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800 font-semibold">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Guest Preview Banner */}
        {!user && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-2xl p-6 text-white shadow-2xl"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black mb-2">👋 Welcome to SoonGon!</h2>
                <p className="text-white/90 font-semibold">You're in preview mode. Sign up free to start tracking your food and saving money!</p>
              </div>
              <Button
                onClick={() => navigate(createPageUrl('Auth'))}
                className="bg-white text-green-700 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl shadow-lg whitespace-nowrap"
              >
                Sign Up Free 🚀
              </Button>
            </div>
          </motion.div>
        )}

        <div className="mb-4 md:mb-8">
          <div className="flex justify-between items-start flex-wrap gap-3 md:gap-4">
            <div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1 md:mb-2">
                {user ? `${t('dashboard.hey')} ${user.display_name || user.full_name.split(' ')[0]} 👋✨` : 'Smart Food Tracking 🎯'}
              </h1>
              <p className="text-gray-600 text-sm md:text-lg font-semibold">
                {user ? (user.email === OWNER_EMAIL ? '👑 Owner Account - Managing All Items' : t('dashboard.savingMoney')) : 'Never waste food again with AI-powered pantry management'}
              </p>
            </div>

            {user && ( // Only show these buttons if a user is logged in
              <div className="flex gap-2 md:gap-3">
                <Button
                  onClick={() => handleFeatureClick(() => setShowPlanSelector(true))}
                  className="border-2 border-green-300 text-green-700 hover:bg-green-50 bg-white rounded-xl font-bold text-xs md:text-base px-3 py-2 md:px-4 md:py-2"
                >
                  <Crown className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                  <span className="hidden sm:inline">{t('dashboard.upgrade')}</span>
                  <span className="sm:hidden">⭐</span>
                </Button>
                {canAddMore ? (
                  <Link to={createPageUrl("AddItem")} className="md:block hidden">
                    <Button className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white shadow-2xl rounded-xl font-bold text-xs md:text-base px-3 py-2 md:px-4 md:py-2">
                      <Plus className="w-3 h-3 md:w-5 md:h-5 mr-1 md:mr-2" />
                      {t('dashboard.addItem')}
                    </Button>
                  </Link>
                ) : (
                  <Button
                    onClick={() => handleFeatureClick(() => setShowPlanSelector(true))}
                    className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white shadow-2xl rounded-xl font-bold text-xs md:text-base px-3 py-2 md:px-4 md:py-2 md:block hidden"
                  >
                    <Crown className="w-3 h-3 md:w-5 h-5 mr-1 md:mr-2" />
                    Upgrade to Add More
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {user && !canAddMore && user.email !== OWNER_EMAIL && ( // Only show alerts to logged-in users
          <Alert className="mb-4 md:mb-8 bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-300">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800 font-semibold">
              You've reached your limit of {planLimits.maxItems} items on the Free plan. 
              <button 
                onClick={() => handleFeatureClick(() => setShowPlanSelector(true))}
                className="ml-2 underline font-bold hover:text-orange-900"
              >
                Upgrade now
              </button> to add unlimited items!
            </AlertDescription>
          </Alert>
        )}

        {user && user.email !== OWNER_EMAIL && itemsRemaining !== Infinity && itemsRemaining <= 3 && itemsRemaining > 0 && ( // Only show alerts to logged-in users
          <Alert className="mb-4 md:mb-8 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 font-semibold">
              You have {itemsRemaining} item{itemsRemaining !== 1 ? 's' : ''} remaining on your Free plan.
              <button 
                onClick={() => handleFeatureClick(() => setShowPlanSelector(true))}
                className="ml-2 underline font-bold hover:text-yellow-900"
              >
                Upgrade for unlimited
              </button>
            </AlertDescription>
          </Alert>
        )}

        <div className="mb-4 md:mb-8">
          <RecipeSuggestions expiringItems={expiringItems} onUpgradeClick={() => handleFeatureClick(() => setShowPlanSelector(true))} />
        </div>

        <div className="mb-4 md:mb-8">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            storageFilter={storageFilter}
            onStorageFilterChange={setStorageFilter}
            onClearFilters={clearFilters}
          />
        </div>

        {user && ( // Only show category tabs for logged-in users as guests don't have real items
          <div className="mb-4 md:mb-8">
            <EnhancedCategoryTabs
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              itemCounts={itemCounts}
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
          {!user ? (
            /* Show example items for guests with sign-in prompt */
            <>
              {exampleFoods.map((food, index) => (
                <div key={index} onClick={() => handleFeatureClick(() => {})}> {/* Click on example for guest prompts sign-in */}
                  <div className={`bg-gradient-to-br ${food.gradient} rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 min-h-[200px] md:min-h-[240px] relative overflow-hidden`}>
                    <div className="text-6xl md:text-7xl mb-4">{food.emoji}</div>
                    <h3 className="text-lg md:text-xl font-black text-white mb-2 text-center drop-shadow-lg">{food.name}</h3>
                    <p className="text-xs md:text-sm text-white/90 font-semibold text-center mb-3 drop-shadow">{food.description}</p>
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-sm font-bold text-white">Click to Try</span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            /* Show real items for logged in users, or example items if their pantry is empty */
            <>
              {activeCategory === "all" && !searchTerm && !categoryFilter && !storageFilter && items.filter(item => !item.is_consumed).length === 0 ? (
                <>
                  {canAddMore && ( // "Add Item" card for logged-in users who can add more
                    <Link to={createPageUrl("AddItem")}>
                      <div className="bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 rounded-2xl md:rounded-3xl border-3 border-dashed border-green-300 p-6 md:p-8 flex flex-col items-center justify-center cursor-pointer hover:shadow-2xl transition-all duration-300 min-h-[200px] md:min-h-[240px]">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-xl">
                          <Plus className="w-8 h-8 md:w-10 md:h-10 text-white" />
                        </div>
                        <h3 className="text-lg md:text-xl font-black text-green-900 mb-2 text-center">{t('dashboard.addItem')}</h3>
                        <p className="text-xs md:text-sm text-green-700 font-semibold text-center">{t('addItem.subtitle')}</p>
                      </div>
                    </Link>
                  )}
                  {exampleFoods.map((food, index) => ( // Example foods for logged-in users with empty pantry
                    <div key={index} onClick={() => canAddMore ? handleExampleClick(food) : handleFeatureClick(() => setShowPlanSelector(true))}>
                      <div className={`bg-gradient-to-br ${food.gradient} rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 min-h-[200px] md:min-h-[240px] relative overflow-hidden`}>
                        <div className="text-6xl md:text-7xl mb-4">{food.emoji}</div>
                        <h3 className="text-lg md:text-xl font-black text-white mb-2 text-center drop-shadow-lg">{food.name}</h3>
                        <p className="text-xs md:text-sm text-white/90 font-semibold text-center mb-3 drop-shadow">{food.description}</p>
                        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                          {canAddMore ? (
                            <>
                              <Plus className="w-4 h-4 text-white" />
                              <span className="text-sm font-bold text-white">Add Example</span>
                            </>
                          ) : (
                            <>
                              <Crown className="w-4 h-4 text-white" />
                              <span className="text-sm font-bold text-white">Upgrade to Add</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              ) : filteredItems.length > 0 ? (
                <>
                  {activeCategory === "all" && !searchTerm && !categoryFilter && !storageFilter && canAddMore && (
                    <Link to={createPageUrl("AddItem")}>
                      <div className="bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 rounded-2xl md:rounded-3xl border-3 border-dashed border-green-300 p-6 md:p-8 flex flex-col items-center justify-center cursor-pointer hover:shadow-2xl transition-all duration-300 min-h-[200px] md:min-h-[240px]">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-xl">
                          <Plus className="w-8 h-8 md:w-10 md:h-10 text-white" />
                        </div>
                        <h3 className="text-lg md:text-xl font-black text-green-900 mb-2 text-center">{t('dashboard.addItem')}</h3>
                        <p className="text-xs md:text-sm text-green-700 font-semibold text-center">{t('addItem.subtitle')}</p>
                      </div>
                    </Link>
                  )}
                  {filteredItems.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      onMarkConsumed={handleMarkConsumed}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      currentUser={user}
                    />
                  ))}
                </>
              ) : ( // No items matching filters for logged-in user
                <div className="col-span-full text-center py-20">
                  <div className="text-6xl md:text-8xl mb-6">🔍✨</div>
                  <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">{t('dashboard.noMatch')}</h3>
                  <p className="text-gray-600 mb-8 text-base md:text-xl font-semibold px-4">{t('dashboard.tryDifferentFilters')}</p>
                  <Button onClick={clearFilters} className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold px-6 md:px-8 py-3 md:py-4 rounded-xl text-base md:text-lg">
                    {t('button.clearFilters')}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {user && ( // Only render EditItemDialog if user is logged in
        <EditItemDialog
          item={editingItem}
          isOpen={showEditDialog}
          onClose={() => {
            setShowEditDialog(false);
            setEditingItem(null);
          }}
          onSave={editingItem?.id ? handleSaveEdit : handleSaveNewItem}
        />
      )}
    </div>
  );
}
