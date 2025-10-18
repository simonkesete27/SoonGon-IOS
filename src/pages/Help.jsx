import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Camera, 
  Plus, 
  Bell, 
  Crown, 
  Mail,
  AlertCircle,
  CheckCircle,
  Zap,
  Settings,
  CreditCard,
  Trash2,
  Globe,
  DollarSign
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const FAQItem = ({ question, answer, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="mb-4 border-2 border-green-100 hover:border-green-300 transition-colors">
      <CardHeader 
        className="cursor-pointer hover:bg-green-50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {Icon && <Icon className="w-5 h-5 text-green-600" />}
            <CardTitle className="text-lg font-bold text-gray-900">{question}</CardTitle>
          </div>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-green-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-green-600" />
          )}
        </div>
      </CardHeader>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CardContent className="pt-0">
              <div className="text-gray-700 space-y-3">{answer}</div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

const Section = ({ title, icon: Icon, children }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h2 className="text-3xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
        {title}
      </h2>
    </div>
    {children}
  </div>
);

export default function Help() {
  const [searchTerm, setSearchTerm] = useState("");

  const gettingStartedFAQs = [
    {
      question: "What is SoonGon and how does it work?",
      answer: (
        <>
          <p><strong>SoonGon</strong> is your AI-powered smart pantry manager designed to help you:</p>
          <ul className="list-disc list-inside space-y-2 mt-2">
            <li><strong>Track food items</strong> - Never forget what's in your fridge, freezer, or pantry</li>
            <li><strong>Get expiration alerts</strong> - Receive notifications before food expires</li>
            <li><strong>Save money</strong> - Reduce food waste by using items before they spoil</li>
            <li><strong>Get recipe suggestions</strong> - AI creates recipes using your expiring items</li>
            <li><strong>Smart scanning</strong> - Use AI photo recognition to add items instantly</li>
          </ul>
          <p className="mt-3 font-semibold">How it works:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Sign up with your Google account (free!)</li>
            <li>Add food items by scanning, photo, or manual entry</li>
            <li>SoonGon tracks expiration dates automatically</li>
            <li>Get notified before items expire</li>
            <li>Use AI recipe suggestions to cook with expiring items</li>
          </ol>
        </>
      ),
      icon: Zap
    },
    {
      question: "How do I create an account?",
      answer: (
        <>
          <p>Creating a SoonGon account is quick and easy:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Click the "Get Started" or "Login" button on the Welcome page</li>
            <li>You'll be redirected to sign in with Google</li>
            <li>Authorize SoonGon to access your basic profile info (name and email)</li>
            <li>Complete the initial setup by choosing your avatar and display name</li>
            <li>Start adding your first food items!</li>
          </ol>
          <p className="mt-3 text-sm text-gray-600">
            <strong>Note:</strong> SoonGon uses Google authentication for security. We never store your password.
          </p>
        </>
      ),
      icon: CheckCircle
    },
    {
      question: "What subscription plans are available?",
      answer: (
        <>
          <p>SoonGon offers flexible plans to fit your needs:</p>
          <div className="space-y-4 mt-3">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">🆓 Free Plan</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Track up to 10 items</li>
                <li>Basic scanning</li>
                <li>Expiration alerts</li>
                <li>Manual entry</li>
                <li>1 storage location</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <h4 className="font-bold text-blue-900 mb-2">🎁 Free Trial (7 Days)</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Try all premium features free</li>
                <li>Unlimited items</li>
                <li>AI photo & voice scanning</li>
                <li>AI recipe suggestions</li>
                <li>All storage locations</li>
              </ul>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
              <h4 className="font-bold text-green-900 mb-2">💳 Monthly Plan</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>All premium features</li>
                <li>Pay monthly</li>
                <li>Cancel anytime</li>
              </ul>
            </div>
            <div className="p-4 bg-emerald-50 rounded-lg border-2 border-emerald-200">
              <h4 className="font-bold text-emerald-900 mb-2">📅 Quarterly Plan (3 Months)</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>All premium features</li>
                <li>One-time payment for 3 months</li>
                <li>Small savings vs monthly</li>
              </ul>
            </div>
            <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-300">
              <h4 className="font-bold text-orange-900 mb-2">⭐ Annual Plan (Best Value)</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>All premium features</li>
                <li>Lowest price per month</li>
                <li>Share with 3 family members</li>
                <li>Best savings</li>
              </ul>
            </div>
          </div>
          <p className="mt-3 text-sm">
            <Link to={createPageUrl('Pricing')} className="text-green-600 hover:underline font-semibold">
              View detailed pricing →
            </Link>
          </p>
        </>
      ),
      icon: Crown
    }
  ];

  const usingTheAppFAQs = [
    {
      question: "How do I add food items to my pantry?",
      answer: (
        <>
          <p>SoonGon offers multiple ways to add food items:</p>
          <div className="space-y-4 mt-3">
            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <h4 className="font-bold text-green-900 mb-2">📸 AI Photo Scan (Premium)</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Click "Add Item" or the camera icon</li>
                <li>Select "AI Photo Scan"</li>
                <li>Take a photo of your food item or packaging</li>
                <li>AI automatically detects the item name, category, and suggests expiration date</li>
                <li>Review and adjust if needed</li>
                <li>Click "Add to Smart Pantry"</li>
              </ol>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <h4 className="font-bold text-blue-900 mb-2">📝 Manual Entry (Free)</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Click "Add Item"</li>
                <li>Select "Manual Entry"</li>
                <li>Fill in the item name (required)</li>
                <li>Add expiration date (required)</li>
                <li>Choose category and storage location</li>
                <li>Add brand, quantity, and purchase date (optional)</li>
                <li>Click "Save"</li>
              </ol>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <h4 className="font-bold text-purple-900 mb-2">🔊 Voice Entry (Coming Soon)</h4>
              <p className="text-sm">Simply speak your food items and AI will add them automatically!</p>
            </div>
          </div>
        </>
      ),
      icon: Plus
    },
    {
      question: "What can AI Photo Scanning detect?",
      answer: (
        <>
          <p>Our advanced AI can detect and extract:</p>
          <ul className="list-disc list-inside space-y-2 mt-2">
            <li><strong>Food item name</strong> - Recognizes fruits, vegetables, packaged foods, beverages, etc.</li>
            <li><strong>Brand name</strong> - Reads packaging labels</li>
            <li><strong>Category</strong> - Automatically categorizes (dairy, meat, produce, etc.)</li>
            <li><strong>Expiration date</strong> - Estimates shelf life based on food type</li>
            <li><strong>Storage location</strong> - Suggests best storage (fridge, freezer, pantry)</li>
            <li><strong>Quantity</strong> - Can detect multiple items in one photo</li>
          </ul>
          <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400">
            <p className="text-sm"><strong>💡 Pro Tip:</strong> For best results:</p>
            <ul className="list-disc list-inside text-sm mt-1">
              <li>Ensure good lighting</li>
              <li>Capture the product label clearly</li>
              <li>Keep the item centered in the frame</li>
              <li>Take photos of one item at a time for accuracy</li>
            </ul>
          </div>
        </>
      ),
      icon: Camera
    },
    {
      question: "How do I edit or delete food items?",
      answer: (
        <>
          <p><strong>To Edit an item:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2">
            <li>Go to your Dashboard</li>
            <li>Find the item you want to edit</li>
            <li>Click the three dots (•••) menu on the item card</li>
            <li>Select "Edit Item"</li>
            <li>Make your changes</li>
            <li>Click "Save Changes"</li>
          </ol>
          <p className="mt-4"><strong>To Delete an item:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2">
            <li>Click the three dots (•••) menu on the item card</li>
            <li>Select "Delete Item"</li>
            <li>Confirm deletion</li>
          </ol>
          <p className="mt-4"><strong>To Mark as Consumed:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2">
            <li>Click the three dots (•••) menu</li>
            <li>Select "Mark as Consumed"</li>
            <li>Item will be hidden from your active pantry but kept in history</li>
          </ol>
        </>
      ),
      icon: Settings
    },
    {
      question: "How do categories and storage locations work?",
      answer: (
        <>
          <p><strong>Categories:</strong> Organize your food by type for easy browsing</p>
          <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
            <div>🍎 Fruits</div>
            <div>🥕 Vegetables</div>
            <div>🥛 Dairy & Eggs</div>
            <div>🥩 Meat & Poultry</div>
            <div>🐟 Fish & Seafood</div>
            <div>🍞 Bakery & Bread</div>
            <div>🥫 Pantry Staples</div>
            <div>🍪 Snacks</div>
            <div>🥤 Beverages</div>
            <div>❄️ Frozen Foods</div>
            <div>🍯 Condiments</div>
            <div>🌿 Herbs & Spices</div>
          </div>
          <p className="mt-4"><strong>Storage Locations:</strong> Track where items are stored</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>🧊 <strong>Refrigerator</strong> - Keeps items cool (2-8°C / 35-46°F)</li>
            <li>❄️ <strong>Freezer</strong> - Long-term frozen storage (-18°C / 0°F)</li>
            <li>🏠 <strong>Pantry</strong> - Dry goods, canned items, room temperature</li>
            <li>🍽️ <strong>Counter</strong> - Fresh produce that shouldn't be refrigerated</li>
            <li>📦 <strong>Other</strong> - Custom storage areas</li>
          </ul>
          <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
            <p className="text-sm"><strong>💡 Did you know?</strong> You can filter items by category and storage location on the Dashboard!</p>
          </div>
        </>
      ),
      icon: Globe
    },
    {
      question: "How do expiration notifications work?",
      answer: (
        <>
          <p>SoonGon keeps you informed about expiring items:</p>
          <div className="space-y-3 mt-3">
            <div className="p-3 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-orange-900 mb-2">🔔 Default Settings</h4>
              <p className="text-sm">You'll receive notifications <strong>3 days before</strong> items expire.</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">⚙️ Customize Notifications</h4>
              <ol className="list-decimal list-inside text-sm space-y-1">
                <li>Go to Settings</li>
                <li>Find "Notification Settings"</li>
                <li>Toggle notifications on/off</li>
                <li>Choose: 1, 2, 3, 5, or 7 days before expiration</li>
                <li>Click "Save Settings"</li>
              </ol>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">📱 Where You'll Get Notified</h4>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>On the Dashboard (visual indicators)</li>
                <li>Email notifications (to your registered email)</li>
                <li>Push notifications (mobile app - coming soon)</li>
              </ul>
            </div>
          </div>
        </>
      ),
      icon: Bell
    },
    {
      question: "What is AI Recipe Magic and how do I use it?",
      answer: (
        <>
          <p className="font-semibold">AI Recipe Magic automatically appears when you have items expiring soon!</p>
          <div className="space-y-3 mt-3">
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
              <h4 className="font-bold text-green-900 mb-2">How it works:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>When items are about to expire, a "Recipe Magic" card appears on your Dashboard</li>
                <li>Click "Get Recipe Inspo ✨"</li>
                <li>AI analyzes your expiring items</li>
                <li>Creates a custom recipe using those ingredients</li>
                <li>Includes cooking time, ingredients list, and step-by-step instructions</li>
              </ol>
            </div>
            <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400">
              <p className="text-sm"><strong>💡 Pro Tip:</strong> The more items you have expiring, the more creative the recipes become!</p>
            </div>
            <div className="p-3 bg-red-50 border-l-4 border-red-400">
              <p className="text-sm"><strong>⚠️ Note:</strong> Recipe Magic is a <strong>Premium feature</strong> (Trial, Monthly, Quarterly, or Annual plans)</p>
            </div>
          </div>
        </>
      ),
      icon: Zap
    }
  ];

  const subscriptionFAQs = [
    {
      question: "How do I upgrade my subscription?",
      answer: (
        <>
          <p>Upgrading is easy:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Go to Settings → "Subscription Status" card</li>
            <li>Click "Upgrade to Premium" or "View All Plans"</li>
            <li>Choose your preferred plan (Trial, Monthly, Quarterly, or Annual)</li>
            <li>Click "Choose Plan"</li>
            <li>Complete payment through Stripe (secure)</li>
            <li>Start using premium features immediately!</li>
          </ol>
          <p className="mt-3 text-sm text-gray-600">
            <strong>Note:</strong> You can also access plans from the Dashboard when you try to use premium features.
          </p>
        </>
      ),
      icon: Crown
    },
    {
      question: "How do I cancel my subscription?",
      answer: (
        <>
          <p><strong>For iOS App Store subscriptions:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2 text-sm">
            <li>Open Settings on your iPhone/iPad</li>
            <li>Tap your name at the top</li>
            <li>Tap "Subscriptions"</li>
            <li>Find "SoonGon"</li>
            <li>Tap "Cancel Subscription"</li>
          </ol>
          <p className="mt-4"><strong>For Web subscriptions:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2 text-sm">
            <li>Go to Settings</li>
            <li>Click "Manage Subscription"</li>
            <li>Follow the link to Stripe billing portal</li>
            <li>Cancel your subscription there</li>
          </ol>
          <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
            <p className="text-sm"><strong>Important:</strong> Cancel at least 24 hours before your next billing date to avoid charges. You'll keep premium access until the end of your current period.</p>
          </div>
        </>
      ),
      icon: CreditCard
    },
    {
      question: "What is your refund policy?",
      answer: (
        <>
          <p>Our refund policy is fair and transparent:</p>
          <div className="space-y-3 mt-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">✅ 7-Day Money-Back Guarantee</h4>
              <p className="text-sm">Request a refund within 7 days of purchase for any reason</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <h4 className="font-semibold text-yellow-900 mb-2">⏰ After 7 Days</h4>
              <p className="text-sm">Refunds evaluated on a case-by-case basis for:</p>
              <ul className="list-disc list-inside text-sm mt-1">
                <li>Technical issues preventing app use</li>
                <li>Service unavailability</li>
                <li>Billing errors</li>
              </ul>
            </div>
          </div>
          <p className="mt-3 text-sm">
            To request a refund, email: <a href="mailto:soongonhelp@gmail.com" className="text-green-600 hover:underline font-semibold">soongonhelp@gmail.com</a>
          </p>
          <p className="text-sm mt-2">
            <Link to={createPageUrl('RefundPolicy')} className="text-green-600 hover:underline font-semibold">
              Read full refund policy →
            </Link>
          </p>
        </>
      ),
      icon: DollarSign
    },
    {
      question: "How do I restore my purchases?",
      answer: (
        <>
          <p>If you purchased a subscription but don't see premium features:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Go to Settings</li>
            <li>Find "Subscription Status" card</li>
            <li>Click "Restore Purchases"</li>
            <li>The app will sync with Apple/Stripe to restore your subscription</li>
            <li>Refresh the page</li>
          </ol>
          <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400">
            <p className="text-sm"><strong>Still not working?</strong> Make sure you're logged in with the same email used for purchase. Contact support if issues persist.</p>
          </div>
        </>
      ),
      icon: CheckCircle
    }
  ];

  const troubleshootingFAQs = [
    {
      question: "The app is loading slowly or freezing",
      answer: (
        <>
          <p>Try these solutions:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li><strong>Clear your browser cache:</strong>
              <ul className="list-disc list-inside ml-6 text-sm mt-1">
                <li>Chrome/Edge: Ctrl+Shift+Delete (Cmd+Shift+Delete on Mac)</li>
                <li>Safari: Cmd+Option+E</li>
                <li>Firefox: Ctrl+Shift+Delete</li>
              </ul>
            </li>
            <li><strong>Refresh the page:</strong> Press F5 or Ctrl+R (Cmd+R on Mac)</li>
            <li><strong>Close and reopen your browser</strong></li>
            <li><strong>Check your internet connection</strong></li>
            <li><strong>Try a different browser</strong> (Chrome, Firefox, Safari, Edge)</li>
            <li><strong>Disable browser extensions</strong> temporarily to test</li>
          </ol>
          <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
            <p className="text-sm"><strong>💡 Performance Tip:</strong> SoonGon automatically clears cache every 10 minutes to keep things smooth!</p>
          </div>
        </>
      ),
      icon: AlertCircle
    },
    {
      question: "AI Photo Scan isn't working or recognizing items",
      answer: (
        <>
          <p>To improve AI recognition:</p>
          <div className="space-y-3 mt-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">✅ Best Practices:</h4>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Use good lighting (natural light works best)</li>
                <li>Keep the camera steady</li>
                <li>Fill the frame with the item</li>
                <li>Make sure labels/text are clearly visible</li>
                <li>Avoid shadows or glare on the item</li>
                <li>Take photos straight-on, not at an angle</li>
              </ul>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <h4 className="font-semibold text-yellow-900 mb-2">⚠️ Common Issues:</h4>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Photo is too blurry - hold camera steady</li>
                <li>Item too far away - get closer</li>
                <li>Multiple items in frame - photograph one at a time</li>
                <li>Poor lighting - move to brighter area</li>
              </ul>
            </div>
          </div>
          <p className="mt-3 text-sm text-gray-600">
            <strong>Still having issues?</strong> Use Manual Entry as a backup, and contact support with details.
          </p>
        </>
      ),
      icon: Camera
    },
    {
      question: "I'm not receiving expiration notifications",
      answer: (
        <>
          <p>Check these settings:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li><strong>In SoonGon Settings:</strong>
              <ul className="list-disc list-inside ml-6 text-sm mt-1">
                <li>Go to Settings → Notification Settings</li>
                <li>Make sure notifications are enabled (toggle should be ON)</li>
                <li>Check your notification timing (days before expiry)</li>
              </ul>
            </li>
            <li><strong>Check your email:</strong>
              <ul className="list-disc list-inside ml-6 text-sm mt-1">
                <li>Look in spam/junk folder for emails from SoonGon</li>
                <li>Add soongonhelp@gmail.com to your contacts</li>
              </ul>
            </li>
            <li><strong>Verify expiration dates:</strong>
              <ul className="list-disc list-inside ml-6 text-sm mt-1">
                <li>Make sure items have valid expiration dates set</li>
                <li>Notifications only appear within your set timeframe</li>
              </ul>
            </li>
          </ol>
        </>
      ),
      icon: Bell
    },
    {
      question: "I can't log in to my account",
      answer: (
        <>
          <p>Login troubleshooting steps:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li><strong>Make sure you're using Google Sign-In:</strong> SoonGon only supports Google authentication</li>
            <li><strong>Use the correct Google account:</strong> The one you originally signed up with</li>
            <li><strong>Clear browser cookies:</strong> Sometimes old sessions cause issues</li>
            <li><strong>Try incognito/private mode:</strong> This rules out extension conflicts</li>
            <li><strong>Check Google account status:</strong> Make sure your Google account is active</li>
            <li><strong>Disable ad blockers:</strong> They can sometimes block authentication</li>
          </ol>
          <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-400">
            <p className="text-sm"><strong>Still can't log in?</strong> Email us at: <a href="mailto:soongonhelp@gmail.com" className="text-red-600 hover:underline font-semibold">soongonhelp@gmail.com</a></p>
          </div>
        </>
      ),
      icon: AlertCircle
    }
  ];

  const accountFAQs = [
    {
      question: "How do I change my display name or avatar?",
      answer: (
        <>
          <p>Customize your profile:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Click your avatar/menu in the top-right corner (desktop) or bottom navigation (mobile)</li>
            <li>Go to Settings</li>
            <li>Scroll to "Profile Information"</li>
            <li>Click "Edit Profile" or "Customize Avatar"</li>
            <li>Choose your avatar style, colors, and accessories</li>
            <li>Enter your preferred display name</li>
            <li>Click "Save Changes"</li>
          </ol>
          <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
            <p className="text-sm"><strong>Note:</strong> Your actual name and email are managed through your Google account and can't be changed in SoonGon.</p>
          </div>
        </>
      ),
      icon: Settings
    },
    {
      question: "Can I use SoonGon on multiple devices?",
      answer: (
        <>
          <p><strong>Yes!</strong> SoonGon syncs across all your devices:</p>
          <ul className="list-disc list-inside space-y-2 mt-2">
            <li>Log in with the same Google account on any device</li>
            <li>All your food items, settings, and data sync automatically</li>
            <li>Works on desktop, laptop, tablet, and mobile (browser or app)</li>
            <li>Changes made on one device appear instantly on others</li>
          </ul>
          <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-400">
            <p className="text-sm"><strong>💡 Pro Tip:</strong> Annual plan subscribers can share with up to 3 family members!</p>
          </div>
        </>
      ),
      icon: Globe
    },
    {
      question: "How do I change my language or currency?",
      answer: (
        <>
          <p>SoonGon supports multiple languages and currencies:</p>
          <div className="space-y-3 mt-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🌍 Supported Languages:</h4>
              <p className="text-sm">English, Español, Français, Deutsch, Português, 中文, 日本語, 한국어, العربية, हिन्दी</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">💱 Supported Currencies:</h4>
              <p className="text-sm">USD, EUR, GBP, CAD, AUD, JPY, CNY, INR, BRL, MXN, SAR, AED, KRW</p>
            </div>
          </div>
          <p className="mt-4"><strong>To change:</strong></p>
          <ol className="list-decimal list-inside space-y-1 mt-2">
            <li>Go to Settings</li>
            <li>Find "App Preferences"</li>
            <li>Select your preferred language from the dropdown</li>
            <li>Select your preferred currency from the dropdown</li>
            <li>Click "Save Settings"</li>
            <li>The page will refresh with your new settings</li>
          </ol>
        </>
      ),
      icon: Globe
    },
    {
      question: "How do I delete my account?",
      answer: (
        <>
          <p className="font-semibold text-red-600">⚠️ Account deletion is permanent and cannot be undone!</p>
          <p className="mt-3">If you're sure you want to delete your account:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2">
            <li>Go to Settings</li>
            <li>Scroll to "Privacy & Data" section</li>
            <li>Click "Delete My Account & Data" button</li>
            <li>Read the warning carefully</li>
            <li>Click "Yes, Delete Everything"</li>
            <li>Type "DELETE" to confirm</li>
            <li>You'll receive a confirmation email within 24 hours</li>
          </ol>
          <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-400">
            <p className="text-sm"><strong>What gets deleted:</strong></p>
            <ul className="list-disc list-inside text-sm mt-1">
              <li>All your food items and pantry data</li>
              <li>Your profile and settings</li>
              <li>Your subscription (non-refundable)</li>
              <li>All activity history</li>
            </ul>
          </div>
        </>
      ),
      icon: Trash2
    }
  ];

  const allFAQs = [
    ...gettingStartedFAQs,
    ...usingTheAppFAQs,
    ...subscriptionFAQs,
    ...troubleshootingFAQs,
    ...accountFAQs
  ];

  const filteredFAQs = searchTerm
    ? allFAQs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
            Help & Support
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything you need to know about using SoonGon - your smart pantry AI assistant
          </p>
        </motion.div>

        {/* Search Bar */}
        <Card className="mb-8 border-2 border-green-200 shadow-lg">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for help... (e.g., 'how to add items', 'subscription', 'notifications')"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-green-200 focus:border-green-500 focus:ring-green-500 text-lg py-6"
              />
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {filteredFAQs && filteredFAQs.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Search Results ({filteredFAQs.length})
            </h2>
            {filteredFAQs.map((faq, index) => (
              <FAQItem key={index} {...faq} />
            ))}
          </div>
        )}

        {filteredFAQs && filteredFAQs.length === 0 && (
          <Card className="mb-8 border-2 border-yellow-200 bg-yellow-50">
            <CardContent className="pt-6 text-center">
              <p className="text-gray-700">
                No results found for "{searchTerm}". Try different keywords or browse categories below.
              </p>
            </CardContent>
          </Card>
        )}

        {/* FAQ Sections (show when not searching or no results) */}
        {!searchTerm && (
          <>
            {/* Getting Started */}
            <Section title="Getting Started" icon={Zap}>
              {gettingStartedFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>

            {/* Using the App */}
            <Section title="Using the App" icon={Camera}>
              {usingTheAppFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>

            {/* Subscription & Billing */}
            <Section title="Subscription & Billing" icon={Crown}>
              {subscriptionFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>

            {/* Troubleshooting */}
            <Section title="Troubleshooting" icon={AlertCircle}>
              {troubleshootingFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>

            {/* Account Management */}
            <Section title="Account Management" icon={Settings}>
              {accountFAQs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
              ))}
            </Section>
          </>
        )}

        {/* Contact Support Card */}
        <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-xl">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Mail className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl">Still Need Help?</CardTitle>
            <CardDescription className="text-lg">
              Our support team is here for you!
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-700">
              Can't find what you're looking for? Contact us directly:
            </p>
            <a
              href="mailto:soongonhelp@gmail.com"
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all"
            >
              <Mail className="w-5 h-5 inline-block mr-2" />
              Email Support
            </a>
            <p className="text-sm text-gray-600">
              📧 soongonhelp@gmail.com<br />
              ⏱️ Response time: Within 48 hours
            </p>
            <div className="pt-4">
              <Link to={createPageUrl('Support')}>
                <Button variant="outline" className="border-2 border-blue-300 hover:bg-blue-50">
                  Visit Support Center →
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}